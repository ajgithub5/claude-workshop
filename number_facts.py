import sys
import math

def is_prime(n):
    if n < 2:
        return False
    if n == 2:
        return True
    if n % 2 == 0:
        return False
    for i in range(3, int(math.sqrt(n)) + 1, 2):
        if n % i == 0:
            return False
    return True

def is_perfect_square(n):
    if n < 0:
        return False
    sqrt = int(math.sqrt(n))
    return sqrt * sqrt == n

def is_fibonacci(n):
    if n < 0:
        return False
    def is_perfect_square_check(x):
        sqrt = int(math.sqrt(x))
        return sqrt * sqrt == x
    return is_perfect_square_check(5 * n * n + 4) or is_perfect_square_check(5 * n * n - 4)

def main():
    if len(sys.argv) != 2:
        print("Error: Please provide exactly one number as an argument.")
        print("Usage: python number_facts.py <number>")
        sys.exit(1)

    try:
        num = int(sys.argv[1])
    except ValueError:
        print(f"Error: '{sys.argv[1]}' is not a valid integer.")
        sys.exit(1)

    print(f"\nNumber Facts for {num}")
    print("=" * 40)
    print(f"Prime:          {is_prime(num)}")
    print(f"Perfect Square: {is_perfect_square(num)}")
    print(f"Fibonacci:      {is_fibonacci(num)}")
    print("=" * 40 + "\n")

if __name__ == "__main__":
    main()
