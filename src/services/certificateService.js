
// src/services/certificateService.js
import { db } from "./firebase";
import { collection, getDocs, addDoc, updateDoc, deleteDoc, doc, serverTimestamp } from "firebase/firestore";

const certificatesCollection = collection(db, "certificates");

export async function fetchCertificates() {
  try {
    const snapshot = await getDocs(certificatesCollection);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("fetchCertificates error:", error);
    return [];
  }
}

export async function addCertificate(data) {
  try {
    return await addDoc(certificatesCollection, {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("addCertificate error:", error);
  }
}

export async function updateCertificate(id, data) {
  try {
    const certRef = doc(db, "certificates", id);
    await updateDoc(certRef, { ...data, updatedAt: serverTimestamp() });
  } catch (error) {
    console.error("updateCertificate error:", error);
  }
}

export async function deleteCertificate(id) {
  try {
    const certRef = doc(db, "certificates", id);
    await deleteDoc(certRef);
  } catch (error) {
    console.error("deleteCertificate error:", error);
  }
}
