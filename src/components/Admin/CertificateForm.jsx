import React, { useEffect, useState } from "react";
import {
  addCertificate,
  updateCertificate,
} from "../../services/certificateService";
import ConfirmDialog from "./ConfirmDialog";
import { uploadFile } from "../../services/storageService";

export default function CertificateForm({ certificate = {}, onClose, onSuccess }) {
  const [title, setTitle] = useState("");
  const [issuer, setIssuer] = useState("");
  const [link, setLink] = useState("");
  const [image, setImage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [date, setDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  useEffect(() => {
    setTitle(certificate.title || "");
    setIssuer(certificate.issuer || "");
    setLink(certificate.link || "");
    setImage(certificate.image || "");
    setDate(
      certificate.timestamp
        ? new Date(certificate.timestamp.seconds * 1000).toISOString().slice(0, 10)
        : ""
    );
  }, [certificate]);

  const validateForm = () => {
    if (!title.trim() || !issuer.trim() || !date) {
      setError("Title, Issuer, and Date are required.");
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!validateForm()) return;
    setIsConfirmOpen(true);
  };

  const handleConfirm = async () => {
    setIsConfirmOpen(false);
    setLoading(true);
    setError("");

    const timestamp = new Date(date);

    try {
      const data = {
        title: title.trim(),
        issuer: issuer.trim(),
        link: link.trim(),
        image: image.trim(),
        timestamp,
      };
      if (certificate.id) {
        await updateCertificate(certificate.id, data);
      } else {
        await addCertificate(data);
      }
      onSuccess();
    } catch (err) {
      setError("Failed to save certificate.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      const url = await uploadFile(file, "certificates");
      setImage(url);
    } catch (err) {
      setError("Image upload failed.");
      console.error(err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-md max-h-full overflow-y-auto">
        <form onSubmit={handleSubmit} aria-label={certificate.id ? "Edit Certificate Form" : "Add Certificate Form"}>
          <h3 className="text-xl font-semibold mb-4">{certificate.id ? "Edit Certificate" : "Add New Certificate"}</h3>

          {error && <p className="text-red-600 mb-4">{error}</p>}

          <label className="block mb-4">
            Title
            <input
              type="text"
              className="w-full border border-gray-300 rounded p-2 mt-1"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={loading}
              required
            />
          </label>

          <label className="block mb-4">
            Issuer
            <input
              type="text"
              className="w-full border border-gray-300 rounded p-2 mt-1"
              value={issuer}
              onChange={(e) => setIssuer(e.target.value)}
              disabled={loading}
              required
            />
          </label>

          <label className="block mb-4">
            Certificate Link (optional)
            <input
              type="url"
              placeholder="https://example.com/your-certificate"
              className="w-full border border-gray-300 rounded p-2 mt-1"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              disabled={loading}
            />
          </label>

          <label className="block mb-4">
            Certificate Image
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              disabled={uploading || loading}
              className="mt-1"
            />
            {uploading && <p className="text-sm text-gray-500 mt-1">Uploading image...</p>}
            {image && (
              <img src={image} alt="Certificate Preview" className="mt-3 max-w-xs max-h-40 rounded shadow" />
            )}
          </label>

          <label className="block mb-6">
            Date Obtained
            <input
              type="date"
              className="w-full border border-gray-300 rounded p-2 mt-1"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              disabled={loading}
              required
            />
          </label>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={loading || uploading}
              className="px-4 py-2 rounded border border-gray-300 hover:bg-gray-100 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || uploading}
              className="px-4 py-2 bg-cyan-600 text-white rounded hover:bg-cyan-700 transition"
            >
              {loading ? (certificate.id ? "Saving..." : "Adding...") : (certificate.id ? "Save" : "Add")}
            </button>
          </div>
        </form>

        <ConfirmDialog
          open={isConfirmOpen}
          title="Confirm Save"
          message="Are you sure you want to save changes to this certificate?"
          confirmLabel="Yes, Save"
          cancelLabel="Cancel"
          onConfirm={handleConfirm}
          onCancel={() => setIsConfirmOpen(false)}
        />
      </div>
    </div>
  );
}
