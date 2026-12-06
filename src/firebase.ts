/**
 * Firebase Initialization & Configuration
 * ---------------------------------------
 * This app is automatically wired to the provisioned Firebase project via
 * `firebase-applet-config.json` in the project root.
 *
 * Self-Hosting Setup Note:
 * If you deploy this portfolio outside AI Studio with your own Firebase project,
 * replace the values in `firebase-applet-config.json` (or replace the
 * `firebaseConfig` object below) with your own keys from:
 * Firebase Console -> Project Settings -> General -> Your apps -> Web app:
 *   apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId,
 *   and firestoreDatabaseId (use "(default)" for the standard Firestore DB).
 */

import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { doc, getDocFromServer, getFirestore } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

/** Strict single-owner admin email allowed to authenticate and modify content. */
export const OWNER_ADMIN_EMAIL = 'dongocduyanh.ai@gmail.com';

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();
