# Aesthetic-lab — Documentation

> **One lab. Many disciplines. A consistent way to build.**

This document is the entry point to the Aesthetic-lab knowledge base. It explains how the repository is organised, how work should move through it and where to find project-specific guidance.

**Documentation version:** 1.0  
**Established:** 29 December 2026

---

## 1. Repository at a glance

```text
Aesthetic-lab/
├── .github/                 # GitHub issue templates and automation
├── Assets/                  # Shared visual and media assets
│   ├── Banners/
│   ├── Icons/
│   └── Screenshots/
├── Documentation/           # Architecture notes, guides and decisions
│   ├── Architecture/
│   ├── Decisions/
│   └── Guides/
├── HTML/                    # Browser-based experiments
├── Paper-29.12/              # Minecraft server and plugin workspace
├── Python/                   # Python utilities and API experiments
├── Rust/                     # Rust applications and performance tools
├── README.md                 # Public-facing project landing page
├── Roadmap.md                # Direction, milestones and project pipeline
├── Documentation.md          # This guide
└── AI Help.md                # Collaboration context and AI working rules
```

The tree above is the intended top-level layout. Individual project folders may gain their own `src/`, `tests/`, `docs/`, configuration and build directories as implementation begins.

## 2. Where things belong

| Location | Put this here | Keep out |
|---|---|---|
| `Python/` | Python source, tests and project-specific setup | Shared images unrelated to a project |
| `Rust/` | Cargo projects, source and tests | Compiled `target/` output |
| `HTML/` | Browser experiences, assets and web source | Generated bundles unless intentionally published |
| `Paper-29.12/` | Paper server workspace and StructureTraders source | Secrets, credentials and disposable logs |
| `Assets/` | Shared banners, icons and screenshots | Unlicensed or unexplained third-party media |
| `Documentation/` | Architecture notes, guides and decision records | Duplicate project-specific usage instructions |
| `.github/` | Issue templates and repository workflows | Local development secrets |

## 3. Project conventions

Each project should grow into a self-contained unit with a concise `README.md` covering:

1. What it does and who it helps.
2. Current status: concept, active, experimental, beta or stable.
3. Features and known limitations.
4. Requirements and installation instructions.
5. How to run, test and build it.
6. Configuration and data locations.
7. Screenshots or demonstrations, when useful.
8. License and third-party acknowledgements.

Prefer clear folder names in `Pascal-Kebab-Case` as already established by the repository. Use conventional language-specific naming inside source code (for example, Python modules in `snake_case`).

## 4. Development workflow

### Start with context

Read the project README and inspect its existing files before changing code. Confirm the runtime, language version, dependencies and current project status.

### Make focused changes

Keep changes scoped to one project or a clearly related set of files. Avoid broad formatting or restructuring unrelated to the task.

### Verify before publishing

Run the project's tests, formatter, linter or build command when available. If a check cannot be run, say so in the commit or release notes. Never describe untested code as verified.

### Commit with intent

Use concise commit messages that describe the change:

```text
Add recursive search filters
Fix weather API timeout handling
Document Paper server setup
```

### Push directly to main

The repository currently uses a direct-to-`main` workflow. Before pushing, fetch remote changes and integrate them safely. If a rebase conflict occurs, resolve it deliberately; do not force-push as a shortcut.

```bash
git status
git fetch origin
git pull --rebase origin main
# Resolve any conflicts, then:
git push origin main
```

If a rebase is already in progress, finish or deliberately abort that operation before starting another pull/rebase.

## 5. Quality and safety standards

- Never commit API keys, tokens, passwords, private server addresses or personal credentials.
- Keep generated files, caches, build outputs, logs and world data out of Git unless a project explicitly needs them versioned.
- Prefer documented dependencies and reproducible build steps.
- Validate external input and handle network failures gracefully.
- Avoid destructive file operations by default; provide previews or confirmations when appropriate.
- Credit external libraries, assets and references.
- Keep accessibility, keyboard usability and responsive layouts in mind for web projects.
- Keep server-side gameplay changes testable and document their compatibility assumptions.

## 6. Releases and packages

Use GitHub Releases for notable repository milestones and downloadable project builds. Each release should include:

- A clear title and semantic version tag.
- A short summary of the milestone.
- Added, changed and fixed sections.
- Build/test status and known issues.
- Attached artifacts only when they are useful to users.

Use GitHub Packages when a project benefits from a versioned package registry (for example, a Maven artifact or container image). Do not publish empty or placeholder packages just to populate the Packages tab. For standalone downloads, a GitHub Release asset is often simpler.

## 7. Language statistics

The desired long-term repository language mix includes **25% Rust**. GitHub's language bar is calculated from detected source code, not roadmap text, folder names or README content. The percentage should grow through real Rust applications and meaningful source code—not generated filler or artificial files.

The language distribution is an aspiration, not a current measured statistic or a quota for individual projects.

## 8. Documentation map

| File or folder | Purpose |
|---|---|
| `README.md` | Public landing page and project discovery |
| `Roadmap.md` | Strategic direction and milestones |
| `Documentation.md` | Repository-wide working guide |
| `AI Help.md` | AI collaborator context and guardrails |
| `Documentation/Architecture/` | Structure and design notes |
| `Documentation/Guides/` | Step-by-step operational guides |
| `Documentation/Decisions/` | Important decisions and their rationale |

## 9. Keeping documentation current

Update documentation when a change affects setup, architecture, commands, compatibility, security or user-facing behaviour. Prefer correcting the source document over creating several competing copies. Date significant decisions and record why they were made.

---

*Good documentation is part of the product. It makes the next experiment easier to understand, maintain and improve.*
