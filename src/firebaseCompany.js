import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Firebase Console'dan kopyaladığın firebaseConfig nesnesini buraya yapıştır:
const firebaseConfig = {
  apiKey: "AIzaSyCv8ko74mb8lBK3beso2aeHt5L9F4HVxgs",
  authDomain: "kocai-a657b.firebaseapp.com",
  projectId: "kocai-a657b",
  storageBucket: "kocai-a657b.firebasestorage.app",
  messagingSenderId: "843817928183",
  appId: "1:843817928183:web:ce0c3d76d9ccf3af2d5af2",
  measurementId: "G-1Z7S29MGH8"
};

// Mevcut bir Firebase app başlatıldıysa çakışmayı önler
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
export const db = getFirestore(app);