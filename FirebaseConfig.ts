// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence} from "firebase/auth";
import  ReactNativeAsyncStorage  from "@react-native-async-storage/async-storage";
import { getDatabase } from "firebase/database";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDoMPr-YDsanI2yjtte0OBvwP8nTwpa6oU",
  authDomain: "rn-pdm-a3e16.firebaseapp.com",
  projectId: "rn-pdm-a3e16",
  storageBucket: "rn-pdm-a3e16.firebasestorage.app",
  messagingSenderId: "130989311370",
  appId: "1:130989311370:web:5d419c44f120e05e85b473"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});
export const database = getDatabase(app);
