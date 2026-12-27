# Change Log
## Mapka font stack

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

## [0.6.2](https://github.com/mapka-dev/fonts/compare/v0.6.1...v0.6.2) (2026-12-27)

**Note:** Version bump only for package @mapka/font-sdf

## [0.6.1](https://github.com/mapka-dev/fonts/compare/v0.6.0...v0.6.1) (2026-12-08)

**Note:** Version bump only for package @mapka/font-sdf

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

## [0.5.0](https://github.com/mapka-dev/fonts/compare/v0.4.0...v0.5.0) (2025-11-06)

**Note:** Version bump only for package @mapka/font-sdf

## [0.4.0](https://github.com/mapka-dev/fonts/compare/v0.3.0...v0.4.0) (2025-10-27)

**Note:** Version bump only for package @mapka/font-sdf

## [0.3.0](https://github.com/mapka-dev/fonts/compare/v0.2.3...v0.3.0) (2025-04-30)

### Bug Fixes

* **font-sdf:** fix glyph serialisation for 0 ([cb64d52](https://github.com/mapka-dev/fonts/commit/cb64d52106e141478f697f047cccfaaef3210872)) - by @chyzwar

## [0.2.3](https://github.com/mapka-dev/fonts/compare/v0.2.2...v0.2.3) (2025-04-29)

**Note:** Version bump only for package @mapka/font-sdf

## [0.2.2](https://github.com/mapka-dev/fonts/compare/v0.2.1...v0.2.2) (2025-04-29)

### Bug Fixes

* **font-sdf:** fix range ([2d67e9a](https://github.com/mapka-dev/fonts/commit/2d67e9adee9979a560d42fb24cdc61c96b89c0cf)) - by @chyzwar

## 0.2.0 (2025-04-28)

### Features

* added basic raw inspect ([e6722be](https://github.com/mapka-dev/fonts/commit/e6722be0939704542719793b5a8c737f315a96b7)) - by @chyzwar
* added more fonts ([342c64f](https://github.com/mapka-dev/fonts/commit/342c64f1ae2bafd66f1f9b3e02efa7b9a9a5da43)) - by @chyzwar
* number oof fixes for sdf, bootstrap inspect repo ([9017540](https://github.com/mapka-dev/fonts/commit/9017540fe849fd2a796597dff47497690adfcf04)) - by @chyzwar
* rename packages, implement font generator ([02ad640](https://github.com/mapka-dev/fonts/commit/02ad6400032178669491fd304d67937c3cbc6004)) - by @chyzwar
