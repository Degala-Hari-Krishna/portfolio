// src/components/Admin/SiteConfigEdit.jsx
import React, { useEffect, useState } from "react";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../../services/firebase";
import { uploadFile } from "../../services/storageService";
import LoadingSpinner from "./LoadingSpinner";

export default function SiteConfigEdit() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingProfile, setUploadingProfile] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);

  useEffect(() => {
    async function fetchSiteConfig() {
      const docRef = doc(db, "siteConfig", "main");
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) setData(docSnap.data());
      setLoading(false);
    }
    fetchSiteConfig();
  }, []);

  // Change handlers ...

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSocialChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [name]: value },
    }));
  };

  const handleTaglinesChange = (e) => {
    const taglinesArr = e.target.value
      .split(",")
      .map((str) => str.trim())
      .filter(Boolean);
    setData((prev) => ({ ...prev, taglines: taglinesArr }));
  };

  // Upload handlers ...

  const handleProfileImgUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      setUploadingProfile(true);
      const url = await uploadFile(file, "profile");
      setData((prev) => ({ ...prev, profileImg: url }));
    } catch (error) {
      alert("Profile image upload failed: " + error.message);
    } finally {
      setUploadingProfile(false);
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      setUploadingResume(true);
      const url = await uploadFile(file, "resumes");
      setData((prev) => ({ ...prev, resumeUrl: url }));
    } catch (error) {
      alert("Resume upload failed: " + error.message);
    } finally {
      setUploadingResume(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const docRef = doc(db, "siteConfig", "main");
      await updateDoc(docRef, data);
      alert("Site configuration saved!");
    } catch (error) {
      console.error(error);
      alert("Error saving site configuration");
    }
    setSaving(false);
  };

  if (loading) return <LoadingSpinner message="Your info is loading..." />;
  if (!data) return <p>No data found</p>;

  return (
    <div className="min-w-4xl mx-auto p-8 bg-white rounded-xl shadow-lg">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-900">Edit Site Settings</h1>

      {/* About & Contact Section */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold border-b pb-2">About & Contact</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <label className="flex flex-col">
            Full Name
            <input
              type="text"
              name="fullName"
              value={data.fullName || ""}
              onChange={handleChange}
              className="mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-600"
            />
          </label>

          <label className="flex flex-col">
            Email
            <input
              type="email"
              name="email"
              value={data.email || ""}
              onChange={handleChange}
              className="mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-600"
            />
          </label>

          <label className="flex flex-col">
            Phone
            <input
              type="text"
              name="phone"
              value={data.phone || ""}
              onChange={handleChange}
              className="mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-600"
            />
          </label>

          <label className="flex flex-col">
            Location
            <input
              type="text"
              name="location"
              value={data.location || ""}
              onChange={handleChange}
              className="mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-600"
            />
          </label>
        </div>

        <label className="flex flex-col">
          Footer Description
          <textarea
            name="footerDescription"
            value={data.footerDescription || ""}
            onChange={handleChange}
            rows="4"
            className="mt-2 p-3 border border-gray-300 rounded-md resize-y focus:outline-none focus:ring-2 focus:ring-cyan-600"
          />
        </label>

        <label className="flex flex-col">
          Taglines (comma separated)
          <input
            type="text"
            name="taglines"
            value={Array.isArray(data.taglines) ? data.taglines.join(", ") : ""}
            onChange={handleTaglinesChange}
            className="mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-600"
          />
        </label>
      </section>

      {/* Social Links Section */}
      <section className="mt-10 space-y-6">
        <h2 className="text-2xl font-semibold border-b pb-2">Social Links</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <label className="flex flex-col">
            GitHub URL
            <input
              type="url"
              name="github"
              value={data.socialLinks?.github || ""}
              onChange={handleSocialChange}
              placeholder="https://github.com/username"
              className="mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-600"
            />
          </label>

          <label className="flex flex-col">
            LinkedIn URL
            <input
              type="url"
              name="linkedin"
              value={data.socialLinks?.linkedin || ""}
              onChange={handleSocialChange}
              placeholder="https://linkedin.com/in/username"
              className="mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-600"
            />
          </label>

          <label className="flex flex-col">
            Twitter URL
            <input
              type="url"
              name="twitter"
              value={data.socialLinks?.twitter || ""}
              onChange={handleSocialChange}
              placeholder="https://twitter.com/username"
              className="mt-2 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cyan-600"
            />
          </label>
        </div>
      </section>

      {/* Profile & Resume Upload Section */}
      <section className="mt-10 space-y-4">
        <h2 className="text-2xl font-semibold border-b pb-2">Profile & Resume</h2>

        <div>
          <label className="block font-medium mb-1">Upload Profile Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleProfileImgUpload}
            className="w-full"
          />
          {uploadingProfile && <p className="text-cyan-600 mt-2">Uploading profile image...</p>}
          {data.profileImg && (
            <img
              src={data.profileImg}
              alt="Profile"
              className="w-28 h-28 rounded-full mt-4 object-cover shadow"
            />
          )}
        </div>

        <div>
          <label className="block font-medium mb-1">Upload Resume (PDF)</label>
          <input
            type="file"
            accept="application/pdf"
            onChange={handleResumeUpload}
            className="w-full"
          />
          {uploadingResume && <p className="text-cyan-600 mt-2">Uploading resume...</p>}
          {data.resumeUrl && (
            <a
              href={data.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-cyan-700 underline"
            >
              View uploaded resume
            </a>
          )}
        </div>
      </section>

      <button
        onClick={handleSave}
        disabled={saving || uploadingProfile || uploadingResume}
        className="mt-12 w-full py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition disabled:opacity-50 font-semibold text-lg"
      >
        {saving ? "Saving..." : "Save Settings"}
      </button>
    </div>
  );
}
