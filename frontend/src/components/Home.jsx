import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { FaEdit, FaLinkedin, FaReact } from "react-icons/fa";
import { FaNodeJs, FaSquareFacebook, FaTelegram } from "react-icons/fa6";
import { IoLogoYoutube } from "react-icons/io";
import { SiExpress, SiMongodb } from "react-icons/si";

import { ReactTyped } from "react-typed";
import { API_ENDPOINTS } from "../config/api";

const defaultHome = {
  welcomeText: "Welcome In My Feed",
  introText: "Hello, I'm a",
  name: "Nidhi",
  tagline: "Web Developer",
  profileImage: "/photo.avif",
  roles: ["Developer", "Programmer", "Coder"],
  description:
    "Hello, I'm Nidhi, a passionate Web Developer and final year IT student with a strong interest in the MERN Stack (MongoDB, Express.js, React.js, Node.js). With a solid academic background in Information Technology, I focus on building responsive, user-friendly, and modern web applications. I am dedicated to creating impactful software solutions that deliver great user experience and real-world value.",
  socialLinks: {
    facebook: "https://www.facebook.com/",
    linkedin: "https://www.linkedin.com/",
    youtube: "https://www.youtube.com/",
    telegram: "https://t.me/",
  },
  workingOn: ["MongoDB", "Express", "React", "Node.js"],
};

const techIcons = {
  MongoDB: SiMongodb,
  Express: SiExpress,
  React: FaReact,
  "Node.js": FaNodeJs,
};

const HOME_STORAGE_KEY = "portfolio-home-data";

const getStoredHome = () => {
  try {
    const raw = localStorage.getItem(HOME_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const setStoredHome = (home) => {
  localStorage.setItem(HOME_STORAGE_KEY, JSON.stringify(home));
};

function Home({ isAdmin = false, onHomeChange }) {
  const [homeData, setHomeData] = useState(defaultHome);
  const [editorOpen, setEditorOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    welcomeText: defaultHome.welcomeText,
    introText: defaultHome.introText,
    name: defaultHome.name,
    tagline: defaultHome.tagline,
    profileImage: defaultHome.profileImage,
    rolesText: defaultHome.roles.join(", "),
    description: defaultHome.description,
    facebook: defaultHome.socialLinks.facebook,
    linkedin: defaultHome.socialLinks.linkedin,
    youtube: defaultHome.socialLinks.youtube,
    telegram: defaultHome.socialLinks.telegram,
    workingOnText: defaultHome.workingOn.join(", "),
  });

  useEffect(() => {
    const loadHome = async () => {
      const storedHome = getStoredHome();
      if (storedHome) {
        const nextHome = { ...defaultHome, ...storedHome };
        setHomeData(nextHome);
        onHomeChange?.(nextHome);
      }

      try {
        const { data } = await axios.get(API_ENDPOINTS.home);
        const nextHome = { ...defaultHome, ...data };
        setHomeData(nextHome);
        onHomeChange?.(nextHome);
        setStoredHome(nextHome);
      } catch (error) {
        console.log("Home data fallback in use:", error);
        if (!storedHome) {
          onHomeChange?.(defaultHome);
        }
      }
    };

    loadHome();
  }, [onHomeChange]);

  const roles = homeData.roles?.length ? homeData.roles : defaultHome.roles;
  const workingOn = homeData.workingOn?.length
    ? homeData.workingOn
    : defaultHome.workingOn;
  const profileImage = homeData.profileImage || defaultHome.profileImage;

  const toArray = (value) =>
    value
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

  const openEditor = () => {
    setFormData({
      welcomeText: homeData.welcomeText || "",
      introText: homeData.introText || "",
      name: homeData.name || "",
      tagline: homeData.tagline || "",
      profileImage: homeData.profileImage || "",
      rolesText: (homeData.roles || []).join(", "),
      description: homeData.description || "",
      facebook: homeData.socialLinks?.facebook || "",
      linkedin: homeData.socialLinks?.linkedin || "",
      youtube: homeData.socialLinks?.youtube || "",
      telegram: homeData.socialLinks?.telegram || "",
      workingOnText: (homeData.workingOn || []).join(", "),
    });
    setEditorOpen(true);
  };

  const handleSave = async () => {
    const payload = {
      welcomeText: formData.welcomeText.trim(),
      introText: formData.introText.trim(),
      name: formData.name.trim(),
      tagline: formData.tagline.trim(),
      profileImage: formData.profileImage.trim(),
      roles: toArray(formData.rolesText),
      description: formData.description.trim(),
      socialLinks: {
        facebook: formData.facebook.trim(),
        linkedin: formData.linkedin.trim(),
        youtube: formData.youtube.trim(),
        telegram: formData.telegram.trim(),
      },
      workingOn: toArray(formData.workingOnText),
    };

    setSaving(true);
    try {
      const { data } = await axios.put(API_ENDPOINTS.home, payload);
      const nextHome = data.home || payload;
      const mergedHome = { ...homeData, ...nextHome };
      setHomeData(mergedHome);
      onHomeChange?.(mergedHome);
      setStoredHome(mergedHome);
      toast.success("Home updated");
      setEditorOpen(false);
    } catch (error) {
      const mergedHome = { ...homeData, ...payload };
      setHomeData(mergedHome);
      onHomeChange?.(mergedHome);
      setStoredHome(mergedHome);
      toast.success("Home saved locally. Start backend to save permanently.");
      setEditorOpen(false);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <div
        name="Home"
        className="max-w-screen-2xl container mx-auto px-4 md:px-20 pt-24 pb-20"
      >
        {isAdmin && (
          <div className="mb-8 flex justify-end">
            <button
              type="button"
              onClick={openEditor}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-700"
            >
              <FaEdit /> Edit Profile
            </button>
          </div>
        )}

        <div className="flex flex-col items-center gap-10 md:flex-row md:gap-16">
          <div className="order-2 w-full space-y-3 md:order-1 md:w-[48%]">
            <span className="text-base font-semibold md:text-lg">
              {homeData.welcomeText}
            </span>
            <div className="flex flex-wrap items-baseline gap-x-2 text-3xl font-semibold leading-tight md:text-[38px]">
              <h1>{homeData.introText}</h1>
              <ReactTyped
                key={roles.join("|")}
                className="text-red-700 font-bold"
                strings={roles}
                typeSpeed={40}
                backSpeed={50}
                loop={true}
              />
            </div>
            <p className="max-w-xl pt-5 text-justify text-[13px] font-medium leading-6 text-slate-950 md:text-[15px]">
              {homeData.description}
            </p>

            <div className="flex max-w-xl flex-col items-center justify-between gap-8 pt-7 md:flex-row md:items-start">
              <div className="space-y-2">
                <h1 className="text-center font-bold md:text-left">
                  Available on
                </h1>
                <ul className="flex justify-center gap-5 md:justify-start">
                  <li>
                    <a
                      href={homeData.socialLinks?.facebook}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaSquareFacebook className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={homeData.socialLinks?.linkedin}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaLinkedin className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={homeData.socialLinks?.youtube}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <IoLogoYoutube className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a
                      href={homeData.socialLinks?.telegram}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <FaTelegram className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                </ul>
              </div>
              <div className="space-y-2">
                <h1 className="font-bold text-center">Currently working on</h1>
                <div className="flex justify-center gap-5">
                  {workingOn.map((tech) => {
                    const Icon = techIcons[tech];

                    return Icon ? (
                      <Icon
                        key={tech}
                        className="text-2xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px] cursor-pointer"
                      />
                    ) : (
                      <span key={tech} className="text-sm font-semibold">
                        {tech}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 flex w-full justify-center md:order-2 md:w-[52%] md:justify-end">
            <img
              src={profileImage}
              className="h-72 w-72 rounded-full object-cover sm:h-80 sm:w-80 md:h-[360px] md:w-[360px] lg:h-[400px] lg:w-[400px]"
              alt={homeData.name || "Profile"}
            />
          </div>
        </div>
      </div>

      <hr />

      {editorOpen && (
        <div className="fixed inset-0 z-[55] flex items-center justify-center bg-black/60 p-4">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h2 className="text-xl font-bold text-slate-900">
                Edit Home Section
              </h2>
              <button
                onClick={() => setEditorOpen(false)}
                className="font-semibold text-slate-600"
              >
                Close
              </button>
            </div>
            <div className="grid gap-4 p-6 md:grid-cols-2">
              <input
                value={formData.welcomeText}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    welcomeText: e.target.value,
                  }))
                }
                className="rounded-lg border px-4 py-3"
                placeholder="Welcome text"
              />
              <input
                value={formData.introText}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    introText: e.target.value,
                  }))
                }
                className="rounded-lg border px-4 py-3"
                placeholder="Intro text"
              />
              <input
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                className="rounded-lg border px-4 py-3"
                placeholder="Name"
              />
              <input
                value={formData.tagline}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, tagline: e.target.value }))
                }
                className="rounded-lg border px-4 py-3"
                placeholder="Navbar title"
              />
              <input
                value={formData.profileImage}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    profileImage: e.target.value,
                  }))
                }
                className="rounded-lg border px-4 py-3 md:col-span-2"
                placeholder="Profile image path or URL"
              />
              <input
                value={formData.rolesText}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    rolesText: e.target.value,
                  }))
                }
                className="rounded-lg border px-4 py-3 md:col-span-2"
                placeholder="Roles comma separated"
              />
              <textarea
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                className="min-h-32 rounded-lg border px-4 py-3 md:col-span-2"
                placeholder="Description"
              />
              <input
                value={formData.facebook}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    facebook: e.target.value,
                  }))
                }
                className="rounded-lg border px-4 py-3"
                placeholder="Facebook link"
              />
              <input
                value={formData.linkedin}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    linkedin: e.target.value,
                  }))
                }
                className="rounded-lg border px-4 py-3"
                placeholder="LinkedIn link"
              />
              <input
                value={formData.youtube}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    youtube: e.target.value,
                  }))
                }
                className="rounded-lg border px-4 py-3"
                placeholder="YouTube link"
              />
              <input
                value={formData.telegram}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    telegram: e.target.value,
                  }))
                }
                className="rounded-lg border px-4 py-3"
                placeholder="Telegram link"
              />
              <input
                value={formData.workingOnText}
                onChange={(e) =>

                  setFormData((prev) => ({
                    ...prev,
                    workingOnText: e.target.value,
                  }))
                }
                className="rounded-lg border px-4 py-3 md:col-span-2"
                placeholder="Working on technologies comma separated"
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
    </>
  );
}

export default Home;
