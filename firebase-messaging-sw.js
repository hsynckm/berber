
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyC2CiuFIIc0mZKafdhFmGK9j_gN7Zoiq5k",
  authDomain: "berber-randevu-7b86d.firebaseapp.com",
  databaseURL: "https://berber-randevu-7b86d-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "berber-randevu-7b86d",
  storageBucket: "berber-randevu-7b86d.firebasestorage.app",
  messagingSenderId: "938564987294",
  appId: "1:938564987294:web:9a180f7b88a4132a8cce8f"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "Berber Randevu";
  const options = {
    body: payload.notification?.body || "",
    icon: "https://cdn-icons-png.flaticon.com/512/1864/1864470.png"
  };
  self.registration.showNotification(title, options);
});
