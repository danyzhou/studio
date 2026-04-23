
import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Firebase 配置文件：这些值将从您的 .env 或 Netlify 环境变量中读取
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// 检查是否缺少必要的环境变量（小白友好提示）
const isConfigValid = !!process.env.NEXT_PUBLIC_FIREBASE_API_KEY;

let app: FirebaseApp;

if (!getApps().length) {
  if (!isConfigValid && typeof window !== 'undefined') {
    console.warn("⚠️ Firebase 配置缺失：请确保在 Netlify 环境变量中设置了 API Key。");
  }
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

const db = getFirestore(app);

export { app, db };
