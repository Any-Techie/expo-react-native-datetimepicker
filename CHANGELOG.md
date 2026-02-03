# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

- (No unreleased changes.)

---

## [1.0.1] - 2025-02-03

### Changed

- **README:** Removed "Publishing to npm" section (verify/login/publish/tag steps) per maintainer preference.
- **GitHub:** All repository URLs now point to [Any-Techie/expo-react-native-datetimepicker](https://github.com/Any-Techie/expo-react-native-datetimepicker).

---

## [1.0.0] - 2025-02-02

### Added

- **Initial release** of `@expo-react-native/datetimepicker`.
- TypeScript implementation (full source in TypeScript; reference: `@react-native-community/datetimepicker`).
- **DateTimePicker** component: inline on iOS, dialog on Android when mounted.
- **DateTimePickerAndroid** API: `open(props)` and `dismiss(mode, design)` for imperative Android dialogs.
- **Theme support**
  - `themeVariant`: `'light' | 'dark' | 'system'` (iOS); `'system'` or omit = follow device appearance.
  - `useDateTimePickerTheme()` hook for explicit app-theme sync.
  - `resolveThemeVariant()` helper for native mapping.
- **Platforms**: iOS, Android, Windows (native code from reference library).
- **Exports**: All types (`DateTimePickerEvent`, `AndroidNativeProps`, `IOSNativeProps`, `ThemeVariant`, etc.), event creators, and theme utilities.
- **Documentation**
  - README with installation (npm, yarn, pnpm, bun), quick start, 11+ examples, API reference, theme guide, platform table.
  - `docs/EXAMPLES.md` for copy-paste examples.
  - CONTRIBUTING.md with dev commands and babel/metro note.
- **Tooling**
  - `.prettierrc` and `.prettierignore`; scripts: `format`, `format:check`.
  - `npm run typecheck` (TypeScript).
  - Support for install via npm, yarn, pnpm, and bun.
- **License**: MIT (LICENSE file); copyright 2025 expo-react-native (Any Techie).
- **Funding**: Buy Me a Coffee link (buymeacoffee.com/anytechie) in README, CONTRIBUTING, docs, and `package.json` funding field.

### Notes

- API is compatible with `@react-native-community/datetimepicker`; types are exported for TypeScript consumers.
- Library ships TypeScript source; consuming app’s Metro compiles it. No babel/metro config required in the library repo unless adding a local example app.

---

## How to update this changelog

- **Unreleased**: Add new changes here as you work.
- **New version**: Under `[Unreleased]`, add a new `## [x.y.z] - YYYY-MM-DD` section; move relevant items from Unreleased into it under `Added`, `Changed`, `Fixed`, `Removed`, `Security` as appropriate; then clear or leave Unreleased for next work.

[Unreleased]: https://github.com/Any-Techie/expo-react-native-datetimepicker/compare/v1.0.1...HEAD
[1.0.1]: https://github.com/Any-Techie/expo-react-native-datetimepicker/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/Any-Techie/expo-react-native-datetimepicker/releases/tag/v1.0.0
