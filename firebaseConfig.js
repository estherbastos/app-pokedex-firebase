import { initializeApp } from 'firebase/app';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: 'AIzaSyBLMn7BtSKCVAP44TBiFw49bs_L2Lz1zr8',
  authDomain: 'app-mobile-ceub.firebaseapp.com',
  projectId: 'app-mobile-ceub',
  storageBucket: 'app-mobile-ceub.firebasestorage.app',
  messagingSenderId: '216747835496',
  appId: '1:216747835496:web:f38e09c55e21230d93bbdd',
};

const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});
export const db = getFirestore(app);