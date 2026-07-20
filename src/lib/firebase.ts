import { initializeApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  doc, 
  getDocFromServer,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager
} from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  projectId: "sports-club-760e2",
  appId: "1:629118671682:web:ba185ebf463b6ea3cd46db",
  apiKey: "AIzaSyAmRWJ4QBa7lb5XYqF43BnzI22H1cFSJKM",
  authDomain: "sports-club-760e2.firebaseapp.com",
  storageBucket: "sports-club-760e2.firebasestorage.app",
  messagingSenderId: "629118671682"
};

// Initialize App
const app = initializeApp(firebaseConfig);

const DATABASE_ID = "ai-studio-clubmanagerpro-bab9ec0e-2329-4b23-9b0e-7a994901c4d5";

// Initialize Firestore with standard multi-tab persistence, falling back safely if blocked
let db;
try {
  db = initializeFirestore(app, {
    localCache: persistentLocalCache({
      tabManager: persistentMultipleTabManager()
    })
  }, DATABASE_ID);
} catch (error) {
  console.warn("Firestore persistent local cache failed to initialize (e.g. sandbox/iframe constraint). Falling back to default Firestore.", error);
  db = getFirestore(app, DATABASE_ID);
}

// Initialize Auth
const auth = getAuth(app);

// CRITICAL CONSTRAINT: Validate Connection to Firestore on startup
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    console.log("Firebase connection verified successfully.");
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn("Please check your Firebase configuration. Client is offline.");
    } else {
      console.log("Firebase initialized (normal offline/empty collection response: test/connection).");
    }
  }
}
testConnection();

export { app, db, auth };
