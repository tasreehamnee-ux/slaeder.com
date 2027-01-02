// Shared Firebase configuration and SDK initialization (Compat SDK - works on localhost and GitHub Pages)
window.FIREBASE_APP_CONFIG = {
  apiKey: "AIzaSyB5El1g2EiSuVEProkFfn4Q-NZGu4Q1USs",
  authDomain: "myimageslider.firebaseapp.com",
  databaseURL: "https://myimageslider-default-rtdb.firebaseio.com",
  projectId: "myimageslider",
  storageBucket: "myimageslider.firebasestorage.app",
  messagingSenderId: "200186418106",
  appId: "1:200186418106:web:71c8774d5f4e4637308383"
};

if (!firebase.apps.length) {
  firebase.initializeApp(window.FIREBASE_APP_CONFIG);
}

window.SLIDES_PATH = "slides";
window.FORMS_PATH = "forms";
window.DEPTS_PATH = "departments";
window.SERVICES_PATH = "services";
window.SETTINGS_PATH = "settings/slider";
window.CONTACT_PATH = "settings/contact";
window.HOME_PATH = "settings/home";
window.THEME_PATH = "settings/theme";
window.META_PATH = "settings/meta";
window.rtdb = firebase.database();
window.fbAuth = firebase.auth();
window.fbStorage = firebase.storage();
