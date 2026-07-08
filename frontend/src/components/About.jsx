import axios from "axios";
import React, { useEffect, useState } from "react";
import { FaBriefcase, FaBullseye, FaCode, FaEdit, FaGraduationCap, FaTrophy } from "react-icons/fa";
import toast from "react-hot-toast";
import { API_ENDPOINTS } from "../config/api";

const defaultAbout = {
  intro:
    "Hello, I'm Nidhi, a passionate Web Developer and final year IT student with a strong interest in the MERN Stack (MongoDB, Express.js, React.js, Node.js). With a solid academic background in Information Technology, I focus on building responsive, user-friendly, and modern web applications. I am dedicated to creating impactful software solutions that deliver great user experience and real-world value.",
  education: [
    "Bachelor of Information Technology (BSc IT), UTU, 2022 - 2025",
    "Master's Degree in Information Technology, Expected 2026",
    "Higher Secondary (12th), [B.T. And K.L. Zaveri And R.D. Desai Sarv. High School, Buhari], 2022",
    "Secondary School (10th), [B.T. And K.L. Zaveri And R.D. Desai Sarv. High School, Buhari], 2020",
  ],
  skills: [
    "Proficient in HTML, CSS, JavaScript, and React.js",
    "Experienced with Node.js, Express.js, and MongoDB",
    "Strong understanding of web development concepts and REST APIs",
    "Familiar with Git, GitHub, and Visual Studio Code",
    "Strong problem-solving skills and logical thinking",
    "Effective communicator and team collaborator",
  ],
  experience: [
    "Developed Personal Portfolio Website using React.js showcasing projects and skills",
    "Built CRUD Web Applications using MERN Stack (Create, Read, Update, Delete operations)",
    "Implemented Contact Form with API integration (Getform/Formspree)",
    "Completed academic mini-projects focused on full stack development",
    "Continuously learning and practicing advanced web development concepts",
  ],
  achievements: [
    "Successfully completed MSCIT Certification",
    "Developed multiple web-based projects using modern technologies",
    "Completed online courses in MERN Stack and Web Development",
    "Actively improving coding skills through practice and projects",
  ],
  mission:
    "My mission is to leverage my technical skills and creativity to build innovative and efficient web applications that meet user needs and industry standards. I am committed to continuous learning, professional growth, and contributing positively to the software development field by delivering high-quality solutions.",
};

const ABOUT_STORAGE_KEY = "portfolio-about-data";

const getStoredAbout = () => {
  try {
    const raw = localStorage.getItem(ABOUT_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const setStoredAbout = (about) => {
  localStorage.setItem(ABOUT_STORAGE_KEY, JSON.stringify(about));
};

function About({ isAdmin = false }) {
  const [aboutData, setAboutData] = useState(() => ({
    ...defaultAbout,
    ...(getStoredAbout() || {}),
  }));
  const [editorOpen, setEditorOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    intro: defaultAbout.intro,
    educationText: defaultAbout.education.join("\n"),
    skillsText: defaultAbout.skills.join("\n"),
    experienceText: defaultAbout.experience.join("\n"),
    achievementsText: defaultAbout.achievements.join("\n"),
    mission: defaultAbout.mission,
  });

  useEffect(() => {
    const loadAbout = async () => {
      const storedAbout = getStoredAbout();
      if (storedAbout) {
        setAboutData((prev) => ({ ...prev, ...storedAbout }));
      }

      try {
        const { data } = await axios.get(API_ENDPOINTS.about);
        const nextAbout = { ...defaultAbout, ...data };
        setAboutData(nextAbout);
        setStoredAbout(nextAbout);
      } catch (error) {
        console.log("About data fallback in use:", error);
      }
    };

    loadAbout();
  }, []);

  const toLines = (value) =>
    value
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);

  const openEditor = () => {
    setFormData({
      intro: aboutData.intro || "",
      educationText: (aboutData.education || []).join("\n"),
      skillsText: (aboutData.skills || []).join("\n"),
      experienceText: (aboutData.experience || []).join("\n"),
      achievementsText: (aboutData.achievements || []).join("\n"),
      mission: aboutData.mission || "",
    });
    setEditorOpen(true);
  };

  const handleSave = async () => {
    const payload = {
      intro: formData.intro.trim(),
      education: toLines(formData.educationText),
      skills: toLines(formData.skillsText),
      experience: toLines(formData.experienceText),
      achievements: toLines(formData.achievementsText),
      mission: formData.mission.trim(),
    };

    setSaving(true);
    try {
      const { data } = await axios.put(API_ENDPOINTS.about, payload);
      const nextAbout = { ...aboutData, ...data };
      setAboutData(nextAbout);
      setStoredAbout(nextAbout);
      toast.success("About updated");
      setEditorOpen(false);
    } catch (error) {
      const nextAbout = { ...aboutData, ...payload };
      setAboutData(nextAbout);
      setStoredAbout(nextAbout);
      toast.success("About updated");
      setEditorOpen(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      name="About"
      className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-20"
    >
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">About Me</h1>
          <p className="mt-2 text-slate-600">Learn more about my background and expertise</p>
        </div>
        {isAdmin && (
          <button
            type="button"
            onClick={openEditor}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-700"
          >
            <FaEdit /> Edit Profile
          </button>
        )}
      </div>

      <div className="rounded-lg bg-blue-50 p-8 text-slate-800 shadow-sm ring-1 ring-blue-100">
        <p className="leading-8">{aboutData.intro}</p>
      </div>

      <section className="mt-8 rounded-lg bg-white p-7 shadow-lg ring-1 ring-slate-100">
        <SectionTitle icon={FaGraduationCap} title="Education & Training" />
        <List items={aboutData.education} color="bg-blue-500" />
      </section>

      <section className="mt-8 rounded-lg bg-white p-7 shadow-lg ring-1 ring-slate-100">
        <SectionTitle icon={FaCode} title="Skills & Expertise" />
        <List items={aboutData.skills} color="bg-green-500" columns />
      </section>

      <section className="mt-8 rounded-lg bg-white p-7 shadow-lg ring-1 ring-slate-100">
        <SectionTitle icon={FaBriefcase} title="Professional Experience" />
        <List items={aboutData.experience} color="bg-blue-500" />
      </section>

      <section className="mt-8 rounded-lg bg-white p-7 shadow-lg ring-1 ring-slate-100">
        <SectionTitle icon={FaTrophy} title="Achievements & Awards" />
        <List items={aboutData.achievements} color="bg-amber-400" columns highlight />
      </section>

      <section className="mt-8 rounded-lg bg-emerald-50 p-7 text-slate-800 ring-1 ring-emerald-100">
        <SectionTitle icon={FaBullseye} title="Mission Statement" green />
        <p className="mt-5 text-lg italic leading-8">"{aboutData.mission}"</p>
      </section>

      {editorOpen && (
        <div className="fixed inset-0 z-[55] flex items-center justify-center bg-black/60 p-4">
          <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h2 className="text-xl font-bold text-slate-900">Edit About Section</h2>
              <button onClick={() => setEditorOpen(false)} className="font-semibold text-slate-600">
                Close
              </button>
            </div>
            <div className="grid gap-4 p-6 md:grid-cols-2">
              <textarea
                value={formData.intro}
                onChange={(e) => setFormData((prev) => ({ ...prev, intro: e.target.value }))}
                className="min-h-28 rounded-lg border px-4 py-3 md:col-span-2"
                placeholder="Intro paragraph"
              />
              <TextareaField
                label="Education and Training"
                value={formData.educationText}
                onChange={(value) => setFormData((prev) => ({ ...prev, educationText: value }))}
              />
              <TextareaField
                label="Skills and Expertise"
                value={formData.skillsText}
                onChange={(value) => setFormData((prev) => ({ ...prev, skillsText: value }))}
              />
              <TextareaField
                label="Professional Experience"
                value={formData.experienceText}
                onChange={(value) => setFormData((prev) => ({ ...prev, experienceText: value }))}
              />
              <TextareaField
                label="Achievements and Awards"
                value={formData.achievementsText}
                onChange={(value) => setFormData((prev) => ({ ...prev, achievementsText: value }))}
              />
              <textarea
                value={formData.mission}
                onChange={(e) => setFormData((prev) => ({ ...prev, mission: e.target.value }))}
                className="min-h-28 rounded-lg border px-4 py-3 md:col-span-2"
                placeholder="Mission statement"
              />
            </div>
            <div className="flex justify-end gap-3 border-t px-6 py-4">
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="rounded-lg bg-slate-100 px-4 py-2 font-semibold text-slate-700 hover:bg-slate-200"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SectionTitle({ icon: Icon, title, green = false }) {
  return (
    <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
      <span
        className={`inline-flex h-11 w-11 items-center justify-center rounded-lg ${
          green ? "bg-emerald-100 text-emerald-600" : "bg-blue-100 text-blue-600"
        }`}
      >
        <Icon />
      </span>
      <h2 className="text-xl font-bold text-slate-900">{title}</h2>
    </div>
  );
}

function List({ items = [], color, columns = false, highlight = false }) {
  return (
    <div className={`mt-5 grid gap-3 ${columns ? "md:grid-cols-2" : ""}`}>
      {items.map((item) => (
        <div
          key={item}
          className={`flex items-center gap-3 rounded-md px-4 py-3 ${
            highlight ? "bg-amber-50 text-slate-700" : "bg-slate-50 text-slate-700"
          }`}
        >
          <span className={`h-2 w-2 flex-shrink-0 rounded-full ${color}`} />
          <span className="font-medium">{item}</span>
        </div>
      ))}
      </div>
  );
}

function TextareaField({ label, value, onChange }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-700">{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-40 w-full rounded-lg border px-4 py-3"
        placeholder="One item per line"
      />
    </label>
  );
}

export default About;
