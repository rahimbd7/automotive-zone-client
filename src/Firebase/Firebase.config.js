// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDI2ebmSdPxBGsPoOyKFN2q-ShtcW0_7EE",
  authDomain: "automotive-zone-415211.firebaseapp.com",
  projectId: "automotive-zone-415211",
  storageBucket: "automotive-zone-415211.appspot.com",
  messagingSenderId: "778191373224",
  appId: "1:778191373224:web:fbff914f396a0c930c539d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)