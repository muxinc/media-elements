import { test } from 'zora';

function createVideoElement() {
  return fixture(`<hls-video
    src="https://stream.mux.com/r4rOE02cc95tbe3I00302nlrHfT023Q3IedFJW029w018KxZA.m3u8"
    muted
  ></hls-video>`);
}

test('has default video props', async function (t) {
  const video = await createVideoElement();

  t.equal(video.paused, true, 'is paused on initialization');
  t.ok(!video.ended, 'is not ended');
  t.ok(video.muted, 'is muted');
});

test('volume', async function (t) {
  const video = await createVideoElement();

  video.volume = 1;
  await delay(100); // postMessage is not instant
  t.equal(video.volume, 1, 'is all turned up. volume: ' + video.volume);
  video.volume = 0.5;
  await delay(100); // postMessage is not instant
  t.equal(video.volume, 0.5, 'is half volume');
});

test('loop', async function (t) {
  const video = await createVideoElement();

  t.ok(!video.loop, 'loop is false by default');
  video.loop = true;
  t.ok(video.loop, 'loop is true');
});

test('duration', async function (t) {
  const video = await createVideoElement();

  if (video.duration == null || Number.isNaN(video.duration)) {
    await promisify(video.addEventListener.bind(video))('durationchange');
  }

  t.equal(Math.round(video.duration), 115, `is 115s long`);
});

test('load promise', async function (t) {
  const video = await createVideoElement();
  video.src = 'https://stream.mux.com/1EFcsL5JET00t00mBv01t00xt00T4QeNQtsXx2cKY6DLd7RM.m3u8';

  if (video.duration == null || Number.isNaN(video.duration)) {
    await promisify(video.addEventListener.bind(video))('durationchange');
  }

  t.equal(Math.round(video.duration), 20, `is 20s long`);
});

test('play promise', async function (t) {
  const video = await createVideoElement();

  video.muted = true;

  try {
    await video.play();
  } catch (error) {
    console.warn(error);
  }
  t.ok(!video.paused, 'is playing after video.play()');
});

test('getTemplateHTML keeps the config inside the config script', async function (t) {
  const config = {
    xhrSetup: undefined,
    licenseUrl: '</script><img src="x"><script>',
    comment: '<!--<script>',
  };

  const template = document.createElement('template');
  template.innerHTML = globalThis.customElements.get('hls-video').getTemplateHTML({}, { config });
  const { content } = template;

  t.equal(content.querySelectorAll('img').length, 0, 'no element is created from config values');
  t.equal(content.querySelectorAll('script').length, 1, 'has one config script');
  t.deepEqual(
    JSON.parse(content.getElementById('config').textContent),
    JSON.parse(JSON.stringify(config)),
    'config script has the same config'
  );
});

// A public Mux asset with seven audio languages, in three audio groups (hi/med/lo).
const MULTI_AUDIO_SRC = 'https://stream.mux.com/s41JYeqIpBMBzE4OzxDyGR2yrp2hD1CQ6gJN9SlVGDQ.m3u8';

async function waitFor(predicate, timeout = 5000) {
  const start = Date.now();
  while (!predicate()) {
    if (Date.now() - start > timeout) return false;
    await delay(50);
  }
  return true;
}

test('keeps the renditions across an hls.js pathway switch', async function (t) {
  const video = await createVideoElement();
  await waitFor(() => video.api?.levels?.length && video.videoRenditions.length === video.api.levels.length);

  const before = [...video.videoRenditions];
  // A pathway switch (content steering, or failover between redundant copies)
  // announces the same encodes as new level objects with new URLs.
  const Hls = video.api.constructor;
  const otherPathway = video.api.levels.map((level) =>
    Object.assign(Object.create(Object.getPrototypeOf(level)), level, {
      url: level.url.map((u) => `${u}${u.includes('?') ? '&' : '?'}pathway=backup`),
    })
  );
  video.api.trigger(Hls.Events.LEVELS_UPDATED, { levels: otherPathway });
  await delay(50);

  t.equal(video.videoRenditions.length, before.length, 'keeps every rendition');
  t.ok(
    [...video.videoRenditions].every((rendition, i) => rendition === before[i]),
    'reuses the same rendition objects'
  );
  t.ok(
    [...video.videoRenditions].every((rendition, i) => rendition.id === `${i}`),
    'rendition ids match the level indexes'
  );
  t.ok(
    [...video.videoRenditions].every((rendition, i) => rendition.src === otherPathway[i].url[0]),
    'renditions point at the new pathway URLs'
  );
});

test('mirrors the current audio group and selects across it', async function (t) {
  const video = await fixture(`<hls-video src="${MULTI_AUDIO_SRC}" muted></hls-video>`);
  await waitFor(() => video.api?.audioTracks?.length > 1 && video.audioTracks.length > 0);
  await delay(100);

  t.equal(video.audioTracks.length, video.api.audioTracks.length, 'one entry per track in the current group');

  const last = video.audioTracks[video.audioTracks.length - 1];
  for (const track of video.audioTracks) track.enabled = track === last;
  await waitFor(() => video.api.audioTrack === Number(last.id));

  t.equal(video.api.audioTrack, Number(last.id), 'selecting the last track switches hls.js to it');
});

test('keeps the selected audio language across an audio group switch', async function (t) {
  const video = await fixture(`<hls-video src="${MULTI_AUDIO_SRC}" muted></hls-video>`);
  await waitFor(() => video.api?.audioTracks?.length > 1 && video.audioTracks.length > 0);
  await delay(100);

  const picked = [...video.audioTracks].find((track) => !track.enabled);
  for (const track of video.audioTracks) track.enabled = track === picked;
  await waitFor(() => video.api.audioTrack === Number(picked.id));

  const { api } = video;
  const group = api.levels[api.loadLevel].audioGroups?.[0];
  const otherLevel = api.levels.findIndex((level) => level.audioGroups?.[0] !== group);
  api.currentLevel = otherLevel;
  await waitFor(() => api.audioTracks[0]?.groupId !== group);
  await delay(200);

  t.equal(api.audioTracks[api.audioTrack]?.lang, picked.language, 'hls.js still plays the picked language');
  t.equal(
    [...video.audioTracks].find((track) => track.enabled)?.language,
    picked.language,
    'the enabled track is the picked language'
  );
});

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fixture(html) {
  const template = document.createElement('template');
  template.innerHTML = html;
  const fragment = template.content.cloneNode(true);
  const result = fragment.children.length > 1
    ? [...fragment.children]
    : fragment.children[0];
  document.body.append(fragment);
  return result;
}

function promisify(fn) {
  return (...args) =>
    new Promise((resolve) => {
      fn(...args, (...res) => {
        if (res.length > 1) resolve(res);
        else resolve(res[0]);
      });
    });
}
