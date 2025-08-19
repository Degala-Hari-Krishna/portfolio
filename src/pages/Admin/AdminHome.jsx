// src/components/Admin/AdminHome.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FaProjectDiagram, FaCertificate, FaUserCog, FaUsersCog } from "react-icons/fa";

export default function AdminHome() {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <h1 className="text-4xl font-extrabold mb-8 text-gray-900">Admin Dashboard</h1>
      <p className="mb-12 text-lg text-gray-700 max-w-3xl">
        Manage your portfolio content easily. Use the links below to add, update, or remove information from your portfolio.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <Link
          to="/admin/projects"
          className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition border border-gray-200"
        >
          <FaProjectDiagram className="text-cyan-600 text-5xl mb-4" />
          <h2 className="text-2xl font-semibold mb-2">Projects</h2>
          <p className="text-center text-gray-600">Add, delete, or view all projects showcased in your portfolio.</p>
        </Link>

        <Link
          to="/admin/certificates"
          className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition border border-gray-200"
        >
          <FaCertificate className="text-cyan-600 text-5xl mb-4" />
          <h2 className="text-2xl font-semibold mb-2">Certificates</h2>
          <p className="text-center text-gray-600">Add, delete, or view all your certificates and qualifications.</p>
        </Link>

        <Link
          to="/admin/siteConfig"
          className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition border border-gray-200"
        >
          <FaUserCog className="text-cyan-600 text-5xl mb-4" />
          <h2 className="text-2xl font-semibold mb-2">Site Settings</h2>
          <p className="text-center text-gray-600">
            Manage About, Contact, and Social Links in one consolidated place.
          </p>
        </Link>

        <Link
          to="/admin/skills"
          className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition border border-gray-200"
        >
          <FaUsersCog className="text-cyan-600 text-5xl mb-4" />
          <h2 className="text-2xl font-semibold mb-2">Skills</h2>
          <p className="text-center text-gray-600">Add, delete, or view all skills you want to highlight.</p>
        </Link>
      </div>
    </div>
  );
}
