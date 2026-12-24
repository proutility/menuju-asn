// ==========================================================
// PRO-TAMA CBT: FIREBASE CONFIG & CLOUD SERVICES
// Bagian ini memuat konfigurasi resmi & inisialisasi Firebase
// Bersifat statis, kebal perubahan, dan mandiri
// ==========================================================
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth, signInWithPopup, signInWithRedirect, getRedirectResult, GoogleAuthProvider, signOut, onAuthStateChanged, updateProfile } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { 
    getFirestore, 
    initializeFirestore, 
    persistentLocalCache, 
    persistentMultipleTabManager, 
    enableIndexedDbPersistence, 
    collection, addDoc, query, where, orderBy, limit, getDocs, deleteDoc, writeBatch, doc, getDoc, updateDoc, setDoc, onSnapshot, arrayUnion, deleteField 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

export const firebaseConfig = {
    apiKey: "AIzaSyAC4Tskg8XC1N0a13xcsV3A1Mq_8mDnY-A",
    authDomain: "menuju-mejahijau.web.app",
    projectId: "simulasi-cbt-cakim-2026",
    storageBucket: "simulasi-cbt-cakim-2026.firebasestorage.app",
    messagingSenderId: "209182753461",
    appId: "1:209182753461:web:1aa2201fa7c73e581234fc",
    measurementId: "G-NDNKMSMWV2"
};

export const ADMIN_EMAILS = ["ilhamnp22@gmail.com", "inurprtma22@gmail.com"]; 
export const EDITOR_EMAILS = ["febrilliank@gmail.com", "glorifikalaw@gmail.com", "amifaveiro9@gmail.com", "brain1dead@gmail.com"];

export const app = initializeApp(firebaseConfig);

let dbInstance;
try {
    dbInstance = initializeFirestore(app, {
        localCache: persistentLocalCache({
            tabManager: persistentMultipleTabManager()
        })
    });
    console.log("✅ Offline persistence Firebase aktif (Multi-tab cache)");
} catch (e) {
    console.warn("Inisialisasi persistentLocalCache dialihkan ke fallback:", e);
    dbInstance = getFirestore(app);
    if (typeof enableIndexedDbPersistence === 'function') {
        enableIndexedDbPersistence(dbInstance).catch(err => {
            if (err.code === 'failed-precondition') {
                console.warn("Offline persistence gagal: Banyak tab terbuka sekaligus.");
            } else if (err.code === 'unimplemented') {
                console.warn("Browser tidak mendukung offline persistence IndexedDB.");
            }
        });
    }
}

export const db = dbInstance;
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();

// Expose ke global window untuk kompatibilitas modul legacy
window.db = db;
window.auth = auth;
window.provider = provider;
window.signInWithRedirect = signInWithRedirect;
window.getRedirectResult = getRedirectResult;
window.ADMIN_EMAILS = ADMIN_EMAILS;
window.EDITOR_EMAILS = EDITOR_EMAILS;

export { 
    collection, addDoc, query, where, orderBy, limit, getDocs, deleteDoc, writeBatch, doc, getDoc, updateDoc, setDoc, onSnapshot, arrayUnion, deleteField,
    signInWithPopup, signInWithRedirect, getRedirectResult, GoogleAuthProvider, signOut, onAuthStateChanged, updateProfile
};
