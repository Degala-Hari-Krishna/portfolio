
// src/pages/Portfolio/Certificates.js
import React, { useEffect, useState } from "react";
import { fetchCertificates } from "../../services/certificateService";
import SectionHeader from "../Shared/SectionHeader";
import { FaExternalLinkAlt } from "react-icons/fa";
import { motion } from "framer-motion";

const Certificates = () => {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getCertificates = async () => {
      const data = await fetchCertificates();
      setCertificates(data);
      setLoading(false);
    };
    getCertificates();
  }, []);

  if (loading) return <div>Loading certificates...</div>;

  return (
    <section id="certificates" className="relative w-full py-16 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <SectionHeader eyebrow="Achievements" title="Certificates" center />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <img
                src={cert.image}
                alt={`Certificate - ${cert.title}`}
                className="w-full h-44 object-contain bg-gray-50"
              />
              <div className="p-5 flex flex-col h-full">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {cert.title}
                </h3>
                <p className="text-gray-600 text-sm mb-2">
                  <span className="font-medium">Issuer:</span> {cert.issuer}
                </p>
                <p className="text-gray-500 text-xs mb-3">
                  {cert.date
                    ? typeof cert.date === "string"
                      ? cert.date
                      : cert.date.toDate
                      ? cert.date.toDate().toLocaleDateString()
                      : JSON.stringify(cert.date)
                    : ""}
                </p>

                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto text-cyan-700 hover:text-cyan-900 flex items-center gap-2 text-sm"
                  >
                    <FaExternalLinkAlt /> View Certificate
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
