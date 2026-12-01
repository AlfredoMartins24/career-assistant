# Career Assistant AI

Career Assistant AI is a React web application designed
to provide AI-powered resume analysis and career feedback.

The project was developed as part of a Full Stack
Developer course.

## Features

- User registration and authentication
- Persistent authentication sessions
- Protected private routes
- AI-powered resume analysis
- Three different analysis types
- Markdown-formatted AI responses
- Manual saving of analysis results
- Personal analysis history
- Analysis details
- Title editing
- Analysis deletion
- Reusable loading and error components
- Responsive user interface
- User-based Firestore access control

## Technologies

- React
- JavaScript
- HTML
- CSS
- Vite
- React Router
- React Markdown
- Firebase Authentication
- Cloud Firestore
- DeepSeek API
- Git and GitHub

## Analysis Types

### Resume Review

Evaluates the clarity, structure and impact of a resume
and provides improvement suggestions.

### Strengths and Weaknesses

Identifies demonstrated competencies and areas
for improvement.

### Interview Preparation

Generates interview questions based on the resume.

## Installation

### Requirements

- Node.js
- npm
- Git
- Firebase project
- DeepSeek API key

### Clone the repository

```bash
git clone https://github.com/AlfredoMartins24/career-assistant.git
cd CareerAssistant
```

### Install dependencies

```bash
npm ci
```

### Environment variables

Create a `.env.local` file based on `.env.example`.

Configure the following variables:

```env
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
VITE_DEEPSEEK_API_KEY=
```

### Firebase configuration

1. Create a Firebase project.
2. Enable Email/Password authentication.
3. Create a Cloud Firestore database.
4. Configure the web application credentials.
5. Publish the Firestore security rules.

### Run the application

```bash
npm run dev
```

Open the local address displayed in the terminal.

## Application Routes

| Route | Access |
| --- | --- |
| / | Public |
| /login | Public |
| /register | Public |
| /analyze | Private |
| /history | Private |
| /history/:id | Private |

## Database Structure

The application uses a Firestore collection named `history`.

Each analysis contains:

- uid
- title
- analysisType
- resumeText
- analysis
- createdAt

Users can only access their own analysis documents.

## AI Integration

The application integrates the DeepSeek API using
the deepseek-flash model.

AI requests are managed by the deepseekService.js file.

The original resume and generated analysis are stored
only when the user explicitly selects Save Analysis.

## Project Structure

- Components: reusable React components
- Context: authentication context and provider
- Pages: application pages
- Routes: private route protection
- Services: Firebase, authentication, AI and database logic
- styles: application styling

## Security

The application implements:

- Firebase Authentication
- Protected routes
- User-specific Firestore queries
- Ownership-based Firestore security rules
- Environment variable configuration

This project is intended for educational and local use.

The current implementation uses the DeepSeek API directly
from the frontend. Vite environment variables are not
private in a deployed client-side application.

A production version should use a secure backend
to protect the AI API key.

Only fictional resumes should be submitted.

## Available Scripts

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## Testing

The application should be manually tested for:

- User registration
- Login and logout
- Protected routes
- AI analysis generation
- Analysis saving
- History retrieval
- Title editing
- Analysis deletion
- User data isolation
- Responsive design

## Development Timeline

- Day 1: Project setup and application structure
- Day 2: Authentication interfaces and validation
- Day 3: Firebase Authentication
- Day 4: Resume analysis interface
- Day 5: DeepSeek API integration
- Day 6: Firestore and analysis history
- Day 7: Analysis details and title editing
- Day 8: Security, improvements, testing and documentation

## Author

Alfredo Martins

Developed as a Full Stack Developer course project.