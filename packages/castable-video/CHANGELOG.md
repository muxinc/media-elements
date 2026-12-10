# Changelog

[npm history][1]

[1]: https://www.npmjs.com/package/castable-video?activeTab=versions


## [1.1.18](https://github.com/muxinc/media-elements/compare/castable-video@1.1.17...castable-video@1.1.18) (2026-12-10)


### Bug Fixes

* **castable-video:** skip HTTP cache on HLS HEAD check ([#274](https://github.com/muxinc/media-elements/issues/274)) ([ac6cb0f](https://github.com/muxinc/media-elements/commit/ac6cb0f835e1dab77e4e50a66d3eb9ae9f0d841b))
* **castable-video:** use castContentType to check for HLS ([#271](https://github.com/muxinc/media-elements/issues/271)) ([5143a5b](https://github.com/muxinc/media-elements/commit/5143a5baa869f878da4e23057c31655c27293b3b))

## [1.1.17](https://github.com/muxinc/media-elements/compare/castable-video@1.1.16...castable-video@1.1.17) (2026-10-19)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * custom-media-element bumped from ~1.4.6 to ~1.4.7

## [1.1.16](https://github.com/muxinc/media-elements/compare/castable-video@1.1.15...castable-video@1.1.16) (2026-05-06)


### Bug Fixes

* use private field in #castPlayer getter to avoid side effects ([#244](https://github.com/muxinc/media-elements/issues/244)) ([d27f204](https://github.com/muxinc/media-elements/commit/d27f20462cae66a350279c4e96b67d6912b07f9c))

## [1.1.15](https://github.com/muxinc/media-elements/compare/castable-video@1.1.14...castable-video@1.1.15) (2026-05-04)


### Bug Fixes

* format castable mixin ([7271ee3](https://github.com/muxinc/media-elements/commit/7271ee349933c91fbe1d5e634978d677579bd3dd))

## [1.1.14](https://github.com/muxinc/media-elements/compare/castable-video@1.1.13...castable-video@1.1.14) (2026-04-29)


### Bug Fixes

* correct hlsSegmentFormat for HLS streams with AAC audio in castable-video ([#234](https://github.com/muxinc/media-elements/issues/234)) ([a547dc2](https://github.com/muxinc/media-elements/commit/a547dc2741fee2b69378b4254ffbd07a36288d1c))

## [1.1.13](https://github.com/muxinc/media-elements/compare/castable-video@1.1.12...castable-video@1.1.13) (2026-04-20)


### Bug Fixes

* chromecast for HLS streams with separate audio renditions ([#227](https://github.com/muxinc/media-elements/issues/227)) ([db67528](https://github.com/muxinc/media-elements/commit/db675287b58e2ceb95ac600d4eaa1f4a018f5cee))

## [1.1.12](https://github.com/muxinc/media-elements/compare/castable-video@1.1.11...castable-video@1.1.12) (2026-03-19)


### Bug Fixes

* Patch Memory Leaks ([#218](https://github.com/muxinc/media-elements/issues/218)) ([4708538](https://github.com/muxinc/media-elements/commit/47085388536970d9a7f8e41132f6ea9fbf4e07b2))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * custom-media-element bumped from ~1.4.5 to ~1.4.6

## [1.1.11](https://github.com/muxinc/media-elements/compare/castable-video@1.1.10...castable-video@1.1.11) (2025-09-24)


### Bug Fixes

* **castable-video:** Explicitly set TS segment format to prevent playback stalling ([#162](https://github.com/muxinc/media-elements/issues/162)) ([d9bbca3](https://github.com/muxinc/media-elements/commit/d9bbca34b6c1817fb1bc6c881ef692717051d141))

## [1.1.10](https://github.com/muxinc/media-elements/compare/castable-video@1.1.9...castable-video@1.1.10) (2025-06-09)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * custom-media-element bumped from ~1.4.4 to ~1.4.5

## [1.1.9](https://github.com/muxinc/media-elements/compare/castable-video@1.1.8...castable-video@1.1.9) (2025-06-07)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * custom-media-element bumped from ~1.4.3 to ~1.4.4

## [1.1.8](https://github.com/muxinc/media-elements/compare/castable-video@1.1.7...castable-video@1.1.8) (2025-05-23)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * custom-media-element bumped from ~1.4.2 to ~1.4.3

## [1.1.7](https://github.com/muxinc/media-elements/compare/castable-video@1.1.6...castable-video@1.1.7) (2025-05-01)


### Bug Fixes

* callback on watchAvailability bug ([#106](https://github.com/muxinc/media-elements/issues/106)) ([3a6544c](https://github.com/muxinc/media-elements/commit/3a6544ca6eabbd9e91dde6a90327c6d78588c314))

## [1.1.6](https://github.com/muxinc/media-elements/compare/castable-video@1.1.5...castable-video@1.1.6) (2025-04-25)


### Bug Fixes

* media api unresponssive after session error ([#102](https://github.com/muxinc/media-elements/issues/102)) ([0ee2d78](https://github.com/muxinc/media-elements/commit/0ee2d78abd755a13d39280d7505330d9edd94642)), closes [#96](https://github.com/muxinc/media-elements/issues/96)

## [1.1.5](https://github.com/muxinc/media-elements/compare/castable-video@1.1.4...castable-video@1.1.5) (2025-03-12)


### Bug Fixes

* **castable-video:** Enable playback of HLS videos with .m4s segments ([#89](https://github.com/muxinc/media-elements/issues/89)) ([9624547](https://github.com/muxinc/media-elements/commit/9624547111e1036bfd377574b955c1c6677c4513))

## [1.1.4](https://github.com/muxinc/media-elements/compare/castable-video@1.1.3...castable-video@1.1.4) (2024-12-20)


### Bug Fixes

* no cast framework rq w/ disableremoteplayback ([#72](https://github.com/muxinc/media-elements/issues/72)) ([fd7a34d](https://github.com/muxinc/media-elements/commit/fd7a34df003a6cb7c0edf9e00df6562b5334bad3)), closes [#59](https://github.com/muxinc/media-elements/issues/59)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * custom-media-element bumped from ~1.4.1 to ~1.4.2

## [1.1.3](https://github.com/muxinc/media-elements/compare/castable-video@1.1.2...castable-video@1.1.3) (2024-11-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * custom-media-element bumped from ~1.4.0 to ~1.4.1

## [1.1.2](https://github.com/muxinc/media-elements/compare/castable-video@1.1.1...castable-video@1.1.2) (2024-11-26)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * custom-media-element bumped from ~1.3.3 to ~1.4.0

## [1.1.1](https://github.com/muxinc/media-elements/compare/castable-video@1.1.0...castable-video@1.1.1) (2024-11-25)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * custom-media-element bumped from ~1.3.2 to ~1.3.3

## [1.1.0](https://github.com/muxinc/media-elements/compare/castable-video@1.0.10...castable-video@1.1.0) (2024-08-13)


### Features

* **castable-video:** Add castCustomData to send arbitrary custom data to receiver app on load. ([dcc50be](https://github.com/muxinc/media-elements/commit/dcc50be4d1bef4cf91978f8ffd97bd5f5ea908d0))

## [1.0.10](https://github.com/muxinc/media-elements/compare/castable-video@1.0.9...castable-video@1.0.10) (2024-06-07)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * custom-media-element bumped from ~1.3.1 to ~1.3.2

## [1.0.9](https://github.com/muxinc/media-elements/compare/castable-video@1.0.8...castable-video@1.0.9) (2024-05-24)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * custom-media-element bumped from ~1.3.0 to ~1.3.1

## [1.0.8](https://github.com/muxinc/media-elements/compare/castable-video@1.0.7...castable-video@1.0.8) (2024-05-17)


### Bug Fixes

* chrome.cast.isAvailable fatal typeerror ([#15](https://github.com/muxinc/media-elements/issues/15)) ([8a7862f](https://github.com/muxinc/media-elements/commit/8a7862fbc83a47f52e03d0a81af82ca76c473038))

## [1.0.7](https://github.com/muxinc/media-elements/compare/castable-video-v1.0.6...castable-video@1.0.7) (2024-05-08)


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * custom-media-element bumped from ~1.2.3 to ~1.3.0

## [1.0.6](https://github.com/muxinc/castable-video/compare/v1.0.5...v1.0.6) (2024-01-02)


### Bug Fixes

* upgrade custom-media-element ([#21](https://github.com/muxinc/castable-video/issues/21)) ([d559665](https://github.com/muxinc/castable-video/commit/d559665fd070ea4154124c9296c8bef6b4eb387a))


## [1.0.5](https://github.com/muxinc/castable-video/compare/v1.0.4...v1.0.5) (2023-12-11)


### Bug Fixes

* upgrade custom-media-element ([#20](https://github.com/muxinc/castable-video/issues/20)) ([fa928ca](https://github.com/muxinc/castable-video/commit/fa928cacbbcac10cab6f57e0114f07f053696b50))



## [1.0.4](https://github.com/muxinc/castable-video/compare/v1.0.3...v1.0.4) (2023-12-07)


### Bug Fixes

* upgrade custom-media-element + dev deps ([#19](https://github.com/muxinc/castable-video/issues/19)) ([3ff0b6d](https://github.com/muxinc/castable-video/commit/3ff0b6de97688c0a8222df52771cb66f26663164))



## [1.0.3](https://github.com/muxinc/castable-video/compare/v1.0.2...v1.0.3) (2023-12-06)


### Bug Fixes

* volume level if string ([#18](https://github.com/muxinc/castable-video/issues/18)) ([e5376af](https://github.com/muxinc/castable-video/commit/e5376af7648bff53b4927db6bcc4c5182b56dae7))



## [1.0.2](https://github.com/muxinc/castable-video/compare/v1.0.1...v1.0.2) (2023-12-06)


### Bug Fixes

* add mixin type ([#17](https://github.com/muxinc/castable-video/issues/17)) ([876abfc](https://github.com/muxinc/castable-video/commit/876abfc090cbdde1f18feb6eb8d5657227c0f834))



## [1.0.1](https://github.com/muxinc/castable-video/compare/v1.0.0...v1.0.1) (2023-11-30)


### Bug Fixes

* upgrade dependencies, readme ([81e5721](https://github.com/muxinc/castable-video/commit/81e5721f0e1e19ba16f4108adf02b72ca84bbb1a))



# [1.0.0](https://github.com/muxinc/castable-video/compare/v0.5.3...v1.0.0) (2023-10-28)



## [0.5.3](https://github.com/muxinc/castable-video/compare/v0.5.2...v0.5.3) (2023-09-27)


### Bug Fixes

* simplify tooling ([#15](https://github.com/muxinc/castable-video/issues/15)) ([d73a848](https://github.com/muxinc/castable-video/commit/d73a8480c6a35ccc8799c065c57770260a9ac3bb))



## [0.5.2](https://github.com/muxinc/castable-video/compare/v0.5.1...v0.5.2) (2023-03-07)


### Bug Fixes

* Add some simple checks/conditions for basic SSR support. ([#13](https://github.com/muxinc/castable-video/issues/13)) ([fbab309](https://github.com/muxinc/castable-video/commit/fbab309a3a7a02057d6eac2b1a9232e018803093))



## [0.5.1](https://github.com/muxinc/castable-video/compare/v0.5.0...v0.5.1) (2023-03-03)


### Features

* add support for inferred streamType from media-ui-extensions. ([#12](https://github.com/muxinc/castable-video/issues/12)) ([558d8a2](https://github.com/muxinc/castable-video/commit/558d8a2cd3ac1f1ebb2ddc0f69aeb0c9c5558be9))



# [0.5.0](https://github.com/muxinc/castable-video/compare/v0.4.5...v0.5.0) (2022-07-15)


### Bug Fixes

* add castState ([#9](https://github.com/muxinc/castable-video/issues/9)) ([25e39e8](https://github.com/muxinc/castable-video/commit/25e39e8876d5e9bce04664866e63421d41e4704f))



## [0.4.5](https://github.com/muxinc/castable-video/compare/v0.4.4...v0.4.5) (2022-06-15)



## [0.4.4](https://github.com/muxinc/castable-video/compare/v0.4.3...v0.4.4) (2022-06-15)


## [0.4.3](https://github.com/muxinc/castable-video/compare/v0.4.2...v0.4.3) (2022-06-15)



## [0.4.2](https://github.com/muxinc/castable-video/compare/v0.4.1...v0.4.2) (2022-06-15)



## [0.4.1](https://github.com/muxinc/castable-video/compare/v0.4.0...v0.4.1) (2022-06-15)



# [0.4.0](https://github.com/muxinc/castable-video/compare/v0.3.0...v0.4.0) (2022-06-06)


### Features

* add m3u8 subtitles, add resume session ([#4](https://github.com/muxinc/castable-video/issues/4)) ([3ae3759](https://github.com/muxinc/castable-video/commit/3ae3759fbe26ba092d3a8fc098be8fcd7121ede7))



# [0.3.0](https://github.com/muxinc/castable-video/compare/v0.2.0...v0.3.0) (2022-05-27)


### Features

* rename attributes and docs ([#3](https://github.com/muxinc/castable-video/issues/3)) ([c02a6ec](https://github.com/muxinc/castable-video/commit/c02a6ec73a78968c8b8c0fa1b52a0f3c20d24c28))



# [0.2.0](https://github.com/muxinc/castable-video/compare/5f32587ea1d6ef7ba0f494f9662f04cf3b360e75...v0.2.0) (2022-05-20)


* feat!: name CastableVideo to CastableVideoElement ([3bcf843](https://github.com/muxinc/castable-video/commit/3bcf8439ef02aca13401ed7b48ac0079e469646f))


### Features

* add castable-video ([#1](https://github.com/muxinc/castable-video/issues/1)) ([5f32587](https://github.com/muxinc/castable-video/commit/5f32587ea1d6ef7ba0f494f9662f04cf3b360e75))


### BREAKING CHANGES

* for consistency with other Mux media elements
