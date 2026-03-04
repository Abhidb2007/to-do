import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';

// Note: Firebase requires google-services.json (Android) or GoogleService-Info.plist (iOS) to be added to the native folders.
// This project is pre-configured to use Firebase.

export const authService = auth();
export const db = firestore();
