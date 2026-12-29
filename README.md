<div align="center">

# ✦ Aesthetic Lab

### A tiny, zero-dependency workspace for testing, building, and running code.

<br>

![Python](https://img.shields.io/badge/Python-3.10%2B-7c83fd?style=for-the-badge&logo=python&logoColor=white)
![Dependencies](https://img.shields.io/badge/Dependencies-None-48c78e?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-f4a261?style=for-the-badge)

<br>

**Write simply. Check thoroughly. Run anywhere.**

</div>

---

## What is this?

A clean little starter project with a complete development loop: run the app,
execute unit tests, and compile the code using familiar `make` commands. It
uses only the Python standard library, so there is nothing extra to install.

## Quick start

```bash
git clone https://github.com/AstraH-git/aesthetic-testing-build-execution.git
cd aesthetic-testing-build-execution
```

| Goal | Command |
| --- | --- |
| Run the app | `make run` |
| Run the tests | `make test` |
| Build / compile | `make build` |

You can also run each step directly:

```bash
python app.py
python -m unittest discover -s tests -v
python -m compileall -q app.py tests
```

## Project map

```text
.
├── app.py          # Small command-line app
├── tests/
│   └── test_app.py # Focused unit tests
└── Makefile        # run · test · build
```

## Make it yours

Change the example in `app.py`, add tests under `tests/`, then use `make test`
and `make build` to keep your changes in shape. The Makefile is intentionally
small and easy to adapt to another language or toolchain.

---

<div align="center">

Made for experiments, prototypes, and learning — keep it simple and ship it.

</div>
