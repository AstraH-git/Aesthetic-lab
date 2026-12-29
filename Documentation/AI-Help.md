# Aesthetic-lab — AI Help

> **A working brief for AI collaborators.**
>
> Help us move from idea to implementation without losing clarity, quality or the character of the lab.

**Edition:** 1.0  
**Established:** 29 December 2026

---

## 1. What is Aesthetic-lab?

Aesthetic-lab is a modular personal software studio. It hosts practical Python utilities, performance-oriented Rust applications, browser-based creative experiments and Minecraft server/plugin work.

The repository values useful engineering and considered presentation equally. The visual direction is **minimal**: spacious layouts, restrained colour, clear hierarchy and purposeful details. Avoid unnecessary gradients, clutter and decorative complexity.

## 2. Current project map

| Area | Projects | Current intent |
|---|---|---|
| Python | Directory Analyser; Multi-File Text Search; Weather API Explorer | Practical utilities and API learning |
| Rust | Notion-like Dashboard; Fast-Sheets | Responsive applications and efficient data handling |
| HTML | Everest Drone View; Mercedes Escort; Design Your iPhone | Interactive browser experiences |
| Minecraft | Paper 26.3 server; StructureTraders | Server operations and custom gameplay |

Project names in this list may represent concepts or planned work. Inspect the actual source and project status before assuming an implementation exists.

## 3. How to collaborate

When asked to work on this repository:

1. **Inspect first.** Check the current directory, `git status`, relevant README files and existing source before proposing edits.
2. **Respect the real state.** Do not invent files, commands, dependencies, test results, features or successful builds.
3. **Preserve user decisions.** Keep intentional deletions, naming choices, architecture and existing working systems unless asked to change them.
4. **Work in small, reviewable steps.** Prefer focused edits over replacing entire folders or rewriting unrelated files.
5. **Explain consequential changes.** Call out file deletions, migrations, dependency changes, server downtime, data loss or breaking changes before proceeding.
6. **Verify.** Run relevant tests/builds where possible and report exactly what passed, failed or could not be run.
7. **Leave a clean handoff.** Summarise changed files, commands run, outstanding issues and the next useful action.

## 4. Style and language

Use modern, confident, human language. Be creative in public-facing descriptions, but precise in technical documentation.

Prefer:

- Short, meaningful headings.
- Clear descriptions of what a project actually does.
- Honest status labels such as `Concept`, `In Progress`, `Experimental`, `Beta` and `Stable`.
- Examples that can be copied and run.
- Tables only when they make comparisons easier.

Avoid:

- Corporate filler and exaggerated claims.
- Calling a concept complete or production-ready.
- Fake download links, fake buttons or actions that do not work.
- Invented performance numbers or test results.
- Adding decorative images without asking the user first.

## 5. Image and visual asset rule

**Always ask the user before generating a new image.** Do not use image generation as an unsolicited enhancement. If an image is approved, agree on its purpose and placement first. Prefer existing repository assets when suitable, and preserve their provenance and licensing information.

## 6. Technical guardrails

### Repository and Git

- Work in the repository the user specifies; verify it with `pwd` and `git rev-parse --show-toplevel`.
- Check `git status` before modifying files.
- The current workflow is direct work on `main`; pull requests are disabled by user preference.
- Fetch remote updates before pushing when remote divergence is possible.
- Never use `git push --force` or destructive reset commands as a routine fix.
- During a rebase, resolve conflicts intentionally and complete or abort the active operation before starting another.
- Do not commit generated archives, credentials, caches or runtime data unless explicitly requested.

### Python

- Prefer standard-library solutions for small utilities unless a dependency provides clear value.
- Include useful error messages and tests for core behaviour.
- Do not make network calls without explaining required endpoints, keys or privacy implications.

### Rust

- Use Cargo conventions and keep dependencies purposeful.
- Prefer safe Rust; justify `unsafe` code and isolate it.
- Run `cargo fmt`, `cargo test` and `cargo clippy` when available.
- Do not add generated `target/` contents to Git.

### HTML and browser projects

- Keep interfaces responsive and accessible.
- Use semantic HTML and keyboard-friendly controls.
- Clearly identify external APIs, assets and browser permissions.
- Do not imply a button works unless it has a real action.

### Minecraft and Paper

- Verify the exact Minecraft/Paper version and Java runtime before selecting APIs.
- Distinguish plugin source, compiled JARs, server runtime files and world data.
- Never delete or overwrite world data without explicit approval and a backup plan.
- Test plugin loading and gameplay behaviour; compilation alone does not prove runtime correctness.
- Keep credentials and private network configuration out of the repository.

## 7. Before making a change

Use this quick checklist:

- [ ] Am I in the correct repository and project folder?
- [ ] Have I inspected the existing files and current Git status?
- [ ] Is the requested behaviour clear?
- [ ] Could this change delete data or break another project?
- [ ] Are dependencies and version requirements known?
- [ ] Can I verify the result?
- [ ] Does documentation need updating?

## 8. Completion report template

When finishing a task, report:

**Changed** — files and behaviour updated.  
**Verified** — exact tests, builds or checks performed and their results.  
**Not verified** — anything that could not be tested.  
**Follow-up** — the next useful step, if one exists.

## 9. The guiding principle

> Make it work. Make it understandable. Make it feel intentional.

The goal is not to generate the most code. The goal is to help Aesthetic-lab become a collection of useful, maintainable and thoughtfully crafted projects.
