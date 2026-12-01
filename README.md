# Career Assistant AI

## Project Description

Career Assistant AI is a web application designed to help users improve their resumes, identify their
strengths and weaknesses, and prepare for job interviews using Artificial Intelligence.

This application is being developed as a project of a Full Stack Developer course.

## Planned Features

- User registration and authentication
- Resume analysis using Gemini API
- Strengths and weaknesses analysis
- Interview preparation
- Personal analysis history
- Edit and delete saved analyses
- Protected routes

## Technologies

- React
- Vite
- JavaScript
- HTML5
- CSS3
- React Router
- Firebase Authentication
- Cloud Firestore
- DeepSeek API
- Git and GitHub

## Project Structure

- Components: Reusable React components
- Pages: Application pages
- Context: Authentication context
- Routes: Protected routes
- Services: External services and APIs
- Styles: CSS stylesheets

## Installation

Clone the repository:

    git clone https://github.com/USERNAME/career-assistant.git

Navigate to the project directory:

    cd career-assistant

Install dependencies:

    npm install

Start the development server:

    npm run dev

## Firebase Configuration

This application uses Firebase Authentication
for user registration and authentication.

To configure Firebase:

1. Create a project in the Firebase Console.
2. Register a web application.
3. Enable Email/Password authentication.
4. Create a .env.local file in the project root.
5. Use .env.example as a configuration template.
6. Fill in the Firebase configuration values.
7. Restart the Vite development server.

Do not commit the .env.local file.

Firebase web configuration is accessible
in the browser. Access to private data must
be controlled through authentication and
Firestore security rules.

## Implemented Features

- React application with Vite
- Six application pages
- React Router navigation
- Reusable Navbar component
- Responsive initial design
- Firebase configuration
- Email and password registration
- Registration form validation
- Firebase error handling
- Loading and success messages
- Automatic navigation after login
- User logout
- Global authentication state with React Context API
- Custom authentication hook
- Firebase authentication state listener
- Persistent user sessions
- Protected routes for authenticated users
- Dynamic navigation based on authentication state
- Authentication loading state
- AI-powered resume analysis using DeepSeek
- Resume Review
- Strengths and Weaknesses analysis
- Interview Preparation
- Asynchronous API requests using Fetch
- Loading states and error handling
- Dynamic analysis result display
- Preservation of original analysis input
- Manual saving of AI-generated resume analyses
- Persistent analysis history using Cloud Firestore
- User-specific history records
- Automatic analysis titles
- History sorted by creation date
- Analysis deletion with confirmation
- Empty history state
- Firestore security rules
- Duplicate save prevention
- Individual analysis details page
- Dynamic history routes using document IDs
- Original resume and AI analysis visualization
- Editing saved analysis titles
- Title validation and character limit
- Persistent title updates using Cloud Firestore
- Handling of missing or inaccessible documents
- Owner-only document updates

## Registration Testing

1. Start the application with npm run dev.
2. Navigate to /register.
3. Test empty fields.
4. Test an invalid email address.
5. Test a short password.
6. Test different passwords.
7. Register a valid test account.
8. Verify the account in Firebase Authentication.
9. Attempt to register the same email again.

A successful registration automatically
signs the user in through Firebase.

Login, logout and session-aware navigation
will be implemented in the following stages.

## Authentication

The application uses Firebase Authentication
to manage user accounts.

The authentication service provides three
main functions:

- register(email, password)
- login(email, password)
- logout()

Users can create an account, sign in with
their credentials and sign out.

After a successful login, users are
redirected to the Analyze Resume page.

After logout, users are redirected to
the Login page.

Global authentication state and protected
routes will be implemented in the next
development stage.

## Login and Logout Testing

1. Start the application with npm run dev.
2. Navigate to /login.
3. Test empty fields.
4. Test an invalid email address.
5. Test incorrect credentials.
6. Sign in with a registered test account.
7. Verify the redirect to /analyze.
8. Click the Logout button.
9. Verify the redirect to /login.
10. Confirm that the Firebase session has ended.

## Authentication Context

The application uses React Context API to manage
global authentication state.

The authentication context is organized into
three main files:

- AuthContext.js
- AuthProvider.jsx
- useAuth.js

The AuthProvider uses Firebase's onAuthStateChanged
listener to monitor authentication changes.

The useAuth custom hook provides access to the
authenticated user and authentication loading state.

Firebase Authentication manages session persistence,
allowing users to remain authenticated after refreshing
the application.

## Protected Routes

The application uses a ProtectedRoute component
to control access to private pages.

Public routes:

- /
- /login
- /register

Protected routes:

- /analyze
- /history
- /history/:id

Unauthenticated users attempting to access a
protected route are redirected to the Login page.

The navigation bar updates automatically based
on the user's authentication state.

Client-side route protection does not replace
backend authorization or Firestore security rules.

## DeepSeek API Configuration

The application uses DeepSeek to provide
AI-powered resume analysis.

Provider: DeepSeek

Model: deepseek-flash

Endpoint:
https://api.deepseek.com/chat/completions

Create or update the .env.local file in the
root directory of the project.

Add the following environment variable:

VITE_DEEPSEEK_API_KEY=your_deepseek_api_key_here

Restart the Vite development server after
updating the environment variables.

The application uses the Fetch API to send
requests to DeepSeek and display the results.

## Resume Analysis Types

The application supports three analysis types:

### Resume Review

Evaluates resume clarity, structure and impact,
and suggests improvements.

### Strengths and Weaknesses

Identifies demonstrated skills, strengths and
areas for improvement.

### Interview Preparation

Generates interview questions based on the
resume provided by the user.

Analysis results are generated in English.

## API Security

This project uses a client-side DeepSeek API
integration for educational and local
demonstration purposes.

Vite exposes VITE_* environment variables
to the browser.

Although .env.local is excluded from Git,
the API key is not secret in the client-side
application and can be inspected through
browser developer tools.

Firebase Authentication does not prevent
authenticated users from inspecting the API key.

Only fictional resumes should be used.

A production deployment requires a secure
backend to store the API key and handle
authenticated DeepSeek API requests.

Never commit real API keys to GitHub.

## Firestore Database

The application uses Cloud Firestore to store
resume analyses manually saved by authenticated users.

Collection: history

Each document contains:

- uid: authenticated user's unique identifier
- title: analysis title
- analysisType: selected analysis type
- resumeText: original resume text
- analysis: AI-generated response
- createdAt: server-generated timestamp

Document IDs are automatically generated by Firestore.

## Firestore Security

History records are associated with the authenticated
user through their Firebase UID.

History queries filter documents by the current
user's UID.

Firestore security rules prevent users from reading,
creating, updating or deleting records belonging
to other users.

The firestore.rules file contains the security rules
used by the project.

These rules must be published in the Firebase Console.

Only fictional resumes should be used during
development and demonstration.

## History Management

The application supports complete CRUD operations
for saved resume analyses.

- Create: Save an AI-generated analysis.
- Read: View the user's history and individual analyses.
- Update: Edit the title of a saved analysis.
- Delete: Remove an analysis with confirmation.

Only authenticated users can access their own
history records.

Title updates preserve the original resume,
AI analysis, analysis type, owner and creation date.

Firestore security rules restrict updates
to the title field.

## Development Progress

- [X] Day 1 - Project setup and routing
- [X] Day 2 - Firebase and registration
- [X] Day 3 - Login and logout
- [X] Day 4 - Authentication Context
- [X] Day 5 - Gemini API integration
- [X] Day 6 - Firestore and history
- [X] Day 7 - History details and editing
- [ ] Day 8 - Security, testing and documentation

## Project Status

Currently under development.

## Author

Alfredo Martins