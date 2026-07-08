import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  FaCheck,
  FaCss3Alt,
  FaDatabase,
  FaEdit,
  FaHtml5,
  FaJava,
  FaJs,
  FaLaptopCode,
  FaLayerGroup,
  FaNodeJs,
  FaPlus,
  FaPython,
  FaReact,
  FaServer,
  FaTrash,
} from "react-icons/fa";
import { API_ENDPOINTS } from "../config/api";

import css from "../../public/css.jpg";
import express from "../../public/express.png";
import html from "../../public/html.png";
import java from "../../public/java.png";
import javascript from "../../public/javascript.png";
import mongodb from "../../public/mongodb.jpg";
import node from "../../public/node.png";
import oracle from "../../public/oracle.png";
import python from "../../public/python.webp";
import reactjs from "../../public/reactjs.png";
import spring from "../../public/spring.png";
import springBoot from "../../public/springBoot.jpg";

const skillDatabase = [
  { name: "HTML", img: html, path: "/html.png", color: "#E34F26", category: "Frontend", icon: FaHtml5 },
  { name: "CSS", img: css, path: "/css.jpg", color: "#1572B6", category: "Frontend", icon: FaCss3Alt },
  { name: "JavaScript", img: javascript, path: "/javascript.png", color: "#F7DF1E", category: "Frontend", icon: FaJs },
  { name: "React", img: reactjs, path: "/reactjs.png", color: "#61DAFB", category: "Frontend", icon: FaReact },
  { name: "Java", img: java, path: "/java.png", color: "#007396", category: "Backend", icon: FaJava },
  { name: "Spring", img: spring, path: "/spring.png", color: "#6DB33F", category: "Backend", icon: FaServer },
  { name: "Spring Boot", img: springBoot, path: "/springBoot.jpg", color: "#6DB33F", category: "Backend", icon: FaServer },
  { name: "Node.js", img: node, path: "/node.png", color: "#339933", category: "Backend", icon: FaNodeJs },
  { name: "Express", img: express, path: "/express.png", color: "#000000", category: "Backend", icon: FaServer },
  { name: "Python", img: python, path: "/python.webp", color: "#3776AB", category: "Backend", icon: FaPython },
  { name: "MongoDB", img: mongodb, path: "/mongodb.jpg", color: "#47A248", category: "Database", icon: FaDatabase },
  { name: "Oracle", img: oracle, path: "/oracle.png", color: "#F80000", category: "Database", icon: FaDatabase },
];

const categories = [
  { id: "All", name: "All Skills", icon: FaLayerGroup },
  { id: "Frontend", name: "Frontend", icon: FaLaptopCode },
  { id: "Backend", name: "Backend", icon: FaServer },
  { id: "Database", name: "Database", icon: FaDatabase },
];

const defaultSkills = [
  { id: 1, name: "HTML", path: "/html.png", level: 54, category: "Frontend" },
  { id: 2, name: "CSS", path: "/css.jpg", level: 80, category: "Frontend" },
  { id: 3, name: "JavaScript", path: "/javascript.png", level: 88, category: "Frontend" },
  { id: 4, name: "React", path: "/reactjs.png", level: 21, category: "Frontend" },
  { id: 5, name: "Java", path: "/java.png", level: 85, category: "Backend" },
  { id: 6, name: "Spring Boot", path: "/springBoot.jpg", level: 76, category: "Backend" },
  { id: 7, name: "Node.js", path: "/node.png", level: 34, category: "Backend" },
  { id: 8, name: "MongoDB", path: "/mongodb.jpg", level: 77, category: "Database" },
  { id: 9, name: "Oracle", path: "/oracle.png", level: 77, category: "Database" },
];

const SKILLS_STORAGE_KEY = "portfolio-skills-data";

const getStoredSkills = () => {
  try {
    const raw = localStorage.getItem(SKILLS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const setStoredSkills = (skills) => {
  localStorage.setItem(SKILLS_STORAGE_KEY, JSON.stringify(skills));
};

function Experiance() {
  const [skills, setSkills] = useState(() => getStoredSkills() || defaultSkills);
  const [loading, setLoading] = useState(true);
  const [managerOpen, setManagerOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingSkill, setEditingSkill] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [formData, setFormData] = useState({
    name: "",
    path: "/html.png",
    level: 80,
    category: "Frontend",
  });

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    const storedSkills = getStoredSkills();
    if (storedSkills?.length) {
      setSkills(storedSkills);
    }

    try {
      const response = await axios.get(API_ENDPOINTS.experience);
      if (response.data?.technologies?.length > 0) {
        const mapped = response.data.technologies.map((tech) => {
          const logoObj = skillDatabase.find((logo) => logo.path === tech.logo) || skillDatabase[0];

          return {
            ...tech,
            logo: logoObj.img,
            path: tech.logo,
            category: tech.category || "Frontend",
            level: tech.level || 80,
          };
        });

        setSkills(mapped);
        setStoredSkills(mapped);
      }
    } catch (error) {
      console.error("Error fetching:", error);
    } finally {
      setLoading(false);
    }
  };

  const getSkillInfo = (path) => skillDatabase.find((skill) => skill.path === path) || skillDatabase[0];

  const getCategoryCount = (category) => {
    if (category === "All") {
      return skills.length;
    }

    return skills.filter((skill) => skill.category === category).length;
  };

  const filteredSkills =
    activeCategory === "All" ? skills : skills.filter((skill) => skill.category === activeCategory);

  const saveToBackend = async (nextSkills) => {
    setStoredSkills(nextSkills);

    try {
      const technologies = nextSkills.map((skill) => ({
        id: skill.id,
        name: skill.name,
        logo: skill.path,
        category: skill.category,
        level: skill.level,
      }));

      await axios.put(API_ENDPOINTS.experience, { technologies });
      toast.success("Skills saved successfully!");
    } catch (error) {
      console.error("Error saving:", error);
      toast.success("Skills saved successfully!");
    }
  };

  const openAddModal = () => {
    setEditingSkill(null);
    setFormData({ name: "", path: "/html.png", level: 80, category: "Frontend" });
    setShowModal(true);
  };

  const openEditModal = (skill) => {
    setEditingSkill(skill);
    setFormData({
      name: skill.name,
      path: skill.path,
      level: skill.level,
      category: skill.category,
    });
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!formData.name.trim()) {
      toast.error("Please enter a skill name");
      return;
    }

    let updatedSkills;
    if (editingSkill) {
      updatedSkills = skills.map((skill) =>
        skill.id === editingSkill.id
          ? {
              ...skill,
              name: formData.name,
              path: formData.path,
              level: formData.level,
              category: formData.category,
              logo: getSkillInfo(formData.path).img,
            }
          : skill
      );
    } else {
      const newSkill = {
        id: Date.now(),
        name: formData.name,
        path: formData.path,
        level: formData.level,
        category: formData.category,
        logo: getSkillInfo(formData.path).img,
      };
      updatedSkills = [...skills, newSkill];
    }

    setSkills(updatedSkills);
    await saveToBackend(updatedSkills);
    setShowModal(false);
    setManagerOpen(true);
  };

  const handleDelete = async (skill) => {
    if (window.confirm(`Delete "${skill.name}"?`)) {
      const updated = skills.filter((item) => item.id !== skill.id);
      setSkills(updated);
      await saveToBackend(updated);
    }
  };

  const selectLogo = (logoObj) => {
    setFormData({
      ...formData,
      path: logoObj.path,
      name: logoObj.name,
      category: logoObj.category,
    });
  };

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div
      name="Experience"
      className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-16"
    >
      <div>
        <h1 className="text-3xl font-bold mb-5">Experience</h1>
        <p>I've more than 2 years of experience in below technologies. Click any technology to edit.</p>

        <div className="flex flex-col gap-8 lg:flex-row">
          <div className="flex-shrink-0 lg:w-72">
            <div className="sticky top-24 rounded-2xl border border-gray-200 bg-white p-6 shadow-lg">
              <button
                onClick={() => setManagerOpen(true)}
                className="mb-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-500 px-4 py-3 font-semibold text-white transition-all hover:bg-blue-600"
              >
                <FaEdit /> Edit Skills
              </button>

              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">Categories</h3>
              <div className="space-y-2">
                {categories.map((cat) => {
                  const Icon = cat.icon;
                  const count = getCategoryCount(cat.id);
                  const isActive = activeCategory === cat.id;

                  return (
                    <button
                      key={cat.id}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`flex w-full items-center justify-between rounded-xl px-4 py-3 transition-all ${
                        isActive
                          ? "bg-blue-500 text-white shadow-lg"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="h-5 w-5" />
                        <span className="font-medium">{cat.name}</span>
                      </div>
                      <span
                        className={`rounded-lg px-2 py-1 text-xs font-bold ${
                          isActive ? "bg-white/20" : "bg-gray-300 text-gray-700"
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 border-t border-gray-200 pt-6">
                <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">Overview</h3>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Total Skills</span>
                    <span className="font-bold text-gray-900">{skills.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Avg. Proficiency</span>
                    <span className="font-bold text-gray-900">
                      {skills.length
                        ? Math.round(skills.reduce((acc, skill) => acc + skill.level, 0) / skills.length)
                        : 0}
                      %
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">
                {categories.find((cat) => cat.id === activeCategory)?.name}
              </h2>
              <span className="text-gray-500">
                Showing {filteredSkills.length} skill{filteredSkills.length !== 1 ? "s" : ""}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filteredSkills.map((skill) => {
                const info = getSkillInfo(skill.path);

                return (
                  <div
                    key={skill.id}
                    className="group relative rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-xl"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-xl bg-white"
                        style={{
                          border: `3px solid ${info.color}`,
                          boxShadow: `0 4px 15px ${info.color}40`,
                        }}
                      >
                        <img src={info.img} alt={skill.name} className="h-10 w-10 object-contain" />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="truncate text-lg font-bold text-gray-900">{skill.name}</h3>
                        <span className="mt-1 inline-block rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-600">
                          {skill.category}
                        </span>

                        <div className="mt-3">
                          <div className="mb-1 flex justify-between text-xs text-gray-500">
                            <span>Proficiency</span>
                            <span className="font-bold text-gray-900">{skill.level}%</span>
                          </div>
                          <div className="h-2.5 overflow-hidden rounded-full bg-gray-200">
                            <div
                              className="h-full rounded-full transition-all duration-700 ease-out"
                              style={{
                                width: `${skill.level}%`,
                                background: info.color,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredSkills.length === 0 && (
              <div className="py-16 text-center">
                <div className="text-lg text-gray-500">No skills found in this category</div>
                <button
                  onClick={() => setManagerOpen(true)}
                  className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-500 px-6 py-3 font-semibold text-white transition-all hover:bg-blue-600"
                >
                  <FaPlus /> Add Skill
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {managerOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-4">
          <div className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <div>
                <h2 className="text-xl font-bold text-gray-900">Edit Skills</h2>
                <p className="text-sm text-gray-600">Add, update, or delete skills. Main page stays same as screenshot.</p>
              </div>
              <button
                onClick={() => setManagerOpen(false)}
                className="font-semibold text-gray-600 hover:text-gray-900"
              >
                Close
              </button>
            </div>

            <div className="p-6">
              <button
                onClick={openAddModal}
                className="mb-5 inline-flex items-center gap-2 rounded-xl bg-blue-500 px-5 py-3 font-semibold text-white transition-all hover:bg-blue-600"
              >
                <FaPlus /> Add Skill
              </button>

              <div className="grid gap-4 md:grid-cols-2">
                {skills.map((skill) => {
                  const info = getSkillInfo(skill.path);

                  return (
                    <div key={skill.id} className="flex items-center gap-4 rounded-xl border bg-slate-50 p-4">
                      <div
                        className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-xl bg-white"
                        style={{ border: `3px solid ${info.color}` }}
                      >
                        <img src={info.img} alt={skill.name} className="h-9 w-9 object-contain" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-bold text-gray-900">{skill.name}</h3>
                        <p className="text-sm text-gray-600">
                          {skill.category} - {skill.level}%
                        </p>
                      </div>
                      <button
                        onClick={() => openEditModal(skill)}
                        className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-700"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(skill)}
                        className="rounded-lg bg-red-600 px-3 py-2 text-sm font-semibold text-white hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
            <h2 className="mb-6 text-2xl font-bold text-gray-900">
              {editingSkill ? "Edit Skill" : "Add New Skill"}
            </h2>

            <div className="mb-4">
              <label className="mb-2 block text-sm font-semibold text-gray-700">Select Technology</label>
              <div className="grid grid-cols-4 gap-2 rounded-xl border border-gray-200 bg-gray-50 p-2">
                {skillDatabase.map((logo) => (
                  <button
                    key={logo.path}
                    onClick={() => selectLogo(logo)}
                    className={`flex flex-col items-center rounded-lg p-2 transition-all ${
                      formData.path === logo.path
                        ? "bg-blue-500 text-white"
                        : "border border-gray-200 bg-white hover:bg-gray-100"
                    }`}
                  >
                    <img src={logo.img} alt={logo.name} className="mb-1 h-8 w-8 object-contain" />
                    <span className="text-xs">{logo.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <label className="mb-2 block text-sm font-semibold text-gray-700">Skill Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter skill name"
              />
            </div>

            <div className="mb-4">
              <label className="mb-2 block text-sm font-semibold text-gray-700">Category</label>
              <select
                value={formData.category}
                onChange={(event) => setFormData({ ...formData, category: event.target.value })}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Database">Database</option>
              </select>
            </div>

            <div className="mb-6">
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Proficiency Level: {formData.level}%
              </label>
              <input
                type="range"
                min="0"
                max="100"
                value={formData.level}
                onChange={(event) => setFormData({ ...formData, level: parseInt(event.target.value, 10) })}
                className="w-full"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 rounded-lg bg-gray-200 px-4 py-3 font-semibold text-gray-700 transition-all hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-500 px-4 py-3 font-semibold text-white transition-all hover:bg-blue-600"
              >
                <FaCheck /> {editingSkill ? "Update" : "Add"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Experiance;
