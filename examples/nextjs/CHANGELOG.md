# Changelog

## [2.1.7](https://github.com/muxinc/media-elements/compare/nextjs@2.1.6...nextjs@2.1.7) (2026-12-30)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * spotify-audio-element bumped from ^1.0.5 to ^1.0.6

## [2.1.6](https://github.com/muxinc/media-elements/compare/nextjs@2.1.5...nextjs@2.1.6) (2026-11-09)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * vimeo-video-element bumped from ^1.7.4 to ^1.7.5

## [2.1.5](https://github.com/muxinc/media-elements/compare/nextjs@2.1.4...nextjs@2.1.5) (2026-10-19)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * cloudflare-video-element bumped from ^1.3.5 to ^1.3.6
    * dash-video-element bumped from ^0.3.2 to ^0.3.3
    * hls-video-element bumped from ^1.5.11 to ^1.5.12
    * shaka-video-element bumped from ^0.7.1 to ^0.7.2
    * spotify-audio-element bumped from ^1.0.4 to ^1.0.5

## [2.1.4](https://github.com/muxinc/media-elements/compare/nextjs@2.1.3...nextjs@2.1.4) (2026-10-07)


### Bug Fixes

* **vimeo-video-element:** dispatch error event when the video fails to load ([#264](https://github.com/muxinc/media-elements/issues/264)) ([fa4736d](https://github.com/muxinc/media-elements/commit/fa4736d7c1d7a824a06b802c2047f21cbfa2fc26))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * vimeo-video-element bumped from ^1.7.3 to ^1.7.4
    * youtube-video-element bumped from ^1.9.0 to ^1.9.1

## [2.1.3](https://github.com/muxinc/media-elements/compare/nextjs@2.1.2...nextjs@2.1.3) (2026-08-07)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * vimeo-video-element bumped from ^1.7.2 to ^1.7.3

## [2.1.2](https://github.com/muxinc/media-elements/compare/nextjs@2.1.1...nextjs@2.1.2) (2026-05-08)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * vimeo-video-element bumped from ^1.7.1 to ^1.7.2

## [2.1.1](https://github.com/muxinc/media-elements/compare/nextjs@2.1.0...nextjs@2.1.1) (2026-05-04)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * peertube-video-element bumped from ^1.0.0 to ^1.1.0

## [2.1.0](https://github.com/muxinc/media-elements/compare/nextjs@2.0.2...nextjs@2.1.0) (2026-04-29)


### Features

* add config support to wistia-video-element  ([9944647](https://github.com/muxinc/media-elements/commit/99446476df650212b6cfa1ace5994f4af7c07e1f))
* add PeerTube Video Element  ([79fefe9](https://github.com/muxinc/media-elements/commit/79fefe9fbe0729e8dbd880cec378c182a282e142))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * videojs-video-element bumped from ^1.4.7 to ^1.4.8
    * wistia-video-element bumped from ^1.3.6 to ^1.4.0

## [2.0.2](https://github.com/muxinc/media-elements/compare/nextjs@2.0.1...nextjs@2.0.2) (2026-04-20)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * twitch-video-element bumped from ^0.1.6 to ^0.2.0

## [2.0.1](https://github.com/muxinc/media-elements/compare/nextjs@2.0.0...nextjs@2.0.1) (2026-04-03)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * vimeo-video-element bumped from ^1.7.0 to ^1.7.1

## [2.0.0](https://github.com/muxinc/media-elements/compare/nextjs@1.2.0...nextjs@2.0.0) (2026-03-19)


### ⚠ BREAKING CHANGES

* remove attributes in favor of config property

### Features

* add event support to React wrappers ([8522e2a](https://github.com/muxinc/media-elements/commit/8522e2a7dde94639029b45f52c63ccce77c89ac1))
* Add played ranges tracking to iframe based media elements ([#199](https://github.com/muxinc/media-elements/issues/199)) ([f15c263](https://github.com/muxinc/media-elements/commit/f15c2635cc75cd0df954b1037d13c32269a1243c))
* add shaka-video ([#14](https://github.com/muxinc/media-elements/issues/14)) ([b56fe74](https://github.com/muxinc/media-elements/commit/b56fe743516663d35741b771a03ae12879f84296))
* add twitch-video-element ([#137](https://github.com/muxinc/media-elements/issues/137)) ([3715889](https://github.com/muxinc/media-elements/commit/3715889f341695dc6882a5028198abfaf8425352))
* Create TikTok Video Element ([#133](https://github.com/muxinc/media-elements/issues/133)) ([#145](https://github.com/muxinc/media-elements/issues/145)) ([89cf6d3](https://github.com/muxinc/media-elements/commit/89cf6d393710da96108a038530867130fe73d4d3))
* **example:** add mux-video-react ([a656903](https://github.com/muxinc/media-elements/commit/a656903013f73012d879dc4b2e6e3236a00d363e))
* use ce-la-react, fix React 19 issues ([#61](https://github.com/muxinc/media-elements/issues/61)) ([0a734e9](https://github.com/muxinc/media-elements/commit/0a734e94149172bfd3019cf03ac3a3e74f395ac1))
* use config instead of attributes ([#139](https://github.com/muxinc/media-elements/issues/139)) ([f4c8610](https://github.com/muxinc/media-elements/commit/f4c86102e1e07f3eb2d63fa5370bfb1b9061dc5d))


### Bug Fixes

* add Airplay support to hls-video ([#40](https://github.com/muxinc/media-elements/issues/40)) ([e4ce158](https://github.com/muxinc/media-elements/commit/e4ce1584d16486fc5d445b130292e92a771fe0b6))
* **build-react-wrapper:** fix suppressHydrationWarning ([586d221](https://github.com/muxinc/media-elements/commit/586d22106c3618769c753914f84b933b6b92c70f))
* **custom-media-element:** fix track/source sync ([586d221](https://github.com/muxinc/media-elements/commit/586d22106c3618769c753914f84b933b6b92c70f))
* **example:** update colors / favicon ([b9fce07](https://github.com/muxinc/media-elements/commit/b9fce077e6ebbfbb124c8c52f83375b3a843953d))
* fix suppressHydrationWarning & track/source sync ([#19](https://github.com/muxinc/media-elements/issues/19)) ([586d221](https://github.com/muxinc/media-elements/commit/586d22106c3618769c753914f84b933b6b92c70f))
* **hls-video-element:** serialize config for SSR ([#128](https://github.com/muxinc/media-elements/issues/128)) ([80fc30e](https://github.com/muxinc/media-elements/commit/80fc30e45c1b28ffeaf3f940de072cdf46249576))
* lint issues ([d32a387](https://github.com/muxinc/media-elements/commit/d32a3874deb1e624f5c92d294aac776774d4da63))
* muted prop for react wrappers ([#143](https://github.com/muxinc/media-elements/issues/143)) ([d312f39](https://github.com/muxinc/media-elements/commit/d312f392a40602312f197fb793a7a8d41b7afa61))
* twitch video element version ([1b9b2be](https://github.com/muxinc/media-elements/commit/1b9b2beebb7601ed8a34ee87b7ea1349b08591a3))
* updating nextjs and react ([#198](https://github.com/muxinc/media-elements/issues/198)) ([5c3117e](https://github.com/muxinc/media-elements/commit/5c3117e60579e9567a8a268428ee295c52c2a2f4))
* updating nextjs and react ([#201](https://github.com/muxinc/media-elements/issues/201)) ([081a0c9](https://github.com/muxinc/media-elements/commit/081a0c9ee1df4562172162277855f04bf66542f6))
* upgrade dependencies ([#130](https://github.com/muxinc/media-elements/issues/130)) ([afb6797](https://github.com/muxinc/media-elements/commit/afb6797342db3be3d173957d44df49fd26ffafc5))
* upgrade dependencies ([#24](https://github.com/muxinc/media-elements/issues/24)) ([f5abdcf](https://github.com/muxinc/media-elements/commit/f5abdcff0637e7d1f6b82f4684d94fccaceb8484))
* version mismatch ([302f0d4](https://github.com/muxinc/media-elements/commit/302f0d4714f36526eaf430991e1eabd2b8b8178c))
* Vimeo config w/ React SSR + types ([#94](https://github.com/muxinc/media-elements/issues/94)) ([c8fed3e](https://github.com/muxinc/media-elements/commit/c8fed3e06282aa317d7acc67ce42f598a7fd1c4e))
* YT config on React (SSR) + config types ([#92](https://github.com/muxinc/media-elements/issues/92)) ([0894345](https://github.com/muxinc/media-elements/commit/089434504e72c8b2ffcc7e63dae0e85888b7ed52))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * dash-video-element bumped from ^0.3.1 to ^0.3.2
    * hls-video-element bumped from ^1.5.10 to ^1.5.11
    * shaka-video-element bumped from ^0.7.0 to ^0.7.1
    * videojs-video-element bumped from ^1.4.6 to ^1.4.7

## [1.2.0](https://github.com/muxinc/media-elements/compare/nextjs@1.1.11...nextjs@1.2.0) (2026-02-17)


### Features

* Add played ranges tracking to iframe based media elements ([#199](https://github.com/muxinc/media-elements/issues/199)) ([f15c263](https://github.com/muxinc/media-elements/commit/f15c2635cc75cd0df954b1037d13c32269a1243c))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * shaka-video-element bumped from ^0.6.21 to ^0.7.0
    * vimeo-video-element bumped from ^1.6.3 to ^1.7.0
    * youtube-video-element bumped from ^1.8.1 to ^1.9.0

## [1.1.11](https://github.com/muxinc/media-elements/compare/nextjs@1.1.10...nextjs@1.1.11) (2025-12-12)


### Bug Fixes

* updating nextjs and react ([#201](https://github.com/muxinc/media-elements/issues/201)) ([081a0c9](https://github.com/muxinc/media-elements/commit/081a0c9ee1df4562172162277855f04bf66542f6))

## [1.1.10](https://github.com/muxinc/media-elements/compare/nextjs@1.1.9...nextjs@1.1.10) (2025-12-08)


### Bug Fixes

* updating nextjs and react ([#198](https://github.com/muxinc/media-elements/issues/198)) ([5c3117e](https://github.com/muxinc/media-elements/commit/5c3117e60579e9567a8a268428ee295c52c2a2f4))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * vimeo-video-element bumped from ^1.6.2 to ^1.6.3

## [1.1.9](https://github.com/muxinc/media-elements/compare/nextjs@1.1.8...nextjs@1.1.9) (2025-11-25)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * cloudflare-video-element bumped from ^1.3.4 to ^1.3.5
    * dash-video-element bumped from ^0.3.0 to ^0.3.1
    * hls-video-element bumped from ^1.5.9 to ^1.5.10
    * jwplayer-video-element bumped from ^1.3.4 to ^1.3.5
    * shaka-video-element bumped from ^0.6.20 to ^0.6.21
    * spotify-audio-element bumped from ^1.0.3 to ^1.0.4
    * tiktok-video-element bumped from ^0.1.1 to ^0.1.2
    * twitch-video-element bumped from ^0.1.5 to ^0.1.6
    * videojs-video-element bumped from ^1.4.5 to ^1.4.6
    * vimeo-video-element bumped from ^1.6.1 to ^1.6.2
    * wistia-video-element bumped from ^1.3.5 to ^1.3.6
    * youtube-video-element bumped from ^1.8.0 to ^1.8.1

## [1.1.8](https://github.com/muxinc/media-elements/compare/nextjs@1.1.7...nextjs@1.1.8) (2025-11-13)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * youtube-video-element bumped from ^1.7.0 to ^1.8.0

## [1.1.7](https://github.com/muxinc/media-elements/compare/nextjs@1.1.6...nextjs@1.1.7) (2025-11-07)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * dash-video-element bumped from ^0.2.0 to ^0.3.0
    * hls-video-element bumped from ^1.5.8 to ^1.5.9
    * twitch-video-element bumped from ^0.1.4 to ^0.1.5
    * videojs-video-element bumped from ^1.4.4 to ^1.4.5
    * vimeo-video-element bumped from ^1.6.0 to ^1.6.1
    * wistia-video-element bumped from ^1.3.4 to ^1.3.5
    * youtube-video-element bumped from ^1.6.2 to ^1.7.0

## [1.1.6](https://github.com/muxinc/media-elements/compare/nextjs@1.1.5...nextjs@1.1.6) (2025-09-24)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * vimeo-video-element bumped from ^1.5.5 to ^1.6.0

## [1.1.5](https://github.com/muxinc/media-elements/compare/nextjs@1.1.4...nextjs@1.1.5) (2025-09-19)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * hls-video-element bumped from ^1.5.7 to ^1.5.8

## [1.1.4](https://github.com/muxinc/media-elements/compare/nextjs@1.1.3...nextjs@1.1.4) (2025-08-25)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * vimeo-video-element bumped from ^1.5.4 to ^1.5.5

## [1.1.3](https://github.com/muxinc/media-elements/compare/nextjs@1.1.2...nextjs@1.1.3) (2025-08-12)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * twitch-video-element bumped from ^0.1.3 to ^0.1.4

## [1.1.2](https://github.com/muxinc/media-elements/compare/nextjs@1.1.1...nextjs@1.1.2) (2025-08-08)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * cloudflare-video-element bumped from ^1.3.3 to ^1.3.4
    * dash-video-element bumped from ^0.1.6 to ^0.2.0
    * hls-video-element bumped from ^1.5.6 to ^1.5.7
    * jwplayer-video-element bumped from ^1.3.3 to ^1.3.4
    * shaka-video-element bumped from ^0.6.19 to ^0.6.20
    * spotify-audio-element bumped from ^1.0.2 to ^1.0.3
    * tiktok-video-element bumped from ^0.1.0 to ^0.1.1
    * twitch-video-element bumped from ^0.1.2 to ^0.1.3
    * videojs-video-element bumped from ^1.4.3 to ^1.4.4
    * vimeo-video-element bumped from ^1.5.3 to ^1.5.4
    * wistia-video-element bumped from ^1.3.3 to ^1.3.4
    * youtube-video-element bumped from ^1.6.1 to ^1.6.2

## [1.1.1](https://github.com/muxinc/media-elements/compare/nextjs@1.1.0...nextjs@1.1.1) (2025-07-16)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * vimeo-video-element bumped from ^1.5.2 to ^1.5.3

## [1.1.0](https://github.com/muxinc/media-elements/compare/nextjs@1.0.2...nextjs@1.1.0) (2025-07-15)


### Features

* Create TikTok Video Element ([#133](https://github.com/muxinc/media-elements/issues/133)) ([#145](https://github.com/muxinc/media-elements/issues/145)) ([89cf6d3](https://github.com/muxinc/media-elements/commit/89cf6d393710da96108a038530867130fe73d4d3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * tiktok-video-element bumped from ^0.0.1 to ^0.1.0
    * twitch-video-element bumped from ^0.1.1 to ^0.1.2

## [1.0.2](https://github.com/muxinc/media-elements/compare/nextjs@1.0.1...nextjs@1.0.2) (2025-07-14)


### Bug Fixes

* muted prop for react wrappers ([#143](https://github.com/muxinc/media-elements/issues/143)) ([d312f39](https://github.com/muxinc/media-elements/commit/d312f392a40602312f197fb793a7a8d41b7afa61))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * cloudflare-video-element bumped from ^1.3.2 to ^1.3.3
    * dash-video-element bumped from ^0.1.5 to ^0.1.6
    * hls-video-element bumped from ^1.5.5 to ^1.5.6
    * jwplayer-video-element bumped from ^1.3.2 to ^1.3.3
    * shaka-video-element bumped from ^0.6.18 to ^0.6.19
    * spotify-audio-element bumped from ^1.0.1 to ^1.0.2
    * twitch-video-element bumped from ^0.1.0 to ^0.1.1
    * videojs-video-element bumped from ^1.4.2 to ^1.4.3
    * vimeo-video-element bumped from ^1.5.1 to ^1.5.2
    * wistia-video-element bumped from ^1.3.2 to ^1.3.3
    * youtube-video-element bumped from ^1.6.0 to ^1.6.1

## [1.0.1](https://github.com/muxinc/media-elements/compare/nextjs@1.0.0...nextjs@1.0.1) (2025-07-11)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * spotify-audio-element bumped from ^1.0.0 to ^1.0.1

## [1.0.0](https://github.com/muxinc/media-elements/compare/nextjs@0.1.32...nextjs@1.0.0) (2025-07-10)


### ⚠ BREAKING CHANGES

* remove attributes in favor of config property

### Features

* add twitch-video-element ([#137](https://github.com/muxinc/media-elements/issues/137)) ([3715889](https://github.com/muxinc/media-elements/commit/3715889f341695dc6882a5028198abfaf8425352))
* use config instead of attributes ([#139](https://github.com/muxinc/media-elements/issues/139)) ([f4c8610](https://github.com/muxinc/media-elements/commit/f4c86102e1e07f3eb2d63fa5370bfb1b9061dc5d))


### Bug Fixes

* twitch video element version ([1b9b2be](https://github.com/muxinc/media-elements/commit/1b9b2beebb7601ed8a34ee87b7ea1349b08591a3))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * spotify-audio-element bumped from ^0.1.14 to ^1.0.0
    * twitch-video-element bumped from ^0.0.1 to ^0.1.0

## [0.1.32](https://github.com/muxinc/media-elements/compare/nextjs@0.1.31...nextjs@0.1.32) (2025-07-02)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * youtube-video-element bumped from ^1.5.3 to ^1.6.0

## [0.1.31](https://github.com/muxinc/media-elements/compare/nextjs@0.1.30...nextjs@0.1.31) (2025-06-26)


### Bug Fixes

* **hls-video-element:** serialize config for SSR ([#128](https://github.com/muxinc/media-elements/issues/128)) ([80fc30e](https://github.com/muxinc/media-elements/commit/80fc30e45c1b28ffeaf3f940de072cdf46249576))
* upgrade dependencies ([#130](https://github.com/muxinc/media-elements/issues/130)) ([afb6797](https://github.com/muxinc/media-elements/commit/afb6797342db3be3d173957d44df49fd26ffafc5))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * cloudflare-video-element bumped from ^1.3.1 to ^1.3.2
    * dash-video-element bumped from ^0.1.4 to ^0.1.5
    * hls-video-element bumped from ^1.5.4 to ^1.5.5
    * jwplayer-video-element bumped from ^1.3.1 to ^1.3.2
    * shaka-video-element bumped from ^0.6.17 to ^0.6.18
    * spotify-audio-element bumped from ^0.1.13 to ^0.1.14
    * videojs-video-element bumped from ^1.4.1 to ^1.4.2
    * vimeo-video-element bumped from ^1.5.0 to ^1.5.1
    * wistia-video-element bumped from ^1.3.1 to ^1.3.2
    * youtube-video-element bumped from ^1.5.2 to ^1.5.3

## [0.1.30](https://github.com/muxinc/media-elements/compare/nextjs@0.1.29...nextjs@0.1.30) (2025-06-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * youtube-video-element bumped from ^1.5.1 to ^1.5.2

## [0.1.29](https://github.com/muxinc/media-elements/compare/nextjs@0.1.28...nextjs@0.1.29) (2025-06-23)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * vimeo-video-element bumped from ^1.4.1 to ^1.5.0

## [0.1.28](https://github.com/muxinc/media-elements/compare/nextjs@0.1.27...nextjs@0.1.28) (2025-06-09)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * dash-video-element bumped from ^0.1.3 to ^0.1.4
    * hls-video-element bumped from ^1.5.3 to ^1.5.4
    * shaka-video-element bumped from ^0.6.16 to ^0.6.17

## [0.1.27](https://github.com/muxinc/media-elements/compare/nextjs@0.1.26...nextjs@0.1.27) (2025-06-07)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * dash-video-element bumped from ^0.1.2 to ^0.1.3
    * hls-video-element bumped from ^1.5.2 to ^1.5.3
    * shaka-video-element bumped from ^0.6.15 to ^0.6.16

## [0.1.26](https://github.com/muxinc/media-elements/compare/nextjs@0.1.25...nextjs@0.1.26) (2025-05-23)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * dash-video-element bumped from ^0.1.1 to ^0.1.2
    * hls-video-element bumped from ^1.5.1 to ^1.5.2
    * shaka-video-element bumped from ^0.6.14 to ^0.6.15

## [0.1.25](https://github.com/muxinc/media-elements/compare/nextjs@0.1.24...nextjs@0.1.25) (2025-04-29)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * hls-video-element bumped from ^1.5.0 to ^1.5.1

## [0.1.24](https://github.com/muxinc/media-elements/compare/nextjs@0.1.23...nextjs@0.1.24) (2025-04-02)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * shaka-video-element bumped from ^0.6.13 to ^0.6.14

## [0.1.23](https://github.com/muxinc/media-elements/compare/nextjs@0.1.22...nextjs@0.1.23) (2025-03-14)


### Bug Fixes

* Vimeo config w/ React SSR + types ([#94](https://github.com/muxinc/media-elements/issues/94)) ([c8fed3e](https://github.com/muxinc/media-elements/commit/c8fed3e06282aa317d7acc67ce42f598a7fd1c4e))
* YT config on React (SSR) + config types ([#92](https://github.com/muxinc/media-elements/issues/92)) ([0894345](https://github.com/muxinc/media-elements/commit/089434504e72c8b2ffcc7e63dae0e85888b7ed52))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * vimeo-video-element bumped from ^1.4.0 to ^1.4.1
    * youtube-video-element bumped from ^1.5.0 to ^1.5.1

## [0.1.22](https://github.com/muxinc/media-elements/compare/nextjs@0.1.21...nextjs@0.1.22) (2025-03-12)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * cloudflare-video-element bumped from ^1.3.0 to ^1.3.1
    * dash-video-element bumped from ^0.1.0 to ^0.1.1
    * hls-video-element bumped from ^1.4.1 to ^1.5.0
    * jwplayer-video-element bumped from ^1.3.0 to ^1.3.1
    * shaka-video-element bumped from ^0.6.12 to ^0.6.13
    * spotify-audio-element bumped from ^0.1.12 to ^0.1.13
    * videojs-video-element bumped from ^1.4.0 to ^1.4.1
    * vimeo-video-element bumped from ^1.3.0 to ^1.4.0
    * wistia-video-element bumped from ^1.3.0 to ^1.3.1
    * youtube-video-element bumped from ^1.4.0 to ^1.5.0

## [0.1.21](https://github.com/muxinc/media-elements/compare/nextjs@0.1.20...nextjs@0.1.21) (2025-02-20)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * youtube-video-element bumped from ^1.3.0 to ^1.4.0

## [0.1.20](https://github.com/muxinc/media-elements/compare/nextjs@0.1.19...nextjs@0.1.20) (2025-02-18)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * dash-video-element bumped from ^0.0.17 to ^0.1.0

## [0.1.19](https://github.com/muxinc/media-elements/compare/nextjs@0.1.18...nextjs@0.1.19) (2024-12-20)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * dash-video-element bumped from ^0.0.16 to ^0.0.17
    * hls-video-element bumped from ^1.4.0 to ^1.4.1
    * shaka-video-element bumped from ^0.6.11 to ^0.6.12

## [0.1.18](https://github.com/muxinc/media-elements/compare/nextjs@0.1.17...nextjs@0.1.18) (2024-12-19)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * cloudflare-video-element bumped from ^1.2.0 to ^1.3.0
    * dash-video-element bumped from ^0.0.15 to ^0.0.16
    * hls-video-element bumped from ^1.3.0 to ^1.4.0
    * jwplayer-video-element bumped from ^1.2.0 to ^1.3.0
    * shaka-video-element bumped from ^0.6.10 to ^0.6.11
    * spotify-audio-element bumped from ^0.1.11 to ^0.1.12
    * videojs-video-element bumped from ^1.3.0 to ^1.4.0
    * vimeo-video-element bumped from ^1.2.0 to ^1.3.0
    * wistia-video-element bumped from ^1.2.0 to ^1.3.0
    * youtube-video-element bumped from ^1.2.0 to ^1.3.0

## [0.1.17](https://github.com/muxinc/media-elements/compare/nextjs-v0.1.16...nextjs@0.1.17) (2024-12-19)


### Features

* add event support to React wrappers ([8522e2a](https://github.com/muxinc/media-elements/commit/8522e2a7dde94639029b45f52c63ccce77c89ac1))
* add shaka-video ([#14](https://github.com/muxinc/media-elements/issues/14)) ([b56fe74](https://github.com/muxinc/media-elements/commit/b56fe743516663d35741b771a03ae12879f84296))
* **example:** add mux-video-react ([a656903](https://github.com/muxinc/media-elements/commit/a656903013f73012d879dc4b2e6e3236a00d363e))
* use ce-la-react, fix React 19 issues ([#61](https://github.com/muxinc/media-elements/issues/61)) ([0a734e9](https://github.com/muxinc/media-elements/commit/0a734e94149172bfd3019cf03ac3a3e74f395ac1))


### Bug Fixes

* add Airplay support to hls-video ([#40](https://github.com/muxinc/media-elements/issues/40)) ([e4ce158](https://github.com/muxinc/media-elements/commit/e4ce1584d16486fc5d445b130292e92a771fe0b6))
* **build-react-wrapper:** fix suppressHydrationWarning ([586d221](https://github.com/muxinc/media-elements/commit/586d22106c3618769c753914f84b933b6b92c70f))
* **custom-media-element:** fix track/source sync ([586d221](https://github.com/muxinc/media-elements/commit/586d22106c3618769c753914f84b933b6b92c70f))
* **example:** update colors / favicon ([b9fce07](https://github.com/muxinc/media-elements/commit/b9fce077e6ebbfbb124c8c52f83375b3a843953d))
* fix suppressHydrationWarning & track/source sync ([#19](https://github.com/muxinc/media-elements/issues/19)) ([586d221](https://github.com/muxinc/media-elements/commit/586d22106c3618769c753914f84b933b6b92c70f))
* lint issues ([d32a387](https://github.com/muxinc/media-elements/commit/d32a3874deb1e624f5c92d294aac776774d4da63))
* upgrade dependencies ([#24](https://github.com/muxinc/media-elements/issues/24)) ([f5abdcf](https://github.com/muxinc/media-elements/commit/f5abdcff0637e7d1f6b82f4684d94fccaceb8484))
* version mismatch ([302f0d4](https://github.com/muxinc/media-elements/commit/302f0d4714f36526eaf430991e1eabd2b8b8178c))

## [0.1.16](https://github.com/muxinc/media-elements/compare/nextjs-v0.1.15...nextjs@0.1.16) (2024-12-19)


### Features

* add event support to React wrappers ([8522e2a](https://github.com/muxinc/media-elements/commit/8522e2a7dde94639029b45f52c63ccce77c89ac1))
* add shaka-video ([#14](https://github.com/muxinc/media-elements/issues/14)) ([b56fe74](https://github.com/muxinc/media-elements/commit/b56fe743516663d35741b771a03ae12879f84296))
* **example:** add mux-video-react ([a656903](https://github.com/muxinc/media-elements/commit/a656903013f73012d879dc4b2e6e3236a00d363e))
* use ce-la-react, fix React 19 issues ([#61](https://github.com/muxinc/media-elements/issues/61)) ([0a734e9](https://github.com/muxinc/media-elements/commit/0a734e94149172bfd3019cf03ac3a3e74f395ac1))


### Bug Fixes

* add Airplay support to hls-video ([#40](https://github.com/muxinc/media-elements/issues/40)) ([e4ce158](https://github.com/muxinc/media-elements/commit/e4ce1584d16486fc5d445b130292e92a771fe0b6))
* **build-react-wrapper:** fix suppressHydrationWarning ([586d221](https://github.com/muxinc/media-elements/commit/586d22106c3618769c753914f84b933b6b92c70f))
* **custom-media-element:** fix track/source sync ([586d221](https://github.com/muxinc/media-elements/commit/586d22106c3618769c753914f84b933b6b92c70f))
* **example:** update colors / favicon ([b9fce07](https://github.com/muxinc/media-elements/commit/b9fce077e6ebbfbb124c8c52f83375b3a843953d))
* fix suppressHydrationWarning & track/source sync ([#19](https://github.com/muxinc/media-elements/issues/19)) ([586d221](https://github.com/muxinc/media-elements/commit/586d22106c3618769c753914f84b933b6b92c70f))
* lint issues ([d32a387](https://github.com/muxinc/media-elements/commit/d32a3874deb1e624f5c92d294aac776774d4da63))
* upgrade dependencies ([#24](https://github.com/muxinc/media-elements/issues/24)) ([f5abdcf](https://github.com/muxinc/media-elements/commit/f5abdcff0637e7d1f6b82f4684d94fccaceb8484))
* version mismatch ([302f0d4](https://github.com/muxinc/media-elements/commit/302f0d4714f36526eaf430991e1eabd2b8b8178c))

## [0.1.15](https://github.com/muxinc/media-elements/compare/nextjs@0.1.14...nextjs@0.1.15) (2024-12-19)


### Features

* use ce-la-react, fix React 19 issues ([#61](https://github.com/muxinc/media-elements/issues/61)) ([0a734e9](https://github.com/muxinc/media-elements/commit/0a734e94149172bfd3019cf03ac3a3e74f395ac1))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * cloudflare-video-element bumped from ^1.1.6 to ^1.2.0
    * dash-video-element bumped from ^0.0.14 to ^0.0.15
    * hls-video-element bumped from ^1.2.11 to ^1.3.0
    * jwplayer-video-element bumped from ^1.1.7 to ^1.2.0
    * shaka-video-element bumped from ^0.6.9 to ^0.6.10
    * spotify-audio-element bumped from ^0.1.10 to ^0.1.11
    * videojs-video-element bumped from ^1.2.7 to ^1.3.0
    * vimeo-video-element bumped from ^1.1.7 to ^1.2.0
    * wistia-video-element bumped from ^1.1.7 to ^1.2.0
    * youtube-video-element bumped from ^1.1.6 to ^1.2.0

## [0.1.14](https://github.com/muxinc/media-elements/compare/nextjs@0.1.13...nextjs@0.1.14) (2024-11-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * dash-video-element bumped from ^0.0.13 to ^0.0.14
    * hls-video-element bumped from ^1.2.10 to ^1.2.11
    * shaka-video-element bumped from ^0.6.8 to ^0.6.9

## [0.1.13](https://github.com/muxinc/media-elements/compare/nextjs@0.1.12...nextjs@0.1.13) (2024-11-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * dash-video-element bumped from ^0.0.12 to ^0.0.13
    * hls-video-element bumped from ^1.2.9 to ^1.2.10
    * shaka-video-element bumped from ^0.6.7 to ^0.6.8

## [0.1.12](https://github.com/muxinc/media-elements/compare/nextjs@0.1.11...nextjs@0.1.12) (2024-11-25)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * dash-video-element bumped from ^0.0.11 to ^0.0.12
    * hls-video-element bumped from ^1.2.8 to ^1.2.9
    * shaka-video-element bumped from ^0.6.6 to ^0.6.7

## [0.1.11](https://github.com/muxinc/media-elements/compare/nextjs@0.1.10...nextjs@0.1.11) (2024-11-06)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * vimeo-video-element bumped from ^1.1.6 to ^1.1.7

## [0.1.10](https://github.com/muxinc/media-elements/compare/nextjs@0.1.9...nextjs@0.1.10) (2024-09-25)


### Bug Fixes

* add Airplay support to hls-video ([#40](https://github.com/muxinc/media-elements/issues/40)) ([e4ce158](https://github.com/muxinc/media-elements/commit/e4ce1584d16486fc5d445b130292e92a771fe0b6))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * hls-video-element bumped from ^1.2.7 to ^1.2.8

## [0.1.9](https://github.com/muxinc/media-elements/compare/nextjs@0.1.8...nextjs@0.1.9) (2024-06-14)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * cloudflare-video-element bumped from ^1.1.5 to ^1.1.6
    * dash-video-element bumped from ^0.0.10 to ^0.0.11
    * hls-video-element bumped from ^1.2.6 to ^1.2.7
    * jwplayer-video-element bumped from ^1.1.6 to ^1.1.7
    * shaka-video-element bumped from ^0.6.5 to ^0.6.6
    * spotify-audio-element bumped from ^0.1.9 to ^0.1.10
    * videojs-video-element bumped from ^1.2.6 to ^1.2.7
    * vimeo-video-element bumped from ^1.1.5 to ^1.1.6
    * wistia-video-element bumped from ^1.1.6 to ^1.1.7
    * youtube-video-element bumped from ^1.1.5 to ^1.1.6

## [0.1.8](https://github.com/muxinc/media-elements/compare/nextjs@0.1.7...nextjs@0.1.8) (2024-06-07)


### Bug Fixes

* upgrade dependencies ([#24](https://github.com/muxinc/media-elements/issues/24)) ([f5abdcf](https://github.com/muxinc/media-elements/commit/f5abdcff0637e7d1f6b82f4684d94fccaceb8484))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * dash-video-element bumped from ^0.0.9 to ^0.0.10
    * hls-video-element bumped from ^1.2.5 to ^1.2.6
    * jwplayer-video-element bumped from ^1.1.5 to ^1.1.6
    * shaka-video-element bumped from ^0.6.4 to ^0.6.5
    * videojs-video-element bumped from ^1.2.5 to ^1.2.6
    * wistia-video-element bumped from ^1.1.5 to ^1.1.6

## [0.1.7](https://github.com/muxinc/media-elements/compare/nextjs@0.1.6...nextjs@0.1.7) (2024-05-27)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * cloudflare-video-element bumped from ^1.1.4 to ^1.1.5
    * dash-video-element bumped from ^0.0.8 to ^0.0.9
    * hls-video-element bumped from ^1.2.4 to ^1.2.5
    * jwplayer-video-element bumped from ^1.1.4 to ^1.1.5
    * shaka-video-element bumped from ^0.6.3 to ^0.6.4
    * spotify-audio-element bumped from ^0.1.8 to ^0.1.9
    * videojs-video-element bumped from ^1.2.4 to ^1.2.5
    * vimeo-video-element bumped from ^1.1.4 to ^1.1.5
    * wistia-video-element bumped from ^1.1.4 to ^1.1.5
    * youtube-video-element bumped from ^1.1.4 to ^1.1.5

## [0.1.6](https://github.com/muxinc/media-elements/compare/nextjs@0.1.5...nextjs@0.1.6) (2024-05-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * cloudflare-video-element bumped from ^1.1.3 to ^1.1.4
    * dash-video-element bumped from ^0.0.7 to ^0.0.8
    * hls-video-element bumped from ^1.2.3 to ^1.2.4
    * jwplayer-video-element bumped from ^1.1.3 to ^1.1.4
    * shaka-video-element bumped from ^0.6.2 to ^0.6.3
    * spotify-audio-element bumped from ^0.1.7 to ^0.1.8
    * videojs-video-element bumped from ^1.2.3 to ^1.2.4
    * vimeo-video-element bumped from ^1.1.3 to ^1.1.4
    * wistia-video-element bumped from ^1.1.3 to ^1.1.4
    * youtube-video-element bumped from ^1.1.3 to ^1.1.4

## [0.1.5](https://github.com/muxinc/media-elements/compare/nextjs@0.1.4...nextjs@0.1.5) (2024-05-24)


### Bug Fixes

* **build-react-wrapper:** fix suppressHydrationWarning ([586d221](https://github.com/muxinc/media-elements/commit/586d22106c3618769c753914f84b933b6b92c70f))
* **custom-media-element:** fix track/source sync ([586d221](https://github.com/muxinc/media-elements/commit/586d22106c3618769c753914f84b933b6b92c70f))
* fix suppressHydrationWarning & track/source sync ([#19](https://github.com/muxinc/media-elements/issues/19)) ([586d221](https://github.com/muxinc/media-elements/commit/586d22106c3618769c753914f84b933b6b92c70f))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * cloudflare-video-element bumped from ^1.1.2 to ^1.1.3
    * dash-video-element bumped from ^0.0.6 to ^0.0.7
    * hls-video-element bumped from ^1.2.2 to ^1.2.3
    * jwplayer-video-element bumped from ^1.1.2 to ^1.1.3
    * shaka-video-element bumped from ^0.6.1 to ^0.6.2
    * spotify-audio-element bumped from ^0.1.6 to ^0.1.7
    * videojs-video-element bumped from ^1.2.2 to ^1.2.3
    * vimeo-video-element bumped from ^1.1.2 to ^1.1.3
    * wistia-video-element bumped from ^1.1.2 to ^1.1.3
    * youtube-video-element bumped from ^1.1.2 to ^1.1.3

## [0.1.4](https://github.com/muxinc/media-elements/compare/nextjs@0.1.3...nextjs@0.1.4) (2024-05-16)


### Features

* add shaka-video ([#14](https://github.com/muxinc/media-elements/issues/14)) ([b56fe74](https://github.com/muxinc/media-elements/commit/b56fe743516663d35741b771a03ae12879f84296))


### Bug Fixes

* **example:** update colors / favicon ([b9fce07](https://github.com/muxinc/media-elements/commit/b9fce077e6ebbfbb124c8c52f83375b3a843953d))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * cloudflare-video-element bumped from ^1.1.1 to ^1.1.2
    * dash-video-element bumped from ^0.0.5 to ^0.0.6
    * hls-video-element bumped from ^1.2.1 to ^1.2.2
    * jwplayer-video-element bumped from ^1.1.1 to ^1.1.2
    * shaka-video-element bumped from ^0.6.0 to ^0.6.1
    * spotify-audio-element bumped from ^0.1.5 to ^0.1.6
    * videojs-video-element bumped from ^1.2.1 to ^1.2.2
    * vimeo-video-element bumped from ^1.1.1 to ^1.1.2
    * wistia-video-element bumped from ^1.1.1 to ^1.1.2
    * youtube-video-element bumped from ^1.1.1 to ^1.1.2

## [0.1.3](https://github.com/muxinc/media-elements/compare/nextjs-v0.1.2...nextjs@0.1.3) (2024-05-09)


### Features

* add event support to React wrappers ([8522e2a](https://github.com/muxinc/media-elements/commit/8522e2a7dde94639029b45f52c63ccce77c89ac1))
* **example:** add mux-video-react ([a656903](https://github.com/muxinc/media-elements/commit/a656903013f73012d879dc4b2e6e3236a00d363e))


### Bug Fixes

* lint issues ([d32a387](https://github.com/muxinc/media-elements/commit/d32a3874deb1e624f5c92d294aac776774d4da63))
* version mismatch ([302f0d4](https://github.com/muxinc/media-elements/commit/302f0d4714f36526eaf430991e1eabd2b8b8178c))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * cloudflare-video-element bumped from ^1.1.0 to ^1.1.1
    * dash-video-element bumped from ^0.0.4 to ^0.0.5
    * hls-video-element bumped from ^1.2.0 to ^1.2.1
    * jwplayer-video-element bumped from ^1.1.0 to ^1.1.1
    * spotify-audio-element bumped from ^0.1.4 to ^0.1.5
    * videojs-video-element bumped from ^1.2.0 to ^1.2.1
    * vimeo-video-element bumped from ^1.1.0 to ^1.1.1
    * wistia-video-element bumped from ^1.1.0 to ^1.1.1
    * youtube-video-element bumped from ^1.1.0 to ^1.1.1

## [0.1.2](https://github.com/muxinc/media-elements/compare/nextjs-v0.1.1...nextjs@0.1.2) (2024-05-08)


### Features

* add event support to React wrappers ([8522e2a](https://github.com/muxinc/media-elements/commit/8522e2a7dde94639029b45f52c63ccce77c89ac1))


### Bug Fixes

* lint issues ([d32a387](https://github.com/muxinc/media-elements/commit/d32a3874deb1e624f5c92d294aac776774d4da63))
* version mismatch ([302f0d4](https://github.com/muxinc/media-elements/commit/302f0d4714f36526eaf430991e1eabd2b8b8178c))

## [0.1.1](https://github.com/muxinc/media-elements/compare/nextjs-v0.1.0...nextjs@0.1.1) (2024-05-08)


### Features

* add event support to React wrappers ([8522e2a](https://github.com/muxinc/media-elements/commit/8522e2a7dde94639029b45f52c63ccce77c89ac1))


### Bug Fixes

* lint issues ([d32a387](https://github.com/muxinc/media-elements/commit/d32a3874deb1e624f5c92d294aac776774d4da63))
* version mismatch ([302f0d4](https://github.com/muxinc/media-elements/commit/302f0d4714f36526eaf430991e1eabd2b8b8178c))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * cloudflare-video-element bumped from ^1.0.3 to ^1.1.0
    * dash-video-element bumped from ^0.0.3 to ^0.0.4
    * hls-video-element bumped from ^1.1.4 to ^1.2.0
    * jwplayer-video-element bumped from ^1.0.6 to ^1.1.0
    * spotify-audio-element bumped from ^0.1.2 to ^0.1.4
    * videojs-video-element bumped from ^1.1.1 to ^1.2.0
    * vimeo-video-element bumped from ^1.0.3 to ^1.1.0
    * wistia-video-element bumped from ^1.0.8 to ^1.1.0
    * youtube-video-element bumped from ^1.0.0 to ^1.1.0
