
// src/services/projectService.js
import { db } from "./firebase";
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, serverTimestamp, query, orderBy } from "firebase/firestore";

const projectsCollection = collection(db, "projects");

export async function fetchProjects() {
  try {
    const q = query(projectsCollection, orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("fetchProjects error:", error);
    return [];
  }
}

export async function addProject(data) {
  try {
    return await addDoc(projectsCollection, { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
  } catch (error) {
    console.error("addProject error:", error);
  }
}

export async function updateProject(id, data) {
  try {
    const projectRef = doc(db, "projects", id);
    await updateDoc(projectRef, { ...data, updatedAt: serverTimestamp() });
  } catch (error) {
    console.error("updateProject error:", error);
  }
}

export async function deleteProject(id) {
  try {
    const projectRef = doc(db, "projects", id);
    await deleteDoc(projectRef);
  } catch (error) {
    console.error("deleteProject error:", error);
  }
}
