import subprocess
import sys
from pathlib import Path

CALCULATOR_PATH = Path(__file__).parent / "calculator.py"


def run_calculator(user_input):
    result = subprocess.run(
        [sys.executable, str(CALCULATOR_PATH)],
        input=user_input,
        capture_output=True,
        text=True,
    )
    return result.stdout


def test_positive_numbers():
    output = run_calculator("10\n5\n")
    assert "Addition 15.0" in output
    assert "subtraction 5.0" in output
    assert "multiplication 50.0" in output
    assert "division 2.0" in output


def test_negative_numbers():
    output = run_calculator("-10\n-5\n")
    assert "Addition -15.0" in output
    assert "subtraction -5.0" in output
    assert "multiplication 50.0" in output
    assert "division 2.0" in output


def test_division_by_zero():
    output = run_calculator("5\n0\n")
    assert "division,cannot divided by 0" in output


def test_zero_and_zero():
    output = run_calculator("0\n0\n")
    assert "Addition 0.0" in output
    assert "multiplication 0.0" in output
    assert "division,cannot divided by 0" in output


def test_invalid_input_then_valid():
    output = run_calculator("abc\n5\n3\n")
    assert "Invalid input. Please enter a numeric value." in output
    assert "Addition 8.0" in output
