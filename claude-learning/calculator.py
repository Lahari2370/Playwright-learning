def get_number(prompt):
    while True:
        try:
            return float(input(prompt))
        except ValueError:
            print("Invalid input. Please enter a numeric value.")


a = get_number("enter the first number")
b = get_number("enter the second number")

print("Addition", a+b)
print("subtraction", a-b)
print("multiplication",a*b)


if b!=0:
   print("division",a/b)
else:
   print("division,cannot divided by 0")
