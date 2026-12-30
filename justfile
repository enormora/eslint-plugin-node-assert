export PATH := "./node_modules/.bin:" + env_var("PATH")

default:
	@just --list

compile:
	tsc --build

eslint: compile
	eslint . --cache --cache-location "./target/eslintcache" --cache-strategy content --max-warnings 0
	eslint-doc-generator --check

lint-filename:
	ls-lint -config tool-configurations/ls-lint.yml

lint-dependencies:
	depcruise source tool-configurations eslint.config.js packtory.config.js --config tool-configurations/dependency-cruiser.config.js

lint-unused-code:
	knip --config tool-configurations/knip.json

lint: eslint lint-filename lint-dependencies lint-unused-code

test-unit:
	mocha

update-eslint-docs: compile
	eslint-doc-generator

test: test-unit packtory-dry-run

packtory-dry-run: update-eslint-docs
	packtory publish

release-plan: update-eslint-docs
	packtory release

release-diff: update-eslint-docs
	packtory release-diff

changelog: update-eslint-docs
	packtory changelog

prepare-release: update-eslint-docs
	packtory release-pull-request maintain --no-dry-run

validate-release-pr:
	packtory release-pull-request validate

authorize-release-publish *OPTIONS:
	packtory release-pull-request authorize-publish {{OPTIONS}}

publish-release: update-eslint-docs
	packtory release --publish --tag --push --github-release --no-dry-run
