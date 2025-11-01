"""Round 2 Question Solutions"""

print("\n" + "="*80)
print("ROUND 2 - CODING CHALLENGE SOLUTIONS")
print("="*80 + "\n")

print("Question 1: Reverse a Linked List (30 points)")
print("-" * 80)
print("Problem: Reverse a singly linked list")
print("\nInput: 5\\n1 2 3 4 5")
print("Output: 5 4 3 2 1")
print("\n✅ Solution (Python):\n")
print("""
n = int(input())
values = list(map(int, input().split()))
reversed_values = list(reversed(values))
print(' '.join(map(str, reversed_values)))
""")

print("\n" + "="*80 + "\n")

print("Question 2: Longest Palindromic Substring (40 points)")
print("-" * 80)
print("Problem: Find the longest palindromic substring")
print("\nInput: babad")
print("Output: bab (or aba)")
print("\n✅ Solution (Python):\n")
print("""
def longest_palindrome(s):
    if len(s) < 2:
        return s
    
    def expand_around_center(left, right):
        while left >= 0 and right < len(s) and s[left] == s[right]:
            left -= 1
            right += 1
        return s[left + 1:right]
    
    result = ""
    for i in range(len(s)):
        # Odd length palindrome
        palindrome = expand_around_center(i, i)
        if len(palindrome) > len(result):
            result = palindrome
        
        # Even length palindrome
        palindrome = expand_around_center(i, i + 1)
        if len(palindrome) > len(result):
            result = palindrome
    
    return result

s = input().strip()
print(longest_palindrome(s))
""")

print("\n" + "="*80 + "\n")

print("Question 3: Binary Tree Level Order Traversal (30 points)")
print("-" * 80)
print("Problem: Level order traversal of binary tree")
print("\nInput: 7\\n3 9 20 -1 -1 15 7")
print("Output: 3\\n9 20\\n15 7")
print("\n✅ Solution (Python):\n")
print("""
from collections import deque

def level_order_traversal(values):
    if not values or values[0] == -1:
        return []
    
    n = len(values)
    result = []
    current_level = [0]  # Start with root index
    
    while current_level:
        level_values = []
        next_level = []
        
        for idx in current_level:
            if idx < n and values[idx] != -1:
                level_values.append(values[idx])
                
                # Add children indices
                left_child = 2 * idx + 1
                right_child = 2 * idx + 2
                
                if left_child < n:
                    next_level.append(left_child)
                if right_child < n:
                    next_level.append(right_child)
        
        if level_values:
            result.append(level_values)
        current_level = next_level
    
    return result

n = int(input())
values = list(map(int, input().split()))

levels = level_order_traversal(values)
for level in levels:
    print(' '.join(map(str, level)))
""")

print("\n" + "="*80)
print("Total Points: 100")
print("Passing Score: 50 (50%)")
print("="*80 + "\n")
