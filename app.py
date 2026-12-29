"""A tiny example app to exercise the run, test, and build workflow."""


def greeting(name: str = "world") -> str:
    """Return a friendly greeting."""
    return f"Hello, {name}!"


def main() -> None:
    print(greeting())


if __name__ == "__main__":
    main()
