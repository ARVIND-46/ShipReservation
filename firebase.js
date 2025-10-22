// Import Firebase functions for React Native
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCql-RmjkZlFSZtg5mSq2cmrhoO5JJ11fE",
  authDomain: "shipticketreservation.firebaseapp.com",
  projectId: "shipticketreservation",
  storageBucket: "shipticketreservation.appspot.com",
  messagingSenderId: "229801747269",
  appId: "1:229801747269:web:c9c18c0416e04df1fbd42c",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth with AsyncStorage persistence
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// Firestore Database
export const db = getFirestore(app);
         