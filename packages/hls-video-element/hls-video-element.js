import { CustomVideoElement } from 'custom-media-element';
import { MediaTracksMixin } from 'media-tracks';
import Hls from 'hls.js/dist/hls.mjs';

// hls.js hands out new level objects whenever its level set changes, and a
// content-steering pathway switch (e.g. failing over between the redundant
// copies of a multi-CDN manifest) replaces every URL. A level is therefore
// matched to its rendition by the encoding attributes both of them carry.
const getRenditionKey = (width, height, codec, bitrate) => `${width}x${height}|${codec}|${bitrate}`;

// hls.js doesn't return a `kind` property for audio tracks yet.
const getAudioTrackKind = (audioTrack) => (audioTrack.default ? 'main' : 'alternative');

const HlsVideoMixin = (superclass) => {
  return class HlsVideo extends superclass {
    static shadowRootOptions = { ...superclass.shadowRootOptions };

    static getTemplateHTML = (attrs, props = {}) => {
      const { src, ...rest } = attrs; // eslint-disable-line no-unused-vars
      // Serialize hls.js config in script tag so it can be quickly accessed on first load.
      // Required for React SSR because the custom element is initialized long before React client render.
      return `
        <script type="application/json" id="config">
          ${JSON.stringify(props.config || {}).replace(/</g, '\\u003c')}
        </script>
        ${superclass.getTemplateHTML(rest)}
      `;
    };

    #airplaySourceEl = null;
    #config = null;

    constructor() {
      super();
      this.#upgradeProperty('config');
    }

    get config() {
      return this.#config;
    }

    set config(value) {
      this.#config = value;
    }

    attributeChangedCallback(attrName, oldValue, newValue) {
      if (attrName !== 'src') {
        super.attributeChangedCallback(attrName, oldValue, newValue);
      }

      if (attrName === 'src' && oldValue != newValue) {
        this.load();
      }
    }

    #destroy() {
      this.#airplaySourceEl?.remove();

      this.nativeEl?.removeEventListener(
        'webkitcurrentplaybacktargetiswirelesschanged',
        this.#toggleHlsLoad
      );

      if (this.api) {
        this.api.detachMedia();
        this.api.destroy();
        this.api = null;
      }
    }

    async load() {
      const isFirstLoad = !this.api;

      this.#destroy();

      if (!this.src) {
        return;
      }

      if (isFirstLoad && !this.#config) {
        this.#config = JSON.parse(this.shadowRoot.getElementById('config')?.textContent || '{}');
      }

      // Prefer using hls.js over native if it is supported.
      if (Hls.isSupported()) {
        // Wait 1 tick to allow other attributes to be set.
        await Promise.resolve();

        this.api = new Hls({
          // Mimic the media element with an Infinity duration for live streams.
          liveDurationInfinity: true,
          // Disable auto quality level/fragment loading.
          autoStartLoad: false,
          // Custom configuration for hls.js.
          ...this.config,
        });

        this.api.loadSource(this.src);
        this.api.attachMedia(this.nativeEl);

        // Set up preload
        switch (this.nativeEl.preload) {
          case 'none': {
            // when preload is none, load the source on first play
            const loadSourceOnPlay = () => this.api.startLoad();
            this.nativeEl.addEventListener('play', loadSourceOnPlay, {
              once: true,
            });
            this.api.on(Hls.Events.DESTROYING, () => {
              this.nativeEl.removeEventListener('play', loadSourceOnPlay);
            });
            break;
          }
          case 'metadata': {
            const originalLength = this.api.config.maxBufferLength;
            const originalSize = this.api.config.maxBufferSize;
            // load the least amount of data possible
            this.api.config.maxBufferLength = 1;
            this.api.config.maxBufferSize = 1;
            // and once a user has player, allow for it to load data as normal
            const increaseBufferOnPlay = () => {
              this.api.config.maxBufferLength = originalLength;
              this.api.config.maxBufferSize = originalSize;
            };
            this.nativeEl.addEventListener('play', increaseBufferOnPlay, {
              once: true,
            });
            this.api.on(Hls.Events.DESTROYING, () => {
              this.nativeEl.removeEventListener('play', increaseBufferOnPlay);
            });
            this.api.startLoad();
            break;
          }
          default:
            // load source immediately for any other preload value
            this.api.startLoad();
        }

        // Stop loading the HLS stream when AirPlay is active.
        // https://github.com/video-dev/hls.js/issues/6482#issuecomment-2159399478
        if (this.nativeEl.webkitCurrentPlaybackTargetIsWireless) {
          this.api.stopLoad();
        }

        this.nativeEl.addEventListener(
          'webkitcurrentplaybacktargetiswirelesschanged',
          this.#toggleHlsLoad
        );

        this.#airplaySourceEl = document.createElement('source');
        this.#airplaySourceEl.setAttribute('type', 'application/x-mpegURL');
        this.#airplaySourceEl.setAttribute('src', this.src);
        this.nativeEl.disableRemotePlayback = false;
        this.nativeEl.append(this.#airplaySourceEl);

        // Set up tracks & renditions

        let currentVideoTrack = null;

        this.api.on(Hls.Events.MANIFEST_PARSED, (event, data) => {
          // If the video is set to autoplay, start playback.
          if (this.nativeEl.autoplay && this.nativeEl.paused) {
            this.nativeEl.play().catch((err) => {
              console.warn('Autoplay failed:', err);
            });
          }
          removeAllMediaTracks();

          let videoTrack = this.videoTracks.getTrackById('main');

          if (!videoTrack) {
            videoTrack = this.addVideoTrack('main');
            videoTrack.id = 'main';
            videoTrack.selected = true;
          }

          currentVideoTrack = videoTrack;

          for (const [id, level] of data.levels.entries()) {
            const videoRendition = videoTrack.addRendition(
              level.url[0],
              level.width,
              level.height,
              level.videoCodec,
              level.bitrate
            );

            // The rendition id is the hls.js level index. LEVELS_UPDATED keeps it in step.
            videoRendition.id = `${id}`;
          }
        });

        // Audio tracks mirror the current audio group (`hls.audioTracks`), not
        // every group in the manifest: hls.js numbers track ids per group, so only
        // the current group's ids can be selected.
        //
        // hls.js re-emits this whenever the active audio group changes: an ABR
        // switch between renditions with different AUDIO groups, or a pathway (CDN)
        // switch on a redundant-streams manifest, where every copy has its own
        // groups. Skip the rebuild when the set is unchanged so the list (and its
        // selection) survives.
        this.api.on(Hls.Events.AUDIO_TRACKS_UPDATED, (event, data) => {
          if (audioTracksMatch(data.audioTracks)) return;

          removeAudioTracks();

          for (const a of data.audioTracks) {
            const audioTrack = this.addAudioTrack(getAudioTrackKind(a), a.name, a.lang);
            audioTrack.id = `${a.id}`;
          }
        });

        // `enabled` follows the engine's switch events rather than being seeded
        // from `.default`: hls.js already carries a selection across audio groups
        // and re-announces it here.
        const onAudioTrackSwitch = (event, data) => {
          const selectedId = `${data.id}`;
          for (const audioTrack of this.audioTracks) {
            audioTrack.enabled = audioTrack.id === selectedId;
          }
        };

        this.api.on(Hls.Events.AUDIO_TRACK_SWITCHING, onAudioTrackSwitch);
        this.api.on(Hls.Events.AUDIO_TRACK_SWITCHED, onAudioTrackSwitch);

        // Compare the identifying attributes rather than relying on object
        // identity or ids alone.
        const audioTracksMatch = (hlsAudioTracks) => {
          const currentTracks = [...this.audioTracks];
          if (currentTracks.length !== hlsAudioTracks.length) return false;

          return hlsAudioTracks.every((a, index) => {
            const audioTrack = currentTracks[index];
            return (
              audioTrack?.id === `${a.id}` &&
              audioTrack.kind === getAudioTrackKind(a) &&
              audioTrack.label === (a.name ?? '') &&
              audioTrack.language === (a.lang ?? '')
            );
          });
        };

        this.audioTracks.addEventListener('change', () => {
          // `enabled` is not exclusive like video `selected`, so prefer a newly
          // enabled track over the one that is already playing.
          const enabledTracks = [...this.audioTracks].filter((t) => t.enabled);
          const selectedTrack = enabledTracks.find((t) => Number(t.id) !== this.api.audioTrack) ?? enabledTracks[0];
          if (!selectedTrack?.id) return;

          // Cast to number, hls.js uses numeric id's.
          const audioTrackId = Number(selectedTrack.id);
          const availableIds = this.api.audioTracks.map((t) => t.id);
          if (audioTrackId !== this.api.audioTrack && availableIds.includes(audioTrackId)) {
            this.api.audioTrack = audioTrackId;
          }

          // Disable the rest so future change events resolve unambiguously.
          for (const track of enabledTracks) {
            if (track !== selectedTrack) track.enabled = false;
          }
        });

        // Fired when hls.js removes a level (`removeLevel()`, e.g. after a codec or
        // key error) and when it switches pathway (content steering, or failover
        // between the redundant copies of a multi-CDN manifest). Either way the
        // incoming levels are new objects and hls.js has renumbered them, so the
        // renditions are reconciled against them: matching encodes reuse their
        // rendition (keeping its selection), ids are renumbered to the current
        // level indexes, renditions for dropped levels are removed and new levels
        // get new renditions.
        this.api.on(Hls.Events.LEVELS_UPDATED, (event, data) => {
          const videoTrack = currentVideoTrack;
          if (!videoTrack) return;

          const levelKeys = data.levels.map((level) =>
            getRenditionKey(level.width, level.height, level.videoCodec, level.bitrate)
          );

          // A queue per key, so levels that share every attribute each claim a rendition of their own.
          const renditionsByKey = new Map();
          for (const rendition of this.videoRenditions) {
            const key = getRenditionKey(rendition.width, rendition.height, rendition.codec, rendition.bitrate);
            renditionsByKey.set(key, [...(renditionsByKey.get(key) ?? []), rendition]);
          }

          // Levels that share every attribute are told apart by hls.js's own
          // manual level, which it keeps pointing at the picked level (renumbered
          // after a removal, -1 if the picked level was dropped). The selected
          // rendition is reserved for that level so a manual pick stays on the
          // same level.
          const manualLevel = this.api.manualLevel;
          const selectedRendition = [...this.videoRenditions].find((rendition) => rendition.selected);
          const reserved =
            selectedRendition &&
            manualLevel >= 0 &&
            levelKeys[manualLevel] ===
              getRenditionKey(
                selectedRendition.width,
                selectedRendition.height,
                selectedRendition.codec,
                selectedRendition.bitrate
              )
              ? selectedRendition
              : undefined;
          if (reserved) {
            const queue = renditionsByKey.get(levelKeys[manualLevel]);
            queue.splice(queue.indexOf(reserved), 1);
          }
          // hls.js is back in auto (it dropped the picked level), so the pick is
          // cleared rather than letting an identical surviving level inherit it.
          if (selectedRendition && manualLevel < 0) selectedRendition.selected = false;

          const current = new Set();
          for (const [index, level] of data.levels.entries()) {
            const reused =
              index === manualLevel && reserved ? reserved : renditionsByKey.get(levelKeys[index])?.shift();
            const rendition =
              reused ??
              videoTrack.addRendition(level.url[0], level.width, level.height, level.videoCodec, level.bitrate);

            // A pathway switch replaces the level's URL.
            if (reused) rendition.src = level.url[0];
            rendition.id = `${index}`;
            current.add(rendition);
          }

          // Snapshot first: removeRendition mutates the collection being walked.
          for (const rendition of [...this.videoRenditions]) {
            if (!current.has(rendition)) videoTrack.removeRendition(rendition);
          }

          // hls.js rewrites its own manual level when it drops one, so re-assert
          // the selection against the new numbering. Removing the picked rendition
          // fires no `change`, and this is what returns the engine to auto.
          switchRendition();
        });

        let lastFailedLevel = null;

        this.api.on(Hls.Events.ERROR, (event, data) => {
          if (data.type === Hls.ErrorTypes.NETWORK_ERROR && data.details === Hls.ErrorDetails.FRAG_LOAD_ERROR) {
            lastFailedLevel = data.frag.level;
          }
        });

        this.api.on(Hls.Events.LEVEL_SWITCHED, (event, data) => {
          const newLevel = data.level;

          if (lastFailedLevel !== null && newLevel < lastFailedLevel) {
            const failedLevel = lastFailedLevel;
            lastFailedLevel = null;

            // Only a manual pick needs to follow the downgrade so the menu shows
            // what is playing. In auto mode nothing is selected, and selecting a
            // rendition here would lock hls.js to the lower level.
            if (this.videoRenditions.selectedIndex === -1) return;

            console.warn(
              `⚠️ hls.js downgraded quality from level ${failedLevel} to ${newLevel} due to fragment load failure.`
            );
            const index = [...this.videoRenditions].findIndex((r) => r.id === `${newLevel}`);
            if (index !== -1) this.videoRenditions.selectedIndex = index;
          }
        });

        // hls.js doesn't support enabling multiple renditions.
        //
        // 1. if no rendition is selected it's auto selection.
        // 2. if 1 of the renditions is selected, lock hls.js to its level.
        const switchRendition = () => {
          // The id carries the hls.js level index, which only coincides with the
          // list position while the two are in step.
          const selected = this.videoRenditions[this.videoRenditions.selectedIndex];
          const level = selected?.id ? Number(selected.id) : this.videoRenditions.selectedIndex;

          // The `nextLevel` getter reports the next buffered fragment's level, not
          // the requested one, so compare against `manualLevel` (-1 in auto mode).
          if (level !== this.api.manualLevel) {
            this.api.nextLevel = level;
          }
        };

        this.videoRenditions?.addEventListener('change', switchRendition);

        const removeAudioTracks = () => {
          for (const audioTrack of this.audioTracks) {
            this.removeAudioTrack(audioTrack);
          }
        };

        const removeAllMediaTracks = () => {
          for (const videoTrack of this.videoTracks) {
            this.removeVideoTrack(videoTrack);
          }
          currentVideoTrack = null;
          removeAudioTracks();
        };

        this.api.once(Hls.Events.DESTROYING, removeAllMediaTracks);

        return;
      }

      // Wait 1 tick so this.nativeEl is sure to be defined.
      await Promise.resolve();

      // Use native HLS. e.g. iOS Safari.
      if (this.nativeEl.canPlayType('application/vnd.apple.mpegurl')) {
        this.nativeEl.src = this.src;
      }
    }

    #toggleHlsLoad = () => {
      if (this.nativeEl?.webkitCurrentPlaybackTargetIsWireless) {
        this.api?.stopLoad();
      } else {
        this.api?.startLoad();
      }
    };

    // This is a pattern to update property values that are set before
    // the custom element is upgraded.
    // https://web.dev/custom-elements-best-practices/#make-properties-lazy
    #upgradeProperty(prop) {
      if (Object.prototype.hasOwnProperty.call(this, prop)) {
        const value = this[prop];
        // Delete the set property from this instance.
        delete this[prop];
        // Set the value again via the (prototype) setter on this class.
        this[prop] = value;
      }
    }
  };
};

const HlsVideoElement = HlsVideoMixin(MediaTracksMixin(CustomVideoElement));

if (globalThis.customElements && !globalThis.customElements.get('hls-video')) {
  globalThis.customElements.define('hls-video', HlsVideoElement);
}

export default HlsVideoElement;

export { Hls, HlsVideoMixin, HlsVideoElement };
