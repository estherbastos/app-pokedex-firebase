import { doc, setDoc, getDoc, updateDoc, arrayUnion, arrayRemove } from "firebase/firestore";
import { db } from "../../firebaseConfig";

const ref = (uid) => doc(db, "users", uid);

export const createProfile = (uid, data) =>
  setDoc(ref(uid), { ...data, favorites: [] }, { merge: true });

export async function getProfile(uid) {
  const snap = await getDoc(ref(uid));
  return snap.exists() ? snap.data() : null;
}

export const updateProfile = (uid, data) => updateDoc(ref(uid), data);

export const setFavorite = (uid, postId, add) =>
  updateDoc(ref(uid), { favorites: add ? arrayUnion(postId) : arrayRemove(postId) });
