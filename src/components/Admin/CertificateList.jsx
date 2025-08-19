// src/components/Admin/CertificateList.jsx
import React, { useEffect, useState } from "react";
import {
  fetchCertificates,
  deleteCertificate,
} from "../../services/certificateService";
import CertificateForm from "./CertificateForm";
import LoadingSpinner from "./LoadingSpinner";
import { FiEye, FiEdit, FiTrash2 } from "react-icons/fi";

export default function CertificateList() {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingCertificate, setEditingCertificate] = useState(null);

  const loadCertificates = async () => {
    setLoading(true);
    try {
      const data = await fetchCertificates();
      setCertificates(data);
    } catch (error) {
      console.error("Error fetching certificates:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadCertificates();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this certificate?"))
      return;

    try {
      await deleteCertificate(id);
      setCertificates(certificates.filter((c) => c.id !== id));
    } catch (error) {
      console.error("Failed to delete certificate:", error);
      alert("Failed to delete certificate. Please try again.");
    }
  };

  const handleEdit = (certificate) => {
    setEditingCertificate(certificate);
  };

  const handleFormClose = () => {
    setEditingCertificate(null);
  };

  const handleFormSuccess = () => {
    loadCertificates();
    setEditingCertificate(null);
  };

  return (
    <div className="max-w-full overflow-x-auto">
      <h2 className="text-3xl font-semibold mb-6 text-gray-900">
        Certificates
      </h2>
      <button
        onClick={() => setEditingCertificate({})}
        className="mb-6 px-6 py-3 bg-cyan-600 text-white font-semibold rounded-lg shadow hover:bg-cyan-700 transition"
      >
        Add New Certificate
      </button>

      {editingCertificate && (
        <CertificateForm
          certificate={editingCertificate}
          onClose={handleFormClose}
          onSuccess={handleFormSuccess}
        />
      )}

      {loading ? (
        <LoadingSpinner message="Loading Certificates..." />
      ) : certificates.length === 0 ? (
        <p className="text-center text-gray-600 italic">
          No certificates found.
        </p>
      ) : (
        <table className="min-w-[800px] w-full border-collapse bg-white rounded-lg shadow">
          <thead className="bg-gray-100 text-gray-700 border-b border-gray-300">
            <tr>
              <th className="p-3 text-left font-semibold">Title</th>
              <th className="p-3 text-left font-semibold">Issuer</th>
              <th className="p-3 text-center font-semibold w-32">Date</th>
              <th className="p-3 text-center font-semibold w-28">Actions</th>
            </tr>
          </thead>
          <tbody>
            {certificates.map((cert) => (
              <tr
                key={cert.id}
                className="hover:bg-gray-50 cursor-default border-b border-gray-200 last:border-none"
              >
                <td className="p-3 align-middle">{cert.title}</td>
                <td className="p-3 align-middle">{cert.issuer}</td>
                <td className="p-3 align-middle text-center">
                  {cert.date ? (
                    typeof cert.date === "string" ? (
                      cert.date
                    ) : cert.date.seconds ? (
                      new Date(cert.date.seconds * 1000).toLocaleDateString()
                    ) : (
                      ""
                    )
                  ) : cert.timestamp && cert.timestamp.seconds ? (
                    new Date(cert.timestamp.seconds * 1000).toLocaleDateString()
                  ) : (
                    <span className="text-gray-400 italic">N/A</span>
                  )}
                </td>
                <td className="p-3 flex items-center justify-center space-x-4">
                  {cert.link || cert.image ? (
                    <a
                      href={cert.link || cert.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={
                        cert.link
                          ? "View Certificate Link"
                          : "View Certificate Image"
                      }
                      className="text-cyan-600 hover:text-cyan-800 transition"
                    >
                      <FiEye size={20} />
                    </a>
                  ) : (
                    <span
                      className="text-gray-400 italic"
                      title="No link or image available"
                    >
                      —
                    </span>
                  )}
                  <button
                    onClick={() => handleEdit(cert)}
                    title="Edit Certificate"
                    className="text-yellow-500 hover:text-yellow-600 transition"
                  >
                    <FiEdit size={20} />
                  </button>
                  <button
                    onClick={() => handleDelete(cert.id)}
                    title="Delete Certificate"
                    className="text-red-600 hover:text-red-700 transition"
                  >
                    <FiTrash2 size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
