import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyCAOGOZwf5ebrNAKjYNxGCqOKU-hHeGJaY",
  authDomain: "react-project-595c0.firebaseapp.com",
  databaseURL: "https://react-project-595c0-default-rtdb.firebaseio.com",
  projectId: "react-project-595c0",
  storageBucket: "react-project-595c0.appspot.com", // ✅ Fixed here!
  messagingSenderId: "242399710967",
  appId: "1:242399710967:web:7e19097ef3db580f2e0df2"
};

export const app = initializeApp(firebaseConfig);

