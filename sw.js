// Service worker de MAYO Transport: recibe los avisos (Firebase) y mantiene la app instalable
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({
  apiKey: "AIzaSyA_Xr1PuP9zbI3MK7JrR7I-lb3UMmvc2SA",
  authDomain: "mayo-transport.firebaseapp.com",
  projectId: "mayo-transport",
  storageBucket: "mayo-transport.firebasestorage.app",
  messagingSenderId: "467067685933",
  appId: "1:467067685933:web:f4679aa036df946465bca4"
});
firebase.messaging();   // los avisos con título y texto los muestra Firebase; al tocarlos abre la app

self.addEventListener('install', function (e) { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  e.respondWith(fetch(e.request).catch(function () { return new Response('Sin conexión', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }); }));
});
