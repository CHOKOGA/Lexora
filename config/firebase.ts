// Configuration Firebase pour LEXORA - Production
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// Configuration Firebase pour production
const firebaseConfig = {
  apiKey: "AIzaSyC1V4P8XsKUNKP2TbKvw2Ar7u9UBvL4N44",
  authDomain: "lexora-6d271.firebaseapp.com",
  databaseURL: "https://lexora-6d271-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "lexora-6d271",
  storageBucket: "lexora-6d271.firebasestorage.app",
  messagingSenderId: "790490202188",
  appId: "1:790490202188:web:0fc0825c53658e4f5cb4e9"
};

// Initialisation Firebase
const app = initializeApp(firebaseConfig);

// Exporter les services Firebase pour production
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// Configuration pour production
export const PRODUCTION_CONFIG = {
  environment: 'production',
  debugMode: false,
  enableAnalytics: true,
  enableCrashlytics: true,
  enablePerformance: true,
  apiEndpoints: {
    geminiAI: 'https://generativelanguage.googleapis.com/v1beta',
    firebaseAuth: 'https://identitytoolkit.googleapis.com',
    firestore: 'https://firestore.googleapis.com'
  }
};

export default app;
