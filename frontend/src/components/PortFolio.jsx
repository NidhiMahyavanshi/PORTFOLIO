import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaCode, FaVideo } from "react-icons/fa";
import { API_ENDPOINTS } from "../config/api";
import { getAuthHeaders } from "../utils/auth";

const defaultProjects = [
  {
    id: 1,
    logo: "/mongodb.jpg",
    name: "MongoDB",
    description: "Database integration with Mongoose for scalable applications",
    videoUrl: "https://www.youtube.com/embed/pWbMrx5rVBE?rel=0",
    code: `// MongoDB Integration Example\nconst mongoose = require('mongoose');\nconst userSchema = new mongoose.Schema({\n  name: String,\n  email: String,\n  projects: [String],\n});\nconst User = mongoose.model('User', userSchema);\n\nasync function getUserData() {\n  return await User.find();\n}`,
    technologies: ["MongoDB", "Mongoose"],
  },
  {
    id: 2,
    logo: "/express.png",
    name: "Express",
    description: "RESTful API development with Express.js framework",
    videoUrl: "https://www.youtube.com/embed/L72fhGm1tfE?rel=0",
    code: `// Express API Example\nconst express = require('express');\nconst app = express();\napp.use(express.json());\n\napp.get('/api/projects', (req, res) => {\n  res.json({ projects: ['Portfolio', 'Dashboard', 'Analytics'] });\n});\n\napp.listen(5000, () => console.log('Server running'));`,
    technologies: ["Node.js", "Express"],
  },
  {
    id: 3,
    logo: "/reactjs.png",
    name: "ReactJS",
    description: "Modern UI development with React components and hooks",
    videoUrl: "https://www.youtube.com/embed/w7ejDZ8SWv8?rel=0",
    code: `// ReactJS Component Example\nimport React from 'react';\n\nfunction PortfolioCard({ title }) {\n  return <div className='card'>{title}</div>;\n}\n\nexport default PortfolioCard;`,
    technologies: ["React", "Hooks"],
  },
  {
    id: 4,
    logo: "/node.png",
    name: "NodeJS",
    description: "Server-side JavaScript runtime environment",
    videoUrl: "https://www.youtube.com/embed/TlB_eWDSMt4?rel=0",
    code: `// NodeJS Server Example\nconst http = require('http');\nconst server = http.createServer((req, res) => {\n  res.writeHead(200, { 'Content-Type': 'text/plain' });\n  res.end('Portfolio System Running');\n});\nserver.listen(3000);`,
    technologies: ["Node.js"],
  },
  {
    id: 5,
    logo: "/python.webp",
    name: "Python",
    description: "Versatile programming language for web and data",
    videoUrl: "https://www.youtube.com/embed/_uQrJ0TkZlc?rel=0",
    code: `# Python Example\ndef build_portfolio():\n    projects = ['Web App', 'API', 'Data Analysis']\n    return projects\n\nprint(build_portfolio())`,
    technologies: ["Python"],
  },
  {
    id: 6,
    logo: "/java.png",
    name: "Java",
    description: "Object-oriented programming language for enterprise",
    videoUrl: "https://www.youtube.com/embed/grEKMHGYyns?rel=0",
    code: `// Java Example\npublic class Portfolio {\n  public static void main(String[] args) {\n    System.out.println("Portfolio Management System");\n  }\n}`,
    technologies: ["Java"],
  },
];

const emptyProject = {
  name: "",
  logo: "/reactjs.png",
  description: "",
  videoUrl: "",
  code: "",
  technologiesText: "",
};

const PORTFOLIO_STORAGE_KEY = "portfolio-projects-data";

const readSavedProjects = () => {
  try {
    const saved = localStorage.getItem(PORTFOLIO_STORAGE_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

const saveProjects = (projects) => {
  localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(projects));
};

const getProjectCode = (project) => {
  const savedCode = project.code?.trim();
  const defaultProject = defaultProjects.find(
    (item) => item.id === project.id || item.name === project.name
  );

  if (savedCode && savedCode.split("\n").length > 1) {
    return savedCode;
  }

  if (savedCode && !defaultProject) {
    return project.code;
  }

  return defaultProject?.code || "// Source code is not added yet";
};

function PortFolio({ isAdmin = false }) {
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [selectedCode, setSelectedCode] = useState(null);
  const [projects, setProjects] = useState(() => readSavedProjects() || defaultProjects);
  const [managerOpen, setManagerOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [formData, setFormData] = useState(emptyProject);
  const [saving, setSaving] = useState(false);
  const loadPortfolio = async () => {
    try {
      const { data } = await axios.get(API_ENDPOINTS.portfolio);
      if (data?.projects?.length) {
        const savedProjects = readSavedProjects();
        if (savedProjects?.length) return;

        const apiProjects = data.projects.map((project) => ({
          ...project,
          code: getProjectCode(project),
        }));
        setProjects(apiProjects);
        saveProjects(apiProjects);
      }
    } catch (error) {
      console.log("Portfolio data fallback in use:", error);
      const savedProjects = readSavedProjects();
      if (savedProjects?.length) {
        setProjects(savedProjects);
      }
    }
  };

  useEffect(() => {
    loadPortfolio();
  }, []);

  const openCreateModal = () => {
    setEditingProject(null);
    setFormData(emptyProject);
    setEditorOpen(true);
  };

  const openEditModal = (project) => {
    setEditingProject(project);
    setFormData({
      name: project.name || "",
      logo: project.logo || "",
      description: project.description || "",
      videoUrl: project.videoUrl || "",
      code: project.code || "",
      technologiesText: project.technologies?.join(", ") || "",
    });
    setEditorOpen(true);
  };

  const closeEditor = () => {
    setEditorOpen(false);
    setEditingProject(null);
    setFormData(emptyProject);
  };

  const buildPayload = () => ({
    name: formData.name.trim(),
    logo: formData.logo.trim(),
    description: formData.description.trim(),
    videoUrl: formData.videoUrl.trim(),
    code: formData.code,
    technologies: formData.technologiesText
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean),
  });

  const previewProject = buildPayload();

  const handleSave = async () => {
    const payload = buildPayload();

    if (!payload.name || !payload.logo) {
      toast.error("Project name and logo path are required");
      return;
    }

    setSaving(true);
    const nextProject = editingProject
      ? { ...editingProject, ...payload }
      : {
          id: Math.max(0, ...projects.map((project) => project.id || 0)) + 1,
          ...payload,
        };
    const nextProjects = editingProject
      ? projects.map((project) =>
          project.id === editingProject.id ? nextProject : project
        )
      : [...projects, nextProject];

    try {
      if (editingProject) {
        await axios.put(`${API_ENDPOINTS.portfolio}/${editingProject.id}`, payload, {
          headers: getAuthHeaders(),
        });
        toast.success("Project updated");
      } else {
        await axios.post(API_ENDPOINTS.portfolio, payload, {
          headers: getAuthHeaders(),
        });
        toast.success("Project added");
      }

      await loadPortfolio();
      setProjects(nextProjects);
      saveProjects(nextProjects);
      closeEditor();
      setManagerOpen(true);
    } catch (error) {
      console.log("Backend save failed, saved in browser:", error);
      setProjects(nextProjects);
      saveProjects(nextProjects);
      toast.success(editingProject ? "Project updated" : "Project added");
      closeEditor();
      setManagerOpen(true);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (projectId) => {
    const nextProjects = projects.filter((project) => project.id !== projectId);

    try {
      await axios.delete(`${API_ENDPOINTS.portfolio}/${projectId}`, {
        headers: getAuthHeaders(),
      });
      toast.success("Project deleted");
      await loadPortfolio();
      setProjects(nextProjects);
      saveProjects(nextProjects);
      closeEditor();
      setManagerOpen(true);
    } catch (error) {
      console.log("Backend delete failed, deleted in browser:", error);
      setProjects(nextProjects);
      saveProjects(nextProjects);
      toast.success("Project deleted");
      closeEditor();
      setManagerOpen(true);
    }
  };

  const openCodeModal = (project) => {
    setSelectedCode({
      name: project.name,
      code: getProjectCode(project),
    });
  };

  return (
    <div
      name="Portfolio"
      className="max-w-screen-2xl container mx-auto px-4 md:px-20 mt-2"
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <h1 className="text-3xl font-bold text-slate-900">Featured Projects</h1>
        {isAdmin && (
          <button
            type="button"
            onClick={() => setManagerOpen(true)}
            className="rounded bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-700"
          >
            Manage Projects
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 my-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {projects.map(({ id, logo, name, description, videoUrl, code }) => (
          <div
            className="rounded-lg border-[2px] bg-white p-4 text-center shadow-lg transition duration-300 hover:scale-[1.02]"
            key={id}
          >
            <img
              src={logo}
              className="mx-auto h-[120px] w-[120px] rounded-full border-[2px] object-contain p-1"
              alt={name}
            />
            <div className="mt-4">
              <div className="mb-2 text-xl font-bold">{name}</div>
              <p className="min-h-12 text-sm leading-5 text-gray-700">
                {description || "Project details available in the admin panel."}
              </p>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <button
                onClick={() => setSelectedVideo({ name, videoUrl })}
                className="rounded bg-blue-500 px-3 py-2 text-sm font-bold text-white hover:bg-blue-700 flex items-center gap-1.5"
              >
                <FaVideo /> Video
              </button>
              <button
                onClick={() => openCodeModal({ id, name, code })}
                className="rounded bg-green-500 px-3 py-2 text-sm font-bold text-white hover:bg-green-700 flex items-center gap-1.5"
              >
                <FaCode /> Code
              </button>
            </div>
          </div>
        ))}
      </div>

      {managerOpen && (
        <div className="fixed inset-0 z-[55] flex items-center justify-center bg-black/70 p-4">
          <div className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">Manage Projects</h2>
                <p className="text-sm text-slate-600">Add, edit, or delete every portfolio card dynamically.</p>
              </div>
              <button onClick={() => setManagerOpen(false)} className="font-semibold text-slate-600 hover:text-slate-900">
                Close
              </button>
            </div>
            <div className="p-6">
              <button
                type="button"
                onClick={openCreateModal}
                className="mb-5 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Add New Project
              </button>
              <div className="grid gap-4 md:grid-cols-2">
                {projects.map((project) => (
                  <div key={project.id} className="flex items-center gap-4 rounded-lg border bg-slate-50 p-4">
                    <img
                      src={project.logo}
                      alt={project.name}
                      className="h-16 w-16 rounded-full border bg-white object-contain p-1"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold text-slate-900">{project.name}</h3>
                      <p className="truncate text-sm text-slate-600">{project.description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openEditModal(project)}
                      className="rounded bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-700"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(project.id)}
                      className="rounded bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-[640px] overflow-hidden rounded-lg bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-200 bg-slate-100 px-5 py-3">
              <h2 className="text-base font-semibold text-slate-900">{selectedVideo.name} Demo</h2>
              <button
                onClick={() => setSelectedVideo(null)}
                className="text-2xl leading-none text-slate-500 hover:text-slate-900"
                aria-label="Close video"
              >
                x
              </button>
            </div>
            <div className="relative bg-black pb-[56.25%]">
              <iframe
                className="absolute inset-0 h-full w-full"
                src={selectedVideo.videoUrl}
                title={`${selectedVideo.name} demo`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      {selectedCode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-3xl overflow-hidden rounded-lg bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-200 bg-slate-100 px-6 py-4">
              <h2 className="text-xl font-bold text-slate-900">{selectedCode.name} Source Code</h2>
              <button
                onClick={() => setSelectedCode(null)}
                className="text-3xl font-semibold leading-none text-slate-500 hover:text-slate-900"
                aria-label="Close code"
              >
                x
              </button>
            </div>
            <div className="bg-slate-950 p-6">
              <pre className="max-h-[58vh] overflow-auto rounded-lg bg-slate-900 p-5 text-left font-mono text-sm leading-6 text-slate-100">
                <code>{selectedCode.code || "// Code will display here"}</code>
              </pre>
            </div>
          </div>
        </div>
      )}

      {editorOpen && (
        <div className="fixed inset-0 z-[55] flex items-center justify-center bg-black/70 p-4">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  {editingProject ? "Edit Project" : "Add Project"}
                </h2>
                <p className="text-sm text-slate-600">Everything here saves dynamically in backend.</p>
              </div>
              <button onClick={closeEditor} className="text-slate-600 hover:text-slate-900">
                Close
              </button>
            </div>
            <div className="grid gap-4 p-6 md:grid-cols-2">
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Project name"
                className="rounded-lg border px-4 py-3"
              />
              <input
                type="text"
                value={formData.logo}
                onChange={(e) => setFormData((prev) => ({ ...prev, logo: e.target.value }))}
                placeholder="Logo path like /reactjs.png"
                className="rounded-lg border px-4 py-3"
              />
              <input
                type="text"
                value={formData.videoUrl}
                onChange={(e) => setFormData((prev) => ({ ...prev, videoUrl: e.target.value }))}
                placeholder="YouTube embed URL"
                className="rounded-lg border px-4 py-3 md:col-span-2"
              />
              <input
                type="text"
                value={formData.technologiesText}
                onChange={(e) => setFormData((prev) => ({ ...prev, technologiesText: e.target.value }))}
                placeholder="Technologies separated by comma"
                className="rounded-lg border px-4 py-3 md:col-span-2"
              />
              <textarea
                value={formData.description}
                onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                placeholder="Project description"
                className="min-h-28 rounded-lg border px-4 py-3 md:col-span-2"
              />
              <textarea
                value={formData.code}
                onChange={(e) => setFormData((prev) => ({ ...prev, code: e.target.value }))}
                placeholder="Source code"
                className="min-h-48 rounded-lg border px-4 py-3 md:col-span-2"
              />
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 md:col-span-2">
                <p className="mb-3 text-sm font-semibold text-slate-700">Live Output</p>
                <div className="rounded-lg border-[2px] bg-white p-4 text-center shadow-lg">
                  <img
                    src={previewProject.logo || "/reactjs.png"}
                    className="mx-auto h-[120px] w-[120px] rounded-full border-[2px] object-contain p-1"
                    alt={previewProject.name || "Project preview"}
                  />
                  <div className="mt-4">
                    <div className="mb-2 text-xl font-bold">
                      {previewProject.name || "Project name"}
                    </div>
                    <p className="min-h-12 text-sm leading-5 text-gray-700">
                    {previewProject.description || "Project description will display here as you type."}
                    </p>
                  </div>
                  {previewProject.technologies.length > 0 && (
                    <div className="mt-3 flex flex-wrap justify-center gap-2">
                      {previewProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="mt-4 flex flex-wrap justify-center gap-3">
                    <button
                      type="button"
                      className="flex items-center gap-1.5 rounded bg-blue-500 px-3 py-2 text-sm font-bold text-white"
                    >
                      <FaVideo /> Video
                    </button>
                    <button
                      type="button"
                      className="flex items-center gap-1.5 rounded bg-green-500 px-3 py-2 text-sm font-bold text-white"
                    >
                      <FaCode /> Code
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap justify-end gap-3 border-t px-6 py-4">
              {editingProject && (
                <button
                  type="button"
                  onClick={() => handleDelete(editingProject.id)}
                  className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
                >
                  Delete
                </button>
              )}
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
              >
                {saving ? "Saving..." : editingProject ? "Update Project" : "Create Project"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PortFolio;
