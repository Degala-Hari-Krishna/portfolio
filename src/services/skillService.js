
// src/services/skillService.js
import { db } from "./firebase";
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from "firebase/firestore";

const skillsCollection = collection(db, "skills");

export async function fetchSkills() {
  try {
    const snapshot = await getDocs(skillsCollection);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("fetchSkills error:", error);
    return [];
  }
}

export async function addSkill(data) {
  try {
    return await addDoc(skillsCollection, { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
  } catch (error) {
    console.error("addSkill error:", error);
  }
}

export async function updateSkill(id, data) {
  try {
    const skillRef = doc(db, "skills", id);
    await updateDoc(skillRef, { ...data, updatedAt: serverTimestamp() });
  } catch (error) {
    console.error("updateSkill error:", error);
  }
}

export async function deleteSkill(id) {
  try {
    const skillRef = doc(db, "skills", id);
    await deleteDoc(skillRef);
  } catch (error) {
    console.error("deleteSkill error:", error);
  }
}

