# Claude Learning Project

This project is for learning Python programming, QA test design,
pytest automation, and how to work with Claude Code — not just
for getting finished code.

## Files
- hello.py --> basic python practice
- calculator.py --> calculator practice (core logic)
- test_basics.py --> basic pytest examples
- test_calculator.py --> automated tests for calculator.py

## Technology
- Python 3
- pytest

## Python coding rules
1) Keep functions small — one function, one job
2) Use simple, descriptive variable names
3) Follow PEP-8 style (spacing, indentation, naming)
4) Do not modify existing code unless the user explicitly requests or approves the change.

## QA / pytest rules
5) Every set of tests should cover positive, negative,
   boundary, and invalid cases
6) One test function should check one behavior only
7) Test function names must start with test_ and describe
   what they check (e.g. test_division_by_zero)
8) If a test fails, report it as a defect first —
   don't silently "fix" the production code to pass the test

## Claude Code collaboration rules
9) Always explain the proposed approach before writing or
   editing any file
10) Ask for approval before creating files unless the user explicitly requested the file to be created.
11) After any change, summarize exactly what was added,
    changed, or removed

## Learning goal
Prioritize understanding *why* something works over just
getting a working result. Explanations should be beginner
friendly and avoid unexplained jargon.
