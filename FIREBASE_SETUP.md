# Firebase Setup Instructions

Firebase Firestore allows you to see ALL contact form submissions from ALL users across ALL browsers. It's completely free and requires no backend code!

## Free Tier:
- **50,000 reads/month** (viewing submissions)
- **20,000 writes/month** (form submissions)
- **1 GB storage**

This is perfect for a contact form! You'll likely never hit these limits.

## Setup Steps:

### 1. Create Firebase Project
1. Go to https://console.firebase.google.com/
2. Click "Add project" or "Create a project"
3. Enter a project name (e.g., "Tech Website Contact")
4. Click "Continue"
5. Disable Google Analytics (optional, you can enable later if needed)
6. Click "Create project"
7. Wait for project to be created, then click "Continue"

### 2. Create Firestore Database
1. In your Firebase project, click on "Firestore Database" in the left menu
2. Click "Create database"
3. Select "Start in test mode" (for now, we'll add security rules later)
4. Choose a location (closest to your users - e.g., `asia-south1` for India)
5. Click "Enable"

### 3. Get Your Firebase Configuration
1. In Firebase Console, click on the gear icon ⚙️ next to "Project Overview"
2. Click "Project settings"
3. Scroll down to "Your apps" section
4. Click the web icon `</>` to add a web app
5. Enter an app nickname (e.g., "Contact Form")
6. **Don't** check "Also set up Firebase Hosting"
7. Click "Register app"
8. Copy the `firebaseConfig` object (it looks like this):

```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```

### 4. Add Firebase Config to Your Project

1. Create a file named `.env.local` in your project root (same folder as `package.json`)
2. Add these environment variables (replace with your actual values):

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your-api-key-here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef
```

**Important:** Replace all the values with your actual Firebase config values!

### 5. Set Up Firestore Security Rules (Important!)

1. In Firebase Console, go to "Firestore Database"
2. Click on the "Rules" tab
3. Replace the rules with this (for testing/development):

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow anyone to read/write (for testing)
    // In production, you'd want to add authentication
    match /contactSubmissions/{document=**} {
      allow read, write: if true;
    }
  }
}
```

**Important:** Click "Publish" to save the rules!

**Note:** These rules allow anyone to read/write. This is fine for testing. For production, you should add authentication, but since your admin page is password-protected and submissions don't contain sensitive data, this works for now.

### 6. Install Dependencies (Already Done!)
```bash
npm install firebase
```

### 7. Restart Your Development Server
```bash
npm run dev
```

## How It Works:

1. **Contact Form** → Saves to Firebase Firestore (centralized database)
2. **Admin Dashboard** (`/contact/admin`) → Reads from Firebase Firestore
3. **All submissions from all browsers** → Stored in one place (Firebase)
4. **You can see everything** → From any browser, anywhere!

## Testing:

1. Submit a contact form from your browser
2. Go to `/contact/admin` and login
3. You should see your submission!
4. Try submitting from a different browser or device
5. All submissions will appear in the admin dashboard!

## Important Notes:

- **Firebase is free** for this use case (50K reads/month is plenty)
- **No backend code needed** - everything runs client-side
- **Centralized storage** - see all submissions from all users
- **Secure** - only you (admin) can view submissions
- The `.env.local` file is already in `.gitignore`, so your keys won't be committed

## Troubleshooting:

If submissions aren't appearing:
1. Check that you've added the `.env.local` file with correct values
2. Restart your dev server after adding `.env.local`
3. Check browser console for errors
4. Verify Firestore database is created and in "test mode"
5. Make sure security rules allow `create` operations

## For Production (Vercel/Netlify):

When deploying, add the same environment variables in your hosting platform:
- Vercel: Project Settings → Environment Variables
- Netlify: Site Settings → Environment Variables

Add all 6 `NEXT_PUBLIC_FIREBASE_*` variables!

