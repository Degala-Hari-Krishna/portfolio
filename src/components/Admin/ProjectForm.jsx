import React, { useEffect, useState } from "react";
import { addProject, updateProject } from "../../services/projectService";
import { uploadFile } from "../../services/storageService";

export default function ProjectForm({ project = {}, onClose, onSuccess }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [github, setGithub] = useState("");
  const [demo, setDemo] = useState("");
  const [image, setImage] = useState("");
  const [techInput, setTechInput] = useState("");
  const [tech, setTech] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setTitle(project.title || "");
    setDescription(project.description || "");
    setGithub(project.github || "");
    setDemo(project.demo || "");
    setImage(project.image || "");
    setTech(project.tech || []);
    setTechInput("");
  }, [project]);

  const addTechTag = () => {
    const trimmed = techInput.trim();
    if (trimmed && !tech.includes(trimmed)) {
      setTech([...tech, trimmed]);
      setTechInput("");
    }
  };

  const removeTechTag = (tag) => {
    setTech(tech.filter((t) => t !== tag));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!title.trim() || !description.trim()) {
      setError("Title and description are required.");
      return;
    }

    setLoading(true);

    const data = {
      title: title.trim(),
      description: description.trim(),
      github: github.trim(),
      demo: demo.trim(),
      image: image.trim(),
      tech,
    };

    try {
      if (project.id) {
        await updateProject(project.id, data);
      } else {
        await addProject(data);
      }
      onSuccess();
    } catch (err) {
      setError("Failed to save project.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white p-6 rounded shadow-md w-full max-w-lg max-h-full overflow-y-auto">
        <form onSubmit={handleSubmit} aria-label={project.id ? "Edit Project Form" : "Add Project Form"}>
          <h3 className="text-xl font-semibold mb-4">{project.id ? "Edit Project" : "Add New Project"}</h3>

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
            Description
            <textarea
              rows="4"
              className="w-full border border-gray-300 rounded p-2 mt-1"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={loading}
              required
            />
          </label>

          <label className="block mb-4">
            GitHub URL
            <input
              type="url"
              placeholder="https://github.com/your-repo"
              className="w-full border border-gray-300 rounded p-2 mt-1"
              value={github}
              onChange={(e) => setGithub(e.target.value)}
              disabled={loading}
            />
          </label>

          <label className="block mb-4">
            Demo URL
            <input
              type="url"
              placeholder="https://your-live-demo.com"
              className="w-full border border-gray-300 rounded p-2 mt-1"
              value={demo}
              onChange={(e) => setDemo(e.target.value)}
              disabled={loading}
            />
          </label>

          <label className="block mb-4">
            Project Image
            <input
              type="file"
              accept="image/*"
              onChange={async (e) => {
                const file = e.target.files[0];
                if (!file) return;
                setError("");
                setLoading(true);
                try {
                  const url = await uploadFile(file, "projects");
                  setImage(url);
                } catch (err) {
                  setError("Image upload failed.");
                  console.error(err);
                } finally {
                  setLoading(false);
                }
              }}
              disabled={loading}
              className="mt-1"
            />
            {image && (
              <img
                src={image}
                alt="Project Preview"
                className="mt-3 max-w-xs max-h-40 rounded shadow"
              />
            )}
          </label>

          <label className="block mb-4">
            Technology Stack
            <div className="flex gap-2 items-center mt-1 mb-2">
              <input
                type="text"
                placeholder="Add tech tag"
                className="flex-1 border border-gray-300 rounded p-2"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                disabled={loading}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTechTag();
                  }
                }}
              />
              <button
                type="button"
                onClick={addTechTag}
                disabled={loading || !techInput.trim()}
                className="px-3 py-2 bg-cyan-600 text-white rounded hover:bg-cyan-700 transition"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {tech.map((tag) => (
                <div
                  key={tag}
                  className="flex items-center gap-1 bg-cyan-100 text-cyan-800 px-3 py-1 rounded-full"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => removeTechTag(tag)}
                    className="text-cyan-600 hover:text-cyan-900 font-bold"
                    aria-label={`Remove ${tag}`}
                  >
                    &times;
                  </button>
                </div>
              ))}
            </div>
          </label>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2 rounded border border-gray-300 hover:bg-gray-100 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-cyan-600 text-white rounded hover:bg-cyan-700 transition"
            >
              {loading ? (project.id ? "Saving..." : "Adding...") : (project.id ? "Save" : "Add")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
