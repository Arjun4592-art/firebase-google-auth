// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app'
import { getAnalytics } from 'firebase/analytics'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyBYKxgSctG13oWTmBVhMsejN4oX_1jF97Q',
  authDomain: 'private-routes-2d03d.firebaseapp.com',
  projectId: 'private-routes-2d03d',
  storageBucket: 'private-routes-2d03d.firebasestorage.app',
  messagingSenderId: '449397877087',
  appId: '1:449397877087:web:107cf14a761e677cf06eea',
  measurementId: 'G-RQSBBWH7DN',
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const analytics = getAnalytics(app)
export const auth = getAuth(app)
export const db = getFirestore(app)
