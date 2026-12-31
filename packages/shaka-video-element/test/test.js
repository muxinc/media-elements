import { test } from 'zora';

// 1 second of black VP9 video and 1 second of silent Opus audio.
const videoSegment =
  'data:video/mp4;base64,AAAAHGZ0eXBpc281AAACAGlzbzVpc282bXA0MQAAArJtb292AAAAbG12aGQAAAAAAAAAAAAAAAAAAAPoAAAAAAABAAABAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAB2XRyYWsAAABcdGtoZAAAAAMAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAEAAAAAAIAAAABIAAAAAAXVtZGlhAAAAIG1kaGQAAAAAAAAAAAAAAAAAACgAAAAAAFXEAAAAAAAtaGRscgAAAAAAAAAAdmlkZQAAAAAAAAAAAAAAAFZpZGVvSGFuZGxlcgAAAAEgbWluZgAAABR2bWhkAAAAAQAAAAAAAAAAAAAAJGRpbmYAAAAcZHJlZgAAAAAAAAABAAAADHVybCAAAAABAAAA4HN0YmwAAACUc3RzZAAAAAAAAAABAAAAhHZwMDkAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAIAASAEgAAABIAAAAAAAAAAEPTGF2YyBsaWJ2cHgtdnA5AAAAAAAAAAAAAAAAAAAAAAAY//8AAAAUdnBjQwEAAAAACoICAgIAAAAAAApmaWVsAQAAAAAQcGFzcAAAAAEAAAABAAAAEHN0dHMAAAAAAAAAAAAAABBzdHNjAAAAAAAAAAAAAAAUc3RzegAAAAAAAAAAAAAAAAAAABBzdGNvAAAAAAAAAAAAAAAobXZleAAAACB0cmV4AAAAAAAAAAEAAAABAAAAAAAAAAAAAAAAAAAAPXVkdGEAAAA1bWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAbWRpcmFwcGwAAAAAAAAAAAAAAAAIaWxzdAAAAHxtb29mAAAAEG1maGQAAAAAAAAAAQAAAGR0cmFmAAAAHHRmaGQAAgA4AAAAAQAACAAAAAAdAQEAAAAAABR0ZmR0AQAAAAAAAAAAAAAAAAAALHRydW4AAAIFAAAABQAAAIQCAAAAAAAAHQAAAA8AAAAPAAAADwAAAA8AAABhbWRhdIJJg0IAAfABFgA4JBwYSgAAMGAAABDf//1ZFYAAhgBAkpwAUAAAAyAAAENAhgBAkpwATuAAAyAAAENAhgBAkpwAUAAAAyAAAENAhgBAkpwATUAAAyAAAENAAAAAQ21mcmEAAAArdGZyYQEAAAAAAAABAAAAAAAAAAEAAAAAAAAAAAAAAAAAAALOAQEBAAAAEG1mcm8AAAAAAAAAQw==';
const audioSegment =
  'data:audio/mp4;base64,AAAAHGZ0eXBpc281AAACAGlzbzVpc282bXA0MQAAAnVtb292AAAAbG12aGQAAAAAAAAAAAAAAAAAALuAAAAAAAABAAABAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAABnHRyYWsAAABcdGtoZAAAAAMAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAQEAAAAAAQAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAThtZGlhAAAAIG1kaGQAAAAAAAAAAAAAAAAAALuAAAAAAFXEAAAAAAAtaGRscgAAAAAAAAAAc291bgAAAAAAAAAAAAAAAFNvdW5kSGFuZGxlcgAAAADjbWluZgAAABBzbWhkAAAAAAAAAAAAAAAkZGluZgAAABxkcmVmAAAAAAAAAAEAAAAMdXJsIAAAAAEAAACnc3RibAAAAFtzdHNkAAAAAAAAAAEAAABLT3B1cwAAAAAAAAABAAAAAAAAAAAAAQAQAAAAALuAAAAAAAATZE9wcwABATgAALuAAAAAAAAAFGJ0cnQAAAAAAAAXcAAAF3AAAAAQc3R0cwAAAAAAAAAAAAAAEHN0c2MAAAAAAAAAAAAAABRzdHN6AAAAAAAAAAAAAAAAAAAAEHN0Y28AAAAAAAAAAAAAAChtdmV4AAAAIHRyZXgAAAAAAAAAAQAAAAEAAAAAAAAAAAAAAAAAAAA9dWR0YQAAADVtZXRhAAAAAAAAACFoZGxyAAAAAAAAAABtZGlyYXBwbAAAAAAAAAAAAAAAAAhpbHN0AAAA7G1vb2YAAAAQbWZoZAAAAAAAAAABAAAA1HRyYWYAAAAcdGZoZAACADgAAAABAAALQAAAAA8CAAAAAAAAFHRmZHQBAAAAAAAAAAAAAAAAAACcdHJ1bgAAAwEAAAARAAAA9AAAC0AAAAAPAAALQAAAAA4AAAtAAAAADgAAC0AAAAAOAAALQAAAAA4AAAtAAAAADgAAC0AAAAAOAAALQAAAAA4AAAtAAAAADgAAC0AAAAAOAAALQAAAAA4AAAtAAAAADgAAC0AAAAAOAAALQAAAAA4AAAtAAAAADgAAC0AAAAAOAAAIuAAAAA4AAAD3bWRhdBgC+Y7I4c+Uvpce+oJusBgCKyzDjNgL1wW2vRDSGAIrLMOM2AvXBba9ENIYAissw4zYC9cFtr0Q0hgCKyzDjNgL1wW2vRDSGAIrLMOM2AvXBba9ENIYAissw4zYC9cFtr0Q0hgCKyzDjNgL1wW2vRDSGAIrLMOM2AvXBba9ENIYAissw4zYC9cFtr0Q0hgCKyzDjNgL1wW2vRDSGAIrLMOM2AvXBba9ENIYAissw4zYC9cFtr0Q0hgCKyzDjNgL1wW2vRDSGAIrLMOM2AvXBba9ENIYAissw4zYC9cFtr0Q0hgCKyzDjNgL1wW2vRDSAAAAQ21mcmEAAAArdGZyYQEAAAAAAAABAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAKRAQEBAAAAEG1mcm8AAAAAAAAAQw==';

test('picking a rendition plays that quality in the current language', async function (t) {
  const video = await createVideoElement();
  const heights = [180, 360, 720];

  t.deepEqual([...video.videoRenditions].map((r) => r.height), heights, 'lists each quality once');

  for (const [index, height] of heights.entries()) {
    video.videoRenditions.selectedIndex = index;
    await delay(0);
    t.equal(playing(video), `${height} en`, `plays ${height}p`);
  }

  [...video.audioTracks].forEach((track) => (track.enabled = track.language === 'fr'));
  await delay(0);
  t.equal(playing(video), '720 fr', 'keeps the quality after a language change');

  for (const [index, height] of heights.entries()) {
    video.videoRenditions.selectedIndex = index;
    await delay(0);
    t.equal(playing(video), `${height} fr`, `keeps the language after picking ${height}p`);
  }

  video.videoRenditions.selectedIndex = -1;
  await delay(0);
  t.ok(video.api.getConfiguration().abr.enabled, 'auto turns ABR back on');
});

test('renditions follow the variants Shaka can still play', async function (t) {
  const video = await createVideoElement();

  video.api.configure('restrictions.minHeight', 360);
  await delay(100);
  t.deepEqual([...video.videoRenditions].map((r) => r.height), [360, 720], 'removes the restricted quality');

  video.videoRenditions.selectedIndex = 1;
  await delay(0);
  t.equal(playing(video), '720 en', 'plays the picked quality');
});

test('renditions survive a bitrate change', async function (t) {
  const video = await createVideoElement();

  // Like a live stream whose next period has higher bitrates.
  const getVariantTracks = video.api.getVariantTracks.bind(video.api);
  video.api.getVariantTracks = () =>
    getVariantTracks().map((variant) => ({ ...variant, bandwidth: variant.bandwidth * 2, videoBandwidth: variant.videoBandwidth * 2 }));
  video.api.configure('restrictions.minHeight', 360);
  await delay(100);
  t.deepEqual([...video.videoRenditions].map((r) => r.height), [360, 720], 'only removes the restricted quality');
});

test('keeps the language when the browser plays the stream itself', async function (t) {
  // Like Safari with src=, where Shaka leaves out videoId and audioId.
  const video = await createVideoElement((variant) => ({
    ...variant,
    videoId: null,
    audioId: null,
    originalVideoId: `${variant.height}`,
  }));

  video.api.selectAudioLanguage('fr');
  await delay(0);

  for (const [index, height] of [180, 360, 720].entries()) {
    video.videoRenditions.selectedIndex = index;
    await delay(0);
    t.equal(playing(video), `${height} fr`, `keeps the language after picking ${height}p`);
  }
});

function playing(video) {
  const { height, language } = video.api.getVariantTracks().find((variant) => variant.active);
  return `${height} ${language}`;
}

// HLS stream with 3 qualities and 3 languages, so Shaka has 9 variants.
async function createVideoElement(mapVariant) {
  const playlist = (...lines) =>
    `data:application/x-mpegurl,${encodeURIComponent(['#EXTM3U', ...lines].join('\n'))}`;

  const media = (name, segment) =>
    playlist(`## ${name}`, '#EXT-X-TARGETDURATION:1', '#EXTINF:1,', segment, '#EXT-X-ENDLIST');

  const video = document.createElement('shaka-video');
  if (mapVariant) {
    const getVariantTracks = video.api.getVariantTracks.bind(video.api);
    video.api.getVariantTracks = () => getVariantTracks().map(mapVariant);
  }
  video.src = playlist(
    ...['en', 'de', 'fr'].map(
      (lang) =>
        `#EXT-X-MEDIA:TYPE=AUDIO,GROUP-ID="a",NAME="${lang}",LANGUAGE="${lang}",URI="${media(lang, audioSegment)}"`
    ),
    ...[180, 360, 720].flatMap((height) => [
      `#EXT-X-STREAM-INF:BANDWIDTH=${height * 1000},RESOLUTION=${(height * 16) / 9}x${height},CODECS="vp09.00.31.08,opus",AUDIO="a"`,
      media(height, videoSegment),
    ])
  );
  document.body.append(video);

  while (!video.videoRenditions.length) await delay(50);
  return video;
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
