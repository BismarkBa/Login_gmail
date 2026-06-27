import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";
import { getFirestore, type Firestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCyV_YNrQB0iue9Oi9s-ZpbQeJSeAdxfp0",
  authDomain: "redux-13.firebaseapp.com",
  projectId: "redux-13",
  storageBucket: "redux-13.firebasestorage.app",
  messagingSenderId: "896364191484",
  appId: "1:896364191484:web:15a2cc0c7aafeaac150179"
};

// const firebaseConfig = {
//   apiKey: "AIzaSyAadRnxl07Ug_f8tOllNGEVCCp9j1orHuU",
//   authDomain: "auth-f5e79.firebaseapp.com",
//   projectId: "auth-f5e79",
//   storageBucket: "auth-f5e79.firebasestorage.app",
//   messagingSenderId: "142788404610",
//   appId: "1:142788404610:web:08d6fd48345bbbb6551b9b",
// };

const missingConfig = Object.entries(firebaseConfig)
  .filter(([, value]) => !value)
  .map(([key]) => key);

export const firebaseConfigError =
  missingConfig.length > 0
    ? `Faltan variables de entorno de Firebase: ${missingConfig.join(", ")}.`
    : null;

function getFirebaseApp(): FirebaseApp | null {
  if (firebaseConfigError) {
    return null;
  }

  if (getApps().length > 0) {
    return getApp();
  }

  return initializeApp(firebaseConfig);
}

export function getFirebaseClientAuth(): Auth | null {
  const app = getFirebaseApp();

  if (!app) {
    return null;
  }

  return getAuth(app);
}

export function getFirebaseClientFirestore(): Firestore | null {
  const app = getFirebaseApp();

  if (!app) {
    return null;
  }

  return getFirestore(app);
}
