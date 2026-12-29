# Aesthetic-lab CI

This folder contains the initial GitHub Actions continuous-integration workflow.

## Workflow

`.github/workflows/ci.yml` runs on pushes to `main` and can also be started manually from the Actions tab.

It checks repository structure and documentation, then conditionally runs language-specific checks when source projects exist:

- Python: bytecode/syntax compilation and pytest when tests are present.
- Rust: `cargo fmt --check` and `cargo test` for each Cargo manifest under `Rust/`.
- HTML: verifies that discovered HTML files are non-empty.
- StructureTraders: runs a Gradle build with Java 25 when a Gradle project exists.

Language jobs are skipped when their source files or manifests do not exist yet. The workflow does not fabricate passing tests for placeholder projects.

## Install

Copy `.github/workflows/ci.yml` into the repository's `.github/workflows/` directory, commit, and push to `main`. Then open the repository's **Actions** tab to inspect the first run.

## Notes

- The workflow uses read-only repository permissions.
- It does not publish packages or releases.
- It does not run on pull requests; the initial setup is push-to-main plus manual dispatch.
- When real projects are added, add their dependencies and test commands to their own project documentation and refine the relevant job as needed.
