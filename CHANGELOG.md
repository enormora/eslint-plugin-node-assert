## @enormora/eslint-plugin-node-assert 0.0.9 (January 2, 2027)

### Dependency Upgrades

* Update ESLint presets and remove rule and fixture suppressions ([#817](https://github.com/enormora/eslint-plugin-node-assert/pull/817))
* Update @typescript-eslint/utils to 8.79.0

### Code Refactoring

* Simplify assert import checks, member autofixes, and assertion grouping ([#823](https://github.com/enormora/eslint-plugin-node-assert/pull/823))
* Remove suppressions from plugin registration and no-useless-assertion ([#822](https://github.com/enormora/eslint-plugin-node-assert/pull/822))

### Build-Related

* Move tests next to their sources and extend static analysis ([#824](https://github.com/enormora/eslint-plugin-node-assert/pull/824))

## @enormora/eslint-plugin-node-assert 0.0.8 (November 17, 2026)

### Bug Fixes

* Preserve comparison assertion semantics during autofix ([#804](https://github.com/enormora/eslint-plugin-node-assert/pull/804))

### Dependency Upgrades

* Update @typescript-eslint/utils to 8.73.0

### Build-Related

* Update `@enormora/tsconfig-node` to `0.0.3` ([#802](https://github.com/enormora/eslint-plugin-node-assert/pull/802))
* Adopt `@enormora/tsconfig-node` ([#801](https://github.com/enormora/eslint-plugin-node-assert/pull/801))

## @enormora/eslint-plugin-node-assert 0.0.7 (November 12, 2026)

### Dependency Upgrades

* Update @typescript-eslint/utils to 8.72.2

## @enormora/eslint-plugin-node-assert 0.0.6 (October 30, 2026)

### Breaking Changes

* Support only Node.js 26 ([#785](https://github.com/enormora/eslint-plugin-node-assert/pull/785))

### Dependency Upgrades

* ⬆️ Update Linting-related dependencies ([#777](https://github.com/enormora/eslint-plugin-node-assert/pull/777))

## @enormora/eslint-plugin-node-assert 0.0.5 (October 29, 2026)

### Dependency Upgrades

* Update @typescript-eslint/utils to 8.72.1

## @enormora/eslint-plugin-node-assert 0.0.4 (October 18, 2026)

### Enhancements

* Add Node.js 24 support ([#763](https://github.com/enormora/eslint-plugin-node-assert/pull/763))

### Dependency Upgrades

* ⬆️ Update Linting-related dependencies ([#755](https://github.com/enormora/eslint-plugin-node-assert/pull/755))
* Update @typescript-eslint/utils to 8.71.2

### Build-Related

* Maintain release PRs automatically after main CI ([#768](https://github.com/enormora/eslint-plugin-node-assert/pull/768))

## @enormora/eslint-plugin-node-assert 0.0.3 (September 25, 2026)

### Dependency Upgrades

* Update @typescript-eslint/utils to 8.70.1

## @enormora/eslint-plugin-node-assert 0.0.2 (September 23, 2026)

### Documentation

* Fix package and rule documentation URLs ([#634](https://github.com/enormora/eslint-plugin-node-assert/pull/634))
* Fix npm badge package scope ([#633](https://github.com/enormora/eslint-plugin-node-assert/pull/633))

### Dependency Upgrades

* Update Linting-related dependencies ([#650](https://github.com/enormora/eslint-plugin-node-assert/pull/650))
* Update @typescript-eslint/utils to 8.70.0

### Build-Related

* Migrate release automation to Packtory release pull requests ([#734](https://github.com/enormora/eslint-plugin-node-assert/pull/734))
* Enable `@enormora/eslint-config-eslint-plugin` and drop obsolete lint tooling ([#652](https://github.com/enormora/eslint-plugin-node-assert/pull/652))
* Use `@enormora/eslint-config-mocha-node-assert` ([#639](https://github.com/enormora/eslint-plugin-node-assert/pull/639))

## @enormora/eslint-plugin-node-assert 0.0.1 (July 5, 2026)

### Features

- Add no-await-argument-in-rejects rule ([#574](https://github.com/enormora/eslint-plugin-node-assert/pull/574))
- Add require-error-matcher rule ([#571](https://github.com/enormora/eslint-plugin-node-assert/pull/571))
- Add rule for async functions in sync assert calls ([#570](https://github.com/enormora/eslint-plugin-node-assert/pull/570))
- Add require-valid-error-validator-return rule ([#569](https://github.com/enormora/eslint-plugin-node-assert/pull/569))
- Add prefer-comparison-assertion rule ([#568](https://github.com/enormora/eslint-plugin-node-assert/pull/568))
- Add no-useless-assertion rule ([#567](https://github.com/enormora/eslint-plugin-node-assert/pull/567))
- Add configurable restricted assertion rule ([#565](https://github.com/enormora/eslint-plugin-node-assert/pull/565))
- Add require-custom-message rule ([#564](https://github.com/enormora/eslint-plugin-node-assert/pull/564))
- Add prefer-deep-equality rule ([#561](https://github.com/enormora/eslint-plugin-node-assert/pull/561))
- Add prefer-partial-deep-strict-equal rule ([#558](https://github.com/enormora/eslint-plugin-node-assert/pull/558))
- Add prefer-match rule ([#556](https://github.com/enormora/eslint-plugin-node-assert/pull/556))
- Add no-expected-value-as-message rule ([#555](https://github.com/enormora/eslint-plugin-node-assert/pull/555))
- Split import-strict into consistent-import and require-strict rules ([#552](https://github.com/enormora/eslint-plugin-node-assert/pull/552))
- Add node-assert/no-constant-actual rule ([#551](https://github.com/enormora/eslint-plugin-node-assert/pull/551))

### Enhancements

- Tighten require-strict tracking and share binding logic ([#554](https://github.com/enormora/eslint-plugin-node-assert/pull/554))

### Documentation

- Fix README CI badge URL ([#588](https://github.com/enormora/eslint-plugin-node-assert/pull/588))

### Dependency Upgrades

- Update @enormora/eslint-config ([#579](https://github.com/enormora/eslint-plugin-node-assert/pull/579))

### Build-Related

- Add CI release pipeline ([#629](https://github.com/enormora/eslint-plugin-node-assert/pull/629))
- Run Mocha tests directly with Node type stripping ([#628](https://github.com/enormora/eslint-plugin-node-assert/pull/628))
