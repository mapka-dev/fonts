# Change Log
## Mapka font stack

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.6.2](https://github.com/mapka-dev/fonts/compare/v0.6.1...v0.6.2) (2026-12-27)

**Note:** Version bump only for package @mapka/fonts-root

## [0.6.1](https://github.com/mapka-dev/fonts/compare/v0.6.0...v0.6.1) (2026-12-08)

**Note:** Version bump only for package @mapka/fonts-root

## [0.6.0](https://github.com/mapka-dev/fonts/compare/v0.5.1...v0.6.0) (2026-11-15)

### ⚠ BREAKING CHANGES

* **font-sdf:** readFont returns an opentype.js 2 Font. Its name table
  is keyed by platform, so font.tables.name.<field>.en is undefined; use
  fontName(font) instead. Mapka API createFont reads
  tables.name.preferredFamily.en and must switch to fontName before it
  takes this release. Fonts whose unicode name table lacks a field that
  another platform has may also get a different name, because
  getEnglishName reads only the first platform present.

### Features

* **font-sdf:** opentype.js 2, export fontName ([b9adceb](https://github.com/mapka-dev/fonts/commit/b9adceb10c9438f7c72dc7b0cb5f60537de06825)) - by @chyzwar

### Bug Fixes

* **publish:** rename removePackageFields to stripPackageKeys ([6b75747](https://github.com/mapka-dev/fonts/commit/6b75747a31138ae8afd3ba2f497830d1efdb695f)) - by @chyzwar

## [0.5.1](https://github.com/mapka-dev/fonts/compare/v0.5.0...v0.5.1) (2025-11-07)

**Note:** Version bump only for package @mapka/fonts-root

## [0.5.0](https://github.com/mapka-dev/fonts/compare/v0.4.0...v0.5.0) (2025-11-06)

### Features

* fonts added by my automtomation script ([714721a](https://github.com/mapka-dev/fonts/commit/714721a57940f5e0a440b231d041baa36d627618)) - by @Ariel-Mutebi
* small fixes ([f4a1604](https://github.com/mapka-dev/fonts/commit/f4a1604a6102e969a4d25a7a020ddb70c31fd4cc)) - by @chyzwar

## [0.4.0](https://github.com/mapka-dev/fonts/compare/v0.3.0...v0.4.0) (2025-10-27)

### Features

* **fonts:** added nunito font ([267cd4d](https://github.com/mapka-dev/fonts/commit/267cd4db7fcefed4a131c035c152e2b81aa9bd3a)) - by @chyzwar

## [0.3.0](https://github.com/mapka-dev/fonts/compare/v0.2.3...v0.3.0) (2025-04-30)

### Features

* **fonts:** make upload more configurable ([07ca1d0](https://github.com/mapka-dev/fonts/commit/07ca1d07d5d271569ad341a1120e6d474b592401)) - by @chyzwar

### Bug Fixes

* **font-sdf:** fix glyph serialisation for 0 ([cb64d52](https://github.com/mapka-dev/fonts/commit/cb64d52106e141478f697f047cccfaaef3210872)) - by @chyzwar

## [0.2.3](https://github.com/mapka-dev/fonts/compare/v0.2.2...v0.2.3) (2025-04-29)

**Note:** Version bump only for package @mapka/fonts-root

## [0.2.2](https://github.com/mapka-dev/fonts/compare/v0.2.1...v0.2.2) (2025-04-29)

### Bug Fixes

* **font-sdf:** fix range ([2d67e9a](https://github.com/mapka-dev/fonts/commit/2d67e9adee9979a560d42fb24cdc61c96b89c0cf)) - by @chyzwar

## [0.2.1](https://github.com/mapka-dev/fonts/compare/v0.2.0...v0.2.1) (2025-04-28)

**Note:** Version bump only for package @mapka/fonts-root

## 0.2.0 (2025-04-28)

### Features

* added basic raw inspect ([e6722be](https://github.com/mapka-dev/fonts/commit/e6722be0939704542719793b5a8c737f315a96b7)) - by @chyzwar
* added html inspect ([050d3ad](https://github.com/mapka-dev/fonts/commit/050d3adac11cd937b3aafc7b44314de25f236ae1)) - by @chyzwar
* added lerna publish ([04a1609](https://github.com/mapka-dev/fonts/commit/04a1609eb66fcb464a296df618d37b149e593dbb)) - by @chyzwar
* added more fonts ([342c64f](https://github.com/mapka-dev/fonts/commit/342c64f1ae2bafd66f1f9b3e02efa7b9a9a5da43)) - by @chyzwar
* fork and modernize glyph-pbf-composite ([d794d59](https://github.com/mapka-dev/fonts/commit/d794d59429ce68f80f8eefcc7476be1ca1cefabf)) - by @chyzwar
* improve font generation and focus on google fonts as source ([56d732e](https://github.com/mapka-dev/fonts/commit/56d732eec97989e7a43bf93c89b2d803bad1b537)) - by @chyzwar
* initial font generation for common fonts ([e5ea158](https://github.com/mapka-dev/fonts/commit/e5ea15804caa40a3d3c91d99db3d97ae01c8aca8)) - by @chyzwar
* initial function to convert openfont to sdf glyphs ([00f3ec7](https://github.com/mapka-dev/fonts/commit/00f3ec773a5a6622e93e529f1bb46ca977e02f83)) - by @chyzwar
* number oof fixes for sdf, bootstrap inspect repo ([9017540](https://github.com/mapka-dev/fonts/commit/9017540fe849fd2a796597dff47497690adfcf04)) - by @chyzwar
* release pipeline for fonts ([e395646](https://github.com/mapka-dev/fonts/commit/e395646cf0bf1b3b715c50bc64d9a666e4034149)) - by @chyzwar
* rename packages, implement font generator ([02ad640](https://github.com/mapka-dev/fonts/commit/02ad6400032178669491fd304d67937c3cbc6004)) - by @chyzwar
