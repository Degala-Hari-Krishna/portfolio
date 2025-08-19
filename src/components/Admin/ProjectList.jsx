// src/components/Admin/ProjectList.jsx
import React, { useEffect, useState } from "react";
import {
  fetchProjects,
  deleteProject,
} from "../../services/projectService";
import ProjectForm from "./ProjectForm";
import LoadingSpinner from "./LoadingSpinner";
import { FiEye, FiEdit, FiTrash2, FiExternalLink } from "react-icons/fi";

export default function ProjectList() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingProject, setEditingProject] = useState(null);

  const loadProjects = async () => {
    setLoading(true);
    try {
      const data = await fetchProjects();
      setProjects(data);
    } catch (error) {
      console.error("Error fetching projects:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;

    try {
      await deleteProject(id);
      setProjects(projects.filter((p) => p.id !== id));
    } catch (error) {
      console.error("Failed to delete project:", error);
      alert("Failed to delete project. Please try again.");
    }
  };

  const handleEdit = (project) => {
    setEditingProject(project);
  };

  const handleFormClose = () => {
    setEditingProject(null);
  };

  const handleFormSuccess = () => {
    loadProjects();
    setEditingProject(null);
  };

  return (
    <div className="max-w-full overflow-x-auto">
      <h2 className="text-3xl font-semibold mb-6 text-gray-900">Projects</h2>
      <button
        onClick={() => setEditingProject({})}
        className="mb-6 px-6 py-3 bg-cyan-600 text-white font-semibold rounded-lg shadow hover:bg-cyan-700 transition"
      >
        Add New Project
      </button>

      {editingProject && (
        <ProjectForm
          project={editingProject}
          onClose={handleFormClose}
          onSuccess={handleFormSuccess}
        />
      )}

      {loading ? (
        <LoadingSpinner message="Loading projects..." />
      ) : projects.length === 0 ? (
        <p className="text-center text-gray-600 italic">No projects found.</p>
      ) : (
        <table className="min-w-[900px] w-full border-collapse bg-white rounded-lg shadow">
          <thead className="bg-gray-100 text-gray-700 border-b border-gray-300">
            <tr>
              <th className="p-3 text-left font-semibold">Title</th>
              <th className="p-3 text-left font-semibold">Description</th>
              <th className="p-3 text-left font-semibold">Tech Stack</th>
              <th className="p-3 text-center font-semibold w-24">Demo</th>
              <th className="p-3 text-center font-semibold w-24">GitHub</th>
              <th className="p-3 text-center font-semibold w-20">Image</th>
              <th className="p-3 text-center font-semibold w-28">Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr
                key={project.id}
                className="hover:bg-gray-50 cursor-default border-b border-gray-200 last:border-none"
              >
                <td className="p-3 align-middle">{project.title}</td>
                <td className="p-3 align-middle text-gray-700">{project.description}</td>
                <td className="p-3 align-middle">
                  {(project.tech || []).join(", ")}
                </td>
                <td className="p-3 align-middle text-center">
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View Demo"
                      className="text-cyan-600 hover:text-cyan-800 transition inline-flex items-center gap-1 justify-center"
                    >
                      Visit <FiExternalLink size={16} />
                    </a>
                  ) : (
                    <span className="text-gray-400 italic">N/A</span>
                  )}
                </td>
                <td className="p-3 align-middle text-center">
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View GitHub Repo"
                      className="text-cyan-600 hover:text-cyan-800 transition inline-flex items-center gap-1 justify-center"
                    >
                      GitHub <FiExternalLink size={16} />
                    </a>
                  ) : (
                    <span className="text-gray-400 italic">N/A</span>
                  )}
                </td>
                <td className="p-3 align-middle text-center">
                  {project.image ? (
                    <a
                      href={project.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View Image"
                      className="text-cyan-600 hover:text-cyan-800 transition inline-flex justify-center"
                    >
                      <FiEye size={20} />
                    </a>
                  ) : (
                    <span className="text-gray-400 italic">No Image</span>
                  )}
                </td>
                <td className="p-3 flex items-center justify-center space-x-4">
                  <button
                    onClick={() => handleEdit(project)}
                    title="Edit Project"
                    className="text-yellow-500 hover:text-yellow-600 transition"
                  >
                    <FiEdit size={20} />
                  </button>

                  <button
                    onClick={() => handleDelete(project.id)}
                    title="Delete Project"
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
