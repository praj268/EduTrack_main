# EduTrack - Learning Tracker Application

A modern learning tracker application built with React and Firebase that helps users stay consistent while learning any subject.

## Features

- 🎯 **Subject-based Learning**: Track progress across multiple subjects
- 📅 **Flexible Duration**: Choose 7, 15, 30 days or custom duration
- 📊 **Progress Tracking**: Visual progress bars and completion tracking
- 🔥 **Streak Monitoring**: Track daily learning consistency
- 📝 **Notes & Resources**: Add custom notes and access curated resources
- 📱 **PWA Support**: Install as mobile/desktop app with offline capabilities
- 🔐 **Authentication**: Email/password and Google OAuth login

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Firebase account

### Firebase Setup

1. **Create a Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Click "Create a project"
   - Follow the setup wizard

2. **Enable Authentication**
   - Go to Authentication > Sign-in method
   - Enable Email/Password and Google providers

3. **Create Firestore Database**
   - Go to Firestore Database
   - Create database in production mode
   - Choose your preferred location

4. **Get Firebase Configuration**
   - Go to Project Settings > General
   - Scroll down to "Your apps" section
   - Click the web icon to add a web app
   - Copy the configuration object

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd edutrack
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   - Copy `.env.example` to `.env`
   - Replace the placeholder values with your Firebase configuration:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key_here
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

4. **Setup Firestore Security Rules**
   
   Go to Firestore Database > Rules and replace the default rules with:
   
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       // Users can only access their own data
       match /users/{userId} {
         allow read, write: if request.auth != null && request.auth.uid == userId;
         
         // Allow access to user's learning plans
         match /learningPlans/{planId} {
           allow read, write: if request.auth != null && request.auth.uid == userId;
         }
         
         // Allow access to user's progress data
         match /progress/{progressId} {
           allow read, write: if request.auth != null && request.auth.uid == userId;
         }
         
         // Allow access to user's notes
         match /notes/{noteId} {
           allow read, write: if request.auth != null && request.auth.uid == userId;
         }
       }
     }
   }
   ```

5. **Setup Firebase Indexes** (Optional - Firebase will suggest these as needed)
   
   Go to Firestore Database > Indexes and create these composite indexes if needed:
   
   ```
   Collection: users/{userId}/learningPlans
   Fields: subject (Ascending), createdAt (Descending)
   
   Collection: users/{userId}/progress  
   Fields: planId (Ascending), day (Ascending)
   ```

6. **Start the development server**
   ```bash
   npm run dev
   ```

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx          # Navigation component
│   └── ProtectedRoute.tsx  # Route protection wrapper
├── contexts/
│   └── AuthContext.tsx     # Authentication context
├── hooks/
│   └── useAuth.ts          # Authentication hook
├── pages/
│   ├── Homepage.tsx        # Subject selection page
│   ├── SetDuration.tsx     # Duration setting page
│   ├── Dashboard.tsx       # Main learning dashboard
│   ├── Login.tsx          # Login page
│   └── Register.tsx       # Registration page
├── config/
│   └── firebase.ts        # Firebase configuration
├── data/
│   ├── subjects.ts        # Subject definitions
│   └── syllabusTemplates.ts # Syllabus templates
├── types/
│   └── learning.ts        # TypeScript interfaces
└── App.tsx               # Main app component
```

## Firebase Data Structure

```
users/{userId}/
├── profile/
│   ├── email: string
│   ├── displayName: string
│   └── createdAt: timestamp
├── learningPlans/{planId}/
│   ├── subject: string
│   ├── duration: number
│   ├── startDate: timestamp
│   ├── syllabus: array
│   └── createdAt: timestamp
├── progress/{progressId}/
│   ├── planId: string
│   ├── day: number
│   ├── completed: boolean
│   ├── completedAt: timestamp
│   └── streak: number
└── notes/{noteId}/
    ├── planId: string
    ├── day: number
    ├── content: string
    └── updatedAt: timestamp
```

## PWA Features

- **Offline Support**: Core functionality works offline
- **Install Prompt**: Users can install the app on their devices
- **Background Sync**: Syncs data when connection is restored
- **Push Notifications**: Reminders for daily learning (optional)

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Deployment

### Firebase Hosting (Recommended)

1. Install Firebase CLI: `npm install -g firebase-tools`
2. Login: `firebase login`
3. Initialize: `firebase init hosting`
4. Build: `npm run build`
5. Deploy: `firebase deploy`

### Other Platforms

- **Vercel**: Connect GitHub repository for automatic deployments
- **Netlify**: Drag and drop the `dist` folder after running `npm run build`

## License

MIT License - see LICENSE file for details

## Support

For support, please open an issue on GitHub or contact [your-email@example.com]