
// src/services/aboutService.js
import { db } from "./firebase";
import { doc, getDoc, updateDoc } from "firebase/firestore";

const aboutDocRef = doc(db, "about", "main");

export async function fetchAbout() {
  try {
    const docSnap = await getDoc(aboutDocRef);
    return docSnap.exists() ? docSnap.data() : null;
  } catch (error) {
    console.error("fetchAbout error:", error);
    return null;
  }
}

export async function updateAbout(data) {
  try {
    await updateDoc(aboutDocRef, data);
  } catch (error) {
    console.error("updateAbout error:", error);
  }
}
