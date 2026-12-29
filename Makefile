.PHONY: run test build

run:
	python app.py

test:
	python -m unittest discover -s tests -v

build:
	python -m compileall -q app.py tests
