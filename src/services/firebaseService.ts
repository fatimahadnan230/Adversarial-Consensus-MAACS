import { collection, addDoc, serverTimestamp, query, orderBy, limit, onSnapshot, getDocs } from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { AnalysisResult, OperationType } from '../types';

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function saveAnalysis(analysis: AnalysisResult) {
  const path = 'analyses';
  try {
    await addDoc(collection(db, path), {
      ...analysis,
      timestamp: serverTimestamp(),
      userId: auth.currentUser?.uid || 'anonymous'
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export function subscribeToAnalyses(callback: (analyses: any[]) => void) {
  const path = 'analyses';
  const q = query(collection(db, path), orderBy('timestamp', 'desc'), limit(10));
  
  return onSnapshot(q, (snapshot) => {
    const analyses = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    callback(analyses);
  }, (error) => {
    handleFirestoreError(error, OperationType.GET, path);
  });
}
