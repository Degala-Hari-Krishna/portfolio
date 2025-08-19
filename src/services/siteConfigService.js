import { db } from "./firebase";
import { doc, getDoc, updateDoc, setDoc } from "firebase/firestore";

const siteConfigDocRef = doc(db, "siteConfig", "main");

/**
 * Fetch the entire site configuration document.
 * Returns null if not found or on error.
 */
export async function fetchSiteConfig() {
  try {
    const docSnap = await getDoc(siteConfigDocRef);
    return docSnap.exists() ? docSnap.data() : null;
  } catch (error) {
    console.error("fetchSiteConfig error:", error);
    return null;
  }
}

/**
 * Update site configuration with partial or full data.
 * Use carefully as this merges data with existing document.
 */
export async function updateSiteConfig(data) {
  try {
    await updateDoc(siteConfigDocRef, data);
  } catch (error) {
    console.error("updateSiteConfig error:", error);
  }
}

/**
 * Set (overwrite) the site configuration document.
 * Useful for initial seeding or full config update.
 */
export async function setSiteConfig(data) {
  try {
    await setDoc(siteConfigDocRef, data, { merge: true });
  } catch (error) {
    console.error("setSiteConfig error:", error);
  }
}
