# Round 1 Complete Workflow - Testing Guide

## ✅ What's Been Implemented

### 1. **Answer Verification System**

- **MCQ Questions**: Automatically evaluated when submitted

  - Correct answer → Full points
  - Wrong answer → 0 points
  - Status updated instantly

- **Coding Questions**: Submitted for evaluation
  - Code stored in database
  - Status set to 'pending' (can be evaluated later)
  - Language specified (Python by default)

### 2. **Result Calculation System**

- Admin can calculate results for any round
- Automatic scoring based on submissions
- Rank assignment based on scores
- Qualification determination (50% threshold)
- Team qualification status updated

### 3. **Round Progression**

- Teams automatically qualified for next round if they score ≥50%
- `team.round1_qualified` flag set automatically
- `team.round2_qualified` flag set for Round 2
- Dashboard buttons enabled/disabled based on qualification

---

## 🧪 Testing Workflow

### Step 1: Register and Create Team

1. Go to http://localhost:3000/register
2. Create a new participant account
3. Navigate to Dashboard → "Register Team"
4. Create team (add members optional)

### Step 2: Access Round 1

1. From Dashboard, click "Start Round 1"
2. You should see the seeded questions:
   - 2 MCQ questions (10 points each)
   - 1 Coding question (20 points)
   - **Total: 40 points**

### Step 3: Submit Answers

**For MCQ Questions:**

- Select an option (a, b, c, or d)
- Click "Submit Answer"
- Answer is immediately evaluated
- Correct answers get full points

**For Coding Questions:**

- Write your code in the text area
- Click "Submit Answer"
- Code is saved (evaluation can be triggered later)

### Step 4: Calculate Results (As Admin)

1. Login as admin (admin@nits.ac.in / admin123)
2. Navigate to `/results` page
3. Click "Calculate Round 1 Results"
4. System will:
   - Sum up all scores for each team
   - Calculate percentage
   - Assign ranks
   - Determine qualification (≥50% = qualified)
   - Update `team.round1_qualified` flag

### Step 5: View Results

1. As participant, go to Results page
2. See your rank, score, percentage
3. See qualification status
4. View full leaderboard

### Step 6: Access Round 2

1. If qualified (≥50%), go back to Dashboard
2. "Start Round 2" button will be enabled
3. Can now access Round 2 questions

---

## 📊 Scoring System

### Current Setup (Round 1):

- **MCQ Question 1**: 10 points (Time complexity)
- **MCQ Question 2**: 10 points (Data structures)
- **Coding Question**: 20 points (Two Sum Problem)
- **Total Possible**: 40 points

### Qualification Criteria:

- **Pass Threshold**: 50% (20/40 points)
- **Auto-qualification**: Teams scoring ≥20 points proceed to Round 2

### Example Scenarios:

| Score | Percentage | Qualification   | Next Round |
| ----- | ---------- | --------------- | ---------- |
| 40/40 | 100%       | ✓ Qualified     | Round 2    |
| 30/40 | 75%        | ✓ Qualified     | Round 2    |
| 20/40 | 50%        | ✓ Qualified     | Round 2    |
| 19/40 | 47.5%      | ✗ Not Qualified | -          |
| 10/40 | 25%        | ✗ Not Qualified | -          |

---

## 🔧 API Endpoints Used

### Participant Endpoints:

```
GET  /api/rounds/1/questions          # Get Round 1 questions
POST /api/rounds/1/submit             # Submit answer
GET  /api/rounds/1/results            # Get team result
GET  /api/rounds/1/leaderboard        # Get full leaderboard
```

### Admin Endpoints:

```
POST /api/admin/results/calculate/1   # Calculate Round 1 results
GET  /api/admin/results/1             # Get all Round 1 results
GET  /api/admin/submissions?round=1   # View all submissions
```

---

## ✨ Key Features

### 1. **Automatic MCQ Evaluation**

```javascript
// Backend automatically checks:
if (selected_option == question.correct_option) {
  status = "accepted";
  score = question.points;
} else {
  status = "wrong";
  score = 0;
}
```

### 2. **Result Calculation Algorithm**

```python
# For each team:
1. Sum all submission scores for the round
2. Calculate percentage: (total_score / max_score) * 100
3. Determine qualification: percentage >= 50
4. Sort teams by percentage
5. Assign ranks (1, 2, 3, ...)
6. Update team.round1_qualified flag
```

### 3. **Round Progression Logic**

```javascript
// Dashboard checks:
- Round 1: Always accessible if team exists
- Round 2: Enabled only if team.round1_qualified == true
- Round 3: Enabled only if team.round2_qualified == true
```

---

## 🐛 Troubleshooting

### "No questions appearing"

- Run: `python run.py seed-data`
- Or add questions via admin panel

### "Can't submit answers"

- Check browser console for errors
- Verify backend is running on correct port (5000 or 7001)
- Check frontend .env has correct API URL

### "Results not showing"

- Admin must click "Calculate Results" first
- Results won't appear until calculation is done
- Check database has submissions

### "Round 2 button disabled"

- Team must be qualified from Round 1
- Admin must calculate Round 1 results
- Check `team.round1_qualified` in database

---

## 📝 Database Tables

### Key Tables:

1. **submissions** - All answer submissions
   - team_id, question_id, answer/code
   - score, status (pending/accepted/wrong)
2. **results** - Calculated results per round
   - team_id, round_number
   - total_score, percentage, rank, qualified
3. **teams** - Team qualification status
   - round1_qualified, round2_qualified

---

## 🎯 Next Steps

To extend the system:

1. **Add More Questions**

   - Use admin panel: `/admin/questions`
   - Or seed more via `run.py seed-data`

2. **Round 2 & 3**

   - Copy Round 1 implementation
   - Change round number to 2 or 3
   - Add specific question types

3. **Code Execution**

   - Implement actual code runner
   - Evaluate against test cases
   - Update scores automatically

4. **Real-time Updates**
   - Add WebSocket for live leaderboard
   - Show submission status updates
   - Live rank changes

---

## ✅ Complete System Flow

```
User Registration
    ↓
Team Creation
    ↓
Access Round 1 Questions ✓
    ↓
Submit Answers ✓
    ↓
Admin Calculates Results ✓
    ↓
View Results & Rank ✓
    ↓
Check Qualification (≥50%) ✓
    ↓
IF Qualified → Access Round 2 ✓
IF Not Qualified → Stay on Round 1
```

---

## 🚀 Your System is Ready!

All major features are working:

- ✅ Question display
- ✅ Answer submission
- ✅ Automatic MCQ evaluation
- ✅ Result calculation
- ✅ Ranking system
- ✅ Qualification logic
- ✅ Round progression

**The competition platform is fully functional!** 🎉
