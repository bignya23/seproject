"""
Script to add comprehensive programming questions for Round 1
Includes DSA, algorithms, and coding problems
"""
from app import create_app
from app.database import db
from app.models import Question, TestCase

app = create_app()

def add_round1_questions():
    print("Adding comprehensive Round 1 questions...")
    
    with app.app_context():
        # Delete existing Round 1 questions (optional - comment out if you want to keep them)
        # existing = Question.query.filter_by(round_number=1).all()
        # for q in existing:
        #     db.session.delete(q)
        # db.session.commit()
        
        round1_questions = [
            # MCQ Questions - Data Structures & Algorithms
            {
                "type": "mcq",
                "title": "Time Complexity of Binary Search",
                "description": "What is the time complexity of binary search algorithm on a sorted array of n elements?",
                "difficulty": "easy",
                "points": 5,
                "option_a": "O(n)",
                "option_b": "O(log n)",
                "option_c": "O(n log n)",
                "option_d": "O(1)",
                "correct_option": "b"
            },
            {
                "type": "mcq",
                "title": "Stack Data Structure",
                "description": "Which data structure follows the Last In First Out (LIFO) principle?",
                "difficulty": "easy",
                "points": 5,
                "option_a": "Queue",
                "option_b": "Stack",
                "option_c": "Tree",
                "option_d": "Graph",
                "correct_option": "b"
            },
            {
                "type": "mcq",
                "title": "Space Complexity of Recursive Fibonacci",
                "description": "What is the space complexity of the recursive Fibonacci implementation?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "O(1)",
                "option_b": "O(log n)",
                "option_c": "O(n)",
                "option_d": "O(2^n)",
                "correct_option": "c"
            },
            {
                "type": "mcq",
                "title": "Best Sorting Algorithm for Nearly Sorted Array",
                "description": "Which sorting algorithm performs best on nearly sorted arrays?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "Quick Sort",
                "option_b": "Merge Sort",
                "option_c": "Insertion Sort",
                "option_d": "Heap Sort",
                "correct_option": "c"
            },
            {
                "type": "mcq",
                "title": "Hash Table Average Time Complexity",
                "description": "What is the average time complexity for search, insert, and delete operations in a hash table?",
                "difficulty": "easy",
                "points": 5,
                "option_a": "O(1)",
                "option_b": "O(log n)",
                "option_c": "O(n)",
                "option_d": "O(n log n)",
                "correct_option": "a"
            },
            {
                "type": "mcq",
                "title": "Binary Tree Traversal",
                "description": "In which tree traversal is the root visited between the left and right subtrees?",
                "difficulty": "easy",
                "points": 5,
                "option_a": "Pre-order",
                "option_b": "In-order",
                "option_c": "Post-order",
                "option_d": "Level-order",
                "correct_option": "b"
            },
            {
                "type": "mcq",
                "title": "Dynamic Programming Characteristic",
                "description": "Which of the following is a key characteristic of dynamic programming?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "Greedy choice property",
                "option_b": "Overlapping subproblems",
                "option_c": "Divide and conquer",
                "option_d": "Backtracking",
                "correct_option": "b"
            },
            {
                "type": "mcq",
                "title": "Graph Representation",
                "description": "Which graph representation is more space-efficient for sparse graphs?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "Adjacency Matrix",
                "option_b": "Adjacency List",
                "option_c": "Edge List",
                "option_d": "Incidence Matrix",
                "correct_option": "b"
            },
            {
                "type": "mcq",
                "title": "Worst Case of Quick Sort",
                "description": "What is the worst-case time complexity of Quick Sort?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "O(n log n)",
                "option_b": "O(n)",
                "option_c": "O(n²)",
                "option_d": "O(log n)",
                "correct_option": "c"
            },
            {
                "type": "mcq",
                "title": "Shortest Path Algorithm",
                "description": "Which algorithm is used to find the shortest path from a single source to all other vertices in a weighted graph with positive weights?",
                "difficulty": "hard",
                "points": 15,
                "option_a": "Bellman-Ford",
                "option_b": "Dijkstra's",
                "option_c": "Floyd-Warshall",
                "option_d": "Kruskal's",
                "correct_option": "b"
            },
            {
                "type": "mcq",
                "title": "Array vs Linked List",
                "description": "What is the time complexity of inserting an element at the beginning of a linked list vs an array?",
                "difficulty": "easy",
                "points": 5,
                "option_a": "Linked List: O(1), Array: O(n)",
                "option_b": "Linked List: O(n), Array: O(1)",
                "option_c": "Both O(1)",
                "option_d": "Both O(n)",
                "correct_option": "a"
            },
            {
                "type": "mcq",
                "title": "Heap Property",
                "description": "In a max heap, which property must be satisfied?",
                "difficulty": "medium",
                "points": 10,
                "option_a": "Parent is smaller than children",
                "option_b": "Parent is greater than or equal to children",
                "option_c": "Left child is always greater than right child",
                "option_d": "All leaves are at the same level",
                "correct_option": "b"
            },
            {
                "type": "mcq",
                "title": "Big-O Notation",
                "description": "Which Big-O complexity represents the fastest algorithm for large inputs?",
                "difficulty": "easy",
                "points": 5,
                "option_a": "O(n²)",
                "option_b": "O(n log n)",
                "option_c": "O(log n)",
                "option_d": "O(2^n)",
                "correct_option": "c"
            },
            {
                "type": "mcq",
                "title": "Recursion",
                "description": "What is the base case in a recursive function?",
                "difficulty": "easy",
                "points": 5,
                "option_a": "The first function call",
                "option_b": "The condition that stops the recursion",
                "option_c": "The most complex case",
                "option_d": "The return statement",
                "correct_option": "b"
            },
        ]
        
        # Add MCQ questions
        for q_data in round1_questions:
            question = Question(
                round_number=1,
                question_type=q_data["type"],
                title=q_data["title"],
                description=q_data["description"],
                difficulty=q_data["difficulty"],
                points=q_data["points"],
                option_a=q_data.get("option_a"),
                option_b=q_data.get("option_b"),
                option_c=q_data.get("option_c"),
                option_d=q_data.get("option_d"),
                correct_option=q_data.get("correct_option"),
                is_active=True
            )
            db.session.add(question)
        
        db.session.commit()
        print(f"✓ Added {len(round1_questions)} MCQ questions for Round 1")
        
        # Coding Questions
        coding_questions = [
            {
                "title": "Two Sum",
                "description": """Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

Input Format:
First line: n (array size) and target
Second line: n space-separated integers

Output Format:
Two space-separated indices (0-based)

Example:
Input: 4 9
       2 7 11 15
Output: 0 1

Explanation: nums[0] + nums[1] = 2 + 7 = 9""",
                "difficulty": "easy",
                "points": 20,
                "sample_input": "4 9\n2 7 11 15",
                "sample_output": "0 1",
                "test_cases": [
                    {"input": "4 9\n2 7 11 15", "output": "0 1"},
                    {"input": "3 6\n3 2 4", "output": "1 2"},
                    {"input": "2 6\n3 3", "output": "0 1"},
                ]
            },
            {
                "title": "Palindrome Check",
                "description": """Given a string, determine if it is a palindrome, considering only alphanumeric characters and ignoring cases.

Input Format:
A single line containing the string

Output Format:
Print "YES" if palindrome, "NO" otherwise

Example:
Input: racecar
Output: YES

Input: hello
Output: NO""",
                "difficulty": "easy",
                "points": 15,
                "sample_input": "racecar",
                "sample_output": "YES",
                "test_cases": [
                    {"input": "racecar", "output": "YES"},
                    {"input": "hello", "output": "NO"},
                    {"input": "A man a plan a canal Panama", "output": "YES"},
                ]
            },
            {
                "title": "Maximum Subarray Sum",
                "description": """Find the contiguous subarray within an array which has the largest sum.

Input Format:
First line: n (array size)
Second line: n space-separated integers

Output Format:
Maximum subarray sum

Example:
Input: 9
       -2 1 -3 4 -1 2 1 -5 4
Output: 6

Explanation: [4,-1,2,1] has the largest sum = 6""",
                "difficulty": "medium",
                "points": 25,
                "sample_input": "9\n-2 1 -3 4 -1 2 1 -5 4",
                "sample_output": "6",
                "test_cases": [
                    {"input": "9\n-2 1 -3 4 -1 2 1 -5 4", "output": "6"},
                    {"input": "1\n-1", "output": "-1"},
                    {"input": "5\n5 4 -1 7 8", "output": "23"},
                ]
            },
            {
                "title": "Reverse Linked List",
                "description": """Given the head of a singly linked list, reverse the list and return the reversed list.

Input Format:
First line: n (number of nodes)
Second line: n space-separated integers

Output Format:
Reversed linked list as space-separated integers

Example:
Input: 5
       1 2 3 4 5
Output: 5 4 3 2 1""",
                "difficulty": "medium",
                "points": 20,
                "sample_input": "5\n1 2 3 4 5",
                "sample_output": "5 4 3 2 1",
                "test_cases": [
                    {"input": "5\n1 2 3 4 5", "output": "5 4 3 2 1"},
                    {"input": "2\n1 2", "output": "2 1"},
                    {"input": "1\n1", "output": "1"},
                ]
            },
            {
                "title": "Valid Parentheses",
                "description": """Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.

Input Format:
A single line containing the string

Output Format:
Print "VALID" or "INVALID"

Example:
Input: ()[]{}
Output: VALID

Input: (]
Output: INVALID""",
                "difficulty": "medium",
                "points": 20,
                "sample_input": "()[]{}",
                "sample_output": "VALID",
                "test_cases": [
                    {"input": "()[]{}", "output": "VALID"},
                    {"input": "(]", "output": "INVALID"},
                    {"input": "([)]", "output": "INVALID"},
                    {"input": "{[]}", "output": "VALID"},
                ]
            },
        ]
        
        # Add coding questions
        for q_data in coding_questions:
            question = Question(
                round_number=1,
                question_type="coding",
                title=q_data["title"],
                description=q_data["description"],
                difficulty=q_data["difficulty"],
                points=q_data["points"],
                sample_input=q_data["sample_input"],
                sample_output=q_data["sample_output"],
                is_active=True
            )
            db.session.add(question)
            db.session.flush()
            
            # Add test cases
            for tc in q_data["test_cases"]:
                test_case = TestCase(
                    question_id=question.id,
                    input_data=tc["input"],
                    expected_output=tc["output"],
                    is_sample=tc["input"] == q_data["sample_input"],
                    points=q_data["points"] // len(q_data["test_cases"])
                )
                db.session.add(test_case)
        
        db.session.commit()
        print(f"✓ Added {len(coding_questions)} coding questions for Round 1")
        
        total_questions = len(round1_questions) + len(coding_questions)
        print(f"\n{'='*60}")
        print(f"Successfully added {total_questions} questions for Round 1!")
        print(f"{'='*60}")
        print(f"  - {len(round1_questions)} MCQ questions")
        print(f"  - {len(coding_questions)} Coding questions")
        print(f"  - Total: {total_questions} questions")
        print(f"{'='*60}")

if __name__ == "__main__":
    add_round1_questions()
