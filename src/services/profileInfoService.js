import { db } from "./firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";

const profileInfoDocRef = doc(db, "profileInfo", "main");

export async function fetchProfileInfo() {
  try {
    const docSnap = await getDoc(profileInfoDocRef);
    return docSnap.exists() ? docSnap.data() : null;
  } catch (error) {
    console.error("fetchProfileInfo error:", error);
    return null;
  }
}

export async function updateProfileInfo(data) {
  try {
    await updateDoc(profileInfoDocRef, data);
  } catch (error) {
    console.error("updateProfileInfo error:", error);
  }
}
