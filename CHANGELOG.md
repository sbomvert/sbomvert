# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Repo enhancements (#37)
- Add authentication to SBOMVert (#57)

### CI

- Check PR title for correctness

### Changed

- Split shared code into @sbomvert/core, @sbomvert/scan and @sbomvert/storage (#108)
- Consolidate design tokens in globals.css and enforce them with ESLint (#118)

### Fixed

- Do not keep storing sboms after they are generated and saved to disk (#107)
- Not parsing debian when loading CVEs (#113)
- Validate the producer of cve jobs (#133)
- API keys always expire and no longer act as a session (#134)
- Match OS packages whose distro is named by its family (#136)
- Move sbom upload under login when enabled (#138)

### Chore

- Bump the github-actions group across 1 directory with 4 updates (#103)
- Bump chrislusf/seaweedfs from 4.48 to 4.53 (#102)
- Bump chrislusf/seaweedfs in /charts/sbomvert (#101)
- Bump node from 22-alpine to 26-alpine (#41)
- Bump @types/node from 20.19.43 to 26.6.6 (#99)
- Bump eslint from 9.39.5 to 10.14.0 (#97)
- Bump eslint-config-prettier from 9.1.2 to 10.1.8 (#49)
- Bump aws-sdk-client-mock from 2.2.0 to 4.1.0 (#46)
- Bump framer-motion from 12.43.0 to 14.9.0 (#45)
- Bump actions/download-artifact from 4.3.0 to 8.0.2 (#53)
- Bump actions/cache from 4.3.0 to 6.1.0 (#55)
- Bump actions/upload-artifact from 4.6.2 to 7.0.2 (#54)
- Bump msw from 2.15.0 to 3.0.7 (#126)
- Bump chrislusf/seaweedfs in /charts/sbomvert (#119)
- Bump the npm-development group across 1 directory with 6 updates (#124)
- Bump chrislusf/seaweedfs from 4.53 to 4.54 (#120)

### Hotfix

- Broken link
## [0.0.8-pre] - 2026-09-07

### Documentation

- Scaffold VitePress site [WP-3] (#26)
## [0.0.7] - 2026-09-05

### Added

- Add frontend-only sbom analysis (#17)

### Fixed

- Handle test failure due to dynamic button rendering. (#22)
## [0.0.1] - 2026-04-02

### Fixed

- Lint dockerfile
- Download url
- Store color scheme in localStorage
- Use nextjs conventions (#4)
