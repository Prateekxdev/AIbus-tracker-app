import { initializeApp, getApps, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore, collection, doc, getDoc, getDocs, onSnapshot, setDoc } from 'firebase/firestore';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  timestamp: number;
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    timestamp: Date.now()
  };
  console.warn('Firestore Operation Status:', JSON.stringify(errInfo));
  return errInfo;
}

// Resilient Firebase initialization that detects config if provided
let app: FirebaseApp | null = null;
let db: Firestore | null = null;

export function getFirebaseApp(): FirebaseApp | null {
  if (app) return app;
  try {
    if (getApps().length > 0) {
      app = getApps()[0];
    }
  } catch (err) {
    console.warn("Firebase app initialization note:", err);
  }
  return app;
}

export function getFirestoreDb(): Firestore | null {
  if (db) return db;
  try {
    const currentApp = getFirebaseApp();
    if (currentApp) {
      db = getFirestore(currentApp);
    }
  } catch (err) {
    console.warn("Firestore database initialization note:", err);
  }
  return db;
}

export { app, db };
