# ALGO HUNT - Quiz Application

## Overview
ALGO HUNT is an interactive quiz competition platform built for RECODEX. Participants answer algorithm-based MCQ questions within a time limit while strategically using power cards to maximize their score. All results are automatically saved to Google Sheets.

## Features
- **Participant Registration**: Collects name, phone number, email, college name, and year of study
- **15 Algorithm Questions**: Carefully crafted questions covering various algorithmic concepts
- **30-Minute Timer**: Countdown timer with visual warnings
- **Power Cards System**:
  - **Hint**: Reveals a clue for the current question
  - **Swap**: Skip to the next question
  - **Double Points**: Earn 2x points for the current question
- **Google Sheets Integration**: Automatic result submission and storage
- **Real-time Scoring**: Track score as you progress through the quiz

## Tech Stack
- **Frontend**: React, TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Express.js, Node.js
- **Storage**: Google Sheets (via Google Sheets API)
- **Validation**: Zod schemas

## Setup Instructions

### Google Sheets Configuration

1. **Create a Google Sheet**:
   - Go to [Google Sheets](https://sheets.google.com)
   - Create a new spreadsheet
   - Copy the spreadsheet ID from the URL (e.g., `https://docs.google.com/spreadsheets/d/YOUR_SPREADSHEET_ID/edit`)

2. **Set Environment Variable**:
   - Add the spreadsheet ID to your Replit Secrets:
     - Key: `GOOGLE_SPREADSHEET_ID`
     - Value: Your spreadsheet ID

3. **Sheet Structure**:
   The application will automatically create headers in Sheet1:
   - Name
   - Phone Number
   - Email
   - College Name
   - Year of Study
   - Score
   - Correct Answers
   - Total Questions
   - Hint Used
   - Swap Used
   - Double Used
   - Time Spent
   - Timestamp

### Google Sheets Connection
The Google Sheets integration is already connected. Results will be automatically appended to your spreadsheet when participants complete the quiz.

## Project Structure

```
├── client/                    # Frontend React application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   │   ├── LoginForm.tsx
│   │   │   ├── QuestionCard.tsx
│   │   │   ├── PowerCard.tsx
│   │   │   ├── Timer.tsx
│   │   │   └── ResultsPage.tsx
│   │   ├── pages/            # Page components
│   │   │   ├── login.tsx
│   │   │   ├── quiz.tsx
│   │   │   └── results.tsx
│   │   └── App.tsx
├── server/                   # Backend Express application
│   ├── routes.ts            # API endpoints
│   ├── storage.ts           # In-memory storage interface
│   └── google-sheets.ts     # Google Sheets integration
├── shared/                  # Shared types and data
│   ├── schema.ts           # Zod schemas and types
│   └── questions.ts        # Quiz questions
└── design_guidelines.md    # Design system documentation
```

## API Endpoints

### POST /api/quiz/submit
Submits quiz results and saves them to Google Sheets.

**Request Body**:
```json
{
  "name": "John Doe",
  "phoneNumber": "9876543210",
  "email": "john@example.com",
  "collegeName": "ABC University",
  "yearOfStudy": "3",
  "score": 130,
  "hintUsed": true,
  "swapUsed": false,
  "doubleUsed": true,
  "correctAnswers": 12,
  "totalQuestions": 15,
  "timeSpent": 1245
}
```

**Response**:
```json
{
  "success": true,
  "message": "Quiz result submitted successfully",
  "result": { ... }
}
```

### GET /api/health
Health check endpoint to verify API is running.

## Scoring System
- **Correct Answer**: 10 points
- **Wrong Answer**: 0 points
- **Double Points Active**: 20 points for correct answer
- **Power Cards**: Each can only be used once per quiz

## Design Guidelines
See [design_guidelines.md](./design_guidelines.md) for comprehensive design system documentation including:
- Color palette (Blue primary theme)
- Typography (Inter, JetBrains Mono, Space Grotesk)
- Component patterns
- Interaction states
- Responsive layouts

## Development

### Running Locally
The application starts automatically with:
```bash
npm run dev
```

This runs both the frontend (Vite) and backend (Express) on the same port.

### Adding Questions
Edit `shared/questions.ts` to add or modify quiz questions. Each question requires:
- `id`: Unique identifier
- `question`: Question text
- `options`: Array of 4 answer choices
- `answer`: Correct answer (must match one option exactly)
- `hint`: Helpful clue for the hint power card

## User Flow

1. **Login Page** (`/`):
   - Participant enters personal information
   - Form validation ensures all fields are complete
   - Data stored in localStorage and used throughout quiz

2. **Quiz Page** (`/quiz`):
   - Timer starts automatically
   - Questions displayed one at a time
   - Power cards available in sidebar
   - Score tracker shows current points
   - Clicking "Finish" or timer expiry submits results

3. **Results Page** (`/results`):
   - Displays final score and statistics
   - Shows which power cards were used
   - Performance grade (Excellent/Good/Fair/Keep Practicing)
   - Option to restart and take quiz again

## Notes
- Quiz data is submitted to both Google Sheets and stored locally as a backup
- Timer automatically submits the quiz when time expires
- Power cards can only be used once per quiz session
- The swap power card automatically moves to the next question
- The double points power card must be activated before answering

## Recent Changes
- Added comprehensive participant information collection (phone, email, college, year)
- Expanded quiz from 10 to 15 questions
- Integrated Google Sheets API for automatic result storage
- Added form validation using Zod schemas
- Implemented backend API with Express
