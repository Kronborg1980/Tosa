/* Firebase til login og synkronisering af fremskridt.
   Indsæt konfigurationen fra Firebase Console → Projektindstillinger → Dine apps → Web-app.
   Disse værdier er offentlige (de beskyttes af Firestore-reglerne i firestore.rules). */
window.TOSA_FIREBASE = null;
/* Eksempel:
window.TOSA_FIREBASE = {
  apiKey: "...",
  authDomain: "tosa-xxxxx.firebaseapp.com",
  projectId: "tosa-xxxxx",
  storageBucket: "tosa-xxxxx.firebasestorage.app",
  messagingSenderId: "...",
  appId: "..."
};
*/
window.TOSA_APPLE_LOGIN = false; /* sæt til true, når "Sign in with Apple" er sat op i Firebase (kræver Apple Developer-konto) */
