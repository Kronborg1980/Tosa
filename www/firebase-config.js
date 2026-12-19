/* Firebase til login og synkronisering af fremskridt.
   Indsæt konfigurationen fra Firebase Console → Projektindstillinger → Dine apps → Web-app.
   Disse værdier er offentlige (de beskyttes af Firestore-reglerne i firestore.rules). */
window.TOSA_FIREBASE = {
  apiKey: "AIzaSyAxYI2tLNGH_ND9aS9oOZOXRppnsY7AYk4",
  authDomain: "tosa-53bb9.firebaseapp.com",
  projectId: "tosa-53bb9",
  storageBucket: "tosa-53bb9.firebasestorage.app",
  messagingSenderId: "959433484707",
  appId: "1:959433484707:web:8a57ac8a89498d67901216"
};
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

/* Push-notitser til ledere via den gratis app "ntfy" (ntfy.sh). Abonnér på dette emne i appen. */
window.TOSA_NTFY = "tosa-staff-e02b0885cf1d";
/* Ejer af admin-siden (kan tilføje andre ledere). */
window.TOSA_OWNER = "kronborgnielsen@gmail.com";
