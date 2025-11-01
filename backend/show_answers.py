"""Check question answers"""
from app import create_app
from app.database import db
from app.models import Question

app = create_app('development')

with app.app_context():
    questions = Question.query.filter_by(round_number=1).all()
    
    print("\n" + "="*70)
    print("ROUND 1 QUESTIONS WITH ANSWERS")
    print("="*70 + "\n")
    
    for idx, q in enumerate(questions, 1):
        print(f"Question {idx}: {q.title}")
        print(f"Type: {q.question_type.upper()}")
        print(f"Points: {q.points}")
        print(f"\nDescription: {q.description}\n")
        
        if q.question_type == 'mcq':
            print(f"A) {q.option_a}")
            print(f"B) {q.option_b}")
            print(f"C) {q.option_c}")
            print(f"D) {q.option_d}")
            print(f"\n✓ CORRECT ANSWER: {q.correct_option.upper()}) {getattr(q, f'option_{q.correct_option}')}")
        elif q.question_type == 'coding':
            print(f"Sample Input:\n{q.sample_input}")
            print(f"\nSample Output:\n{q.sample_output}")
            print("\n💡 Sample Solution (Python):")
            print("""
def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []

# Read input
n, target = map(int, input().split())
nums = list(map(int, input().split()))

# Solve
result = two_sum(nums, target)
print(' '.join(map(str, result)))
""")
        
        print("\n" + "-"*70 + "\n")
    
    print(f"Total Questions: {len(questions)}")
    print(f"Total Points Available: {sum(q.points for q in questions)}")
    print(f"Passing Score (50%): {sum(q.points for q in questions) * 0.5}")
