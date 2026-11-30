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

- HTML
- CSS
- JavaScript
- React
- Vite
- React Router
- Firebase Authentication
- Cloud Firestore
- Gemini API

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

## Development Progress

- [X] Day 1 - Project setup and routing
- [X] Day 2 - Firebase and registration
- [X] Day 3 - Login and logout
- [X] Day 4 - Authentication Context
- [ ] Day 5 - Gemini API integration
- [ ] Day 6 - Firestore and history
- [ ] Day 7 - History details and editing
- [ ] Day 8 - Security, testing and documentation

## Project Status

Currently under development.

## Author

Alfredo Martins