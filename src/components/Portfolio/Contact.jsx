// src/components/Portfolio/Contact.jsx
import React, { useContext, useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";
import { AppContext } from "../../context/AppContext";

const Contact = () => {
  const { siteConfig } = useContext(AppContext) || {};

  const contact = {
    email: siteConfig?.email || "harikrishna69322@gmail.com",
    phone: siteConfig?.phone || "+91 63098 41810",
    location: siteConfig?.location || "Guntur, AP",
  };

  // Use either socialLinks or socials key based on your Firestore
  const socials = siteConfig?.socialLinks || {
    github: "https://github.com/Degala-Hari-Krishna",
    linkedin: "https://www.linkedin.com/in/degala-hari-krishna-6430b526a",
    twitter: "https://twitter.com/",
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent! (Backend will be connected later)");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="w-full py-14 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Get in <span className="text-cyan-600">Touch</span>
          </h2>
          <p className="text-gray-600 mt-2 text-base">
            I’d love to connect! Reach me directly or drop a quick message below.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Contact Details */}
          <motion.div
            className="shadow-md rounded-xl bg-white p-6 space-y-4"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Contact Information</h3>

            <div className="flex items-center space-x-3">
              <FaEnvelope className="text-cyan-600 text-lg" />
              <span className="text-gray-700 text-sm md:text-base">{contact.email}</span>
            </div>
            <div className="flex items-center space-x-3">
              <FaPhone className="text-cyan-600 text-lg" />
              <span className="text-gray-700 text-sm md:text-base">{contact.phone}</span>
            </div>
            <div className="flex items-center space-x-3">
              <FaMapMarkerAlt className="text-cyan-600 text-lg" />
              <span className="text-gray-700 text-sm md:text-base">{contact.location}</span>
            </div>

            {/* Social Links */}
            <div className="flex space-x-5 mt-4">
              <a href={socials.linkedin} target="_blank" rel="noreferrer" className="text-gray-600 hover:text-cyan-600 text-xl">
                <FaLinkedin />
              </a>
              <a href={socials.github} target="_blank" rel="noreferrer" className="text-gray-600 hover:text-cyan-600 text-xl">
                <FaGithub />
              </a>
              <a href={socials.twitter} target="_blank" rel="noreferrer" className="text-gray-600 hover:text-cyan-600 text-xl">
                <FaTwitter />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            className="bg-white shadow-md rounded-xl p-6 space-y-4"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Quick Message</h3>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 bg-gray-50 text-gray-700 focus:ring-2 focus:ring-cyan-600 text-sm"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 bg-gray-50 text-gray-700 focus:ring-2 focus:ring-cyan-600 text-sm"
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              rows="3"
              className="w-full border rounded-lg px-3 py-2 bg-gray-50 text-gray-700 focus:ring-2 focus:ring-cyan-600 resize-none text-sm"
              required
            />

            <button
              type="submit"
              className="w-full py-2 bg-cyan-600 text-white font-medium rounded-lg hover:bg-cyan-700 transition duration-300 text-sm"
            >
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
