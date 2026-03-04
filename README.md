# TaskMaster - React Native To-Do App

A modern, robust To-Do application built with React Native CLI, TypeScript, and Firebase.

## Features
- **Authentication**: Secure email/password login and registration via Firebase Auth.
- **Task Management**: Full CRUD operations with Firestore real-time sync.
- **Sorting**: Automatic sorting by Priority (High → Low) and Deadline (Earliest first).
- **Filtering**: Filter tasks by status (All, Pending, Completed).
- **Modern UI**: Clean, responsive design with intuitive navigation and feedback.

## Setup Instructions

### 1. Prerequisites
- Node.js (>= 18)
- Android Studio / Xcode (for native development)
- Java Development Kit (JDK) 17+

### 2. Installation
```bash
# Install dependencies
npm install
```

### 3. Firebase Configuration
This app is ready for Firebase, but you need to add your own configuration files:
- **Android**: Place your `google-services.json` in `android/app/`.
- **iOS**: Place your `GoogleService-Info.plist` in `ios/`.
- Enable **Email/Password** authentication in the Firebase Console.
- Create a **Firestore Database** and set the rules to allow authenticated users.

### 4. Running the App
```bash
# For Android
npm run android

# For iOS (Requires Mac)
npm run ios
```

## Project Structure
- `src/screens`: UI screens (Login, Register, Dashboard, AddTask, TaskDetail).
- `src/components`: Reusable UI components like `TaskCard`.
- `src/navigation`: App and Auth navigation logic.
- `src/context`: Auth and Task state management using Context API and Hooks.
- `src/services`: Firebase and external service configurations.

## Sorting Logic
Tasks are sorted using the following precedence:
1. **Priority**: High > Medium > Low.
2. **Deadline**: Closest deadline first.
3. **Created At**: Latest tasks first (if priority and deadline are identical).
