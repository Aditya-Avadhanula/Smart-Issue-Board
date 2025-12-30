# Smart Issue Board

A production-ready Issue Tracking application built with Next.js and Firebase.

## 🚀 Tech Stack

- **Frontend**: Next.js 14 (App Router)
- **Styling**: Vanilla CSS (CSS Modules & Global Variables) - *For maximum control and performance*
- **Backend**: Firebase Firestore (NoSQL Database)
- **Auth**: Firebase Authentication (Email/Password)
- **Deployment**: Vercel

## ✨ Features

1. **Authentication**: Secure Signup/Login with route protection.
2. **Issue Management**: Create, View, Update issues.
3. **Smart Similarity Detection**: When creating an issue, the app checks existing issues for similar titles and warns you to prevent duplicates.
4. **Status Workflow Rules**: Enforces valid status transitions (e.g., cannot move directly from "Open" to "Done").
5. **Filtering**: Filter issues by Status and Priority.
6. **Responsive Design**: Premium dark-mode aesthetic with glassmorphism effects.

## 🛠️ Setup Instructions

### Prerequisites
- Node.js installed on your machine.
- A Firebase Project.

### 1. Installation

```bash
# Install dependencies
npm install
```

### 2. Firebase Configuration

1. Go to [Firebase Console](https://console.firebase.google.com/).
2. Create a new project.
3. Enable **Authentication** (Email/Password provider).
4. Enable **Firestore Database** (Start in Test Mode).
5. Go to Project Settings -> General -> "Your apps" -> Add Web App.
6. Copy the configuration keys.

### 3. Environment Variables

Create a `.env.local` file in the root directory and add your Firebase keys:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

### 4. Run Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## 📦 Deployment to Vercel

1. Push this code to GitHub/GitLab.
2. Login to [Vercel](https://vercel.com).
3. "Add New Project" -> Import your repository.
4. In "Environment Variables", add all the keys from your `.env.local`.
5. Click **Deploy**.

## 🧠 Design Decisions & Trade-offs

### Why Next.js & Vanilla CSS?
- **Next.js**: Chosen for its robust App Router, easy Vercel deployment, and server-side capabilities (even though we use Client Components for Firebase interactivity, the structure is future-proof).
- **Vanilla CSS**: Tailwind is great, but Vanilla CSS using CSS Variables allows for a cleaner DOM and easier understanding of the fundamental styling logic without build-step dependencies for styles if not needed. It provides a lightweight, custom "Design System".

### Similarity Detection Logic
- **Approach**: Client-side keyword matching.
- **Why**: Firestore does not accept "LIKE" queries or fuzzy search natively. Using a third-party service like Algolia would be over-engineering for this scope.
- **Trade-off**: fetching all issue titles (lightweight) works for thousands of issues, but for millions, we would need a server-side search index.

### Status Rule Enforcement
- **Logic**: Simple conditional check in `IssueCard.js` before calling `updateDoc`.
- **User Experience**: Immediate feedback with an alert prevents invalid actions before they reach the server.

## 🔮 Future Improvements

1. **Pagination**: Implement Firestore pagination `limit()` and `startAfter()` for large datasets.
2. **Comments**: Add a sub-collection for comments on issues.
3. **Advanced Search**: Integrate MeiliSearch or Algolia for fuzzy text search.
4. **Drag & Drop**: Use `dnd-kit` for a Kanban board view.

---
*Built for High-Standard Engineering Internship Assignment.*
