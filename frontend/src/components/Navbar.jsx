import React, { useState } from "react";
import { AiOutlineMenu } from "react-icons/ai";
import { IoCloseSharp } from "react-icons/io5";
import { Link } from "react-scroll";

const defaultProfile = {
  name: "Nidhi",
  tagline: "Web Developer",
  profileImage: "/photo.avif",
};

function Navbar({ onAdminLogin, onLogout, homeData }) {
  const [menu, setMenu] = useState(false);
  const profile = { ...defaultProfile, ...homeData };
  const navItems = [
    {
      id: 1,
      text: "Home",
    },
    {
      id: 2,
      text: "About",
    },
    {
      id: 3,
      text: "Portfolio",
    },
    {
      id: 4,
      text: "Experience",
    },
    {
      id: 5,
      text: "Contact",
    },
  ];
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 h-16 shadow-md fixed top-0 left-0 right-0 z-50 bg-white">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <img
              src={profile.profileImage}
              className="h-10 w-10 rounded-full object-cover"
              alt={profile.name}
            />
            <h1 className="cursor-pointer text-lg font-bold leading-5">
              {profile.name}
              <p className="text-xs font-bold">{profile.tagline}</p>
            </h1>
          </div>
          <div className="flex items-center gap-6">
            <ul className="hidden space-x-8 text-sm font-semibold md:flex">
              {navItems.map(({ id, text }) => (
                <li
                  className="hover:scale-105 duration-200 cursor-pointer"
                  key={id}
                >
                  <Link
                    to={text}
                    smooth={true}
                    duration={500}
                    offset={-70}
                    activeClass="active"
                  >
                    {text}
                  </Link>
                </li>
              ))}
            </ul>
            {onLogout && (
              <button
                type="button"
                onClick={onLogout}
                className="hidden rounded-full bg-red-600 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-red-700 md:inline-flex"
              >
                Logout
              </button>
            )}
            {onAdminLogin && (
              <button
                type="button"
                onClick={onAdminLogin}
                className="hidden rounded-full bg-black px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-slate-700 md:inline-flex"
              >
                Admin Login
              </button>
            )}
            <div onClick={() => setMenu(!menu)} className="md:hidden cursor-pointer">
              {menu ? <IoCloseSharp size={24} /> : <AiOutlineMenu size={24} />}
            </div>
          </div>
        </div>
        {menu && (
          <div className="bg-white">
            <ul className="md:hidden flex flex-col h-screen items-center justify-center space-y-3 text-xl">
              {navItems.map(({ id, text }) => (
                <li
                  className="hover:scale-105 duration-200 font-semibold cursor-pointer"
                  key={id}
                >
                  <Link
                    onClick={() => setMenu(!menu)}
                    to={text}
                    smooth={true}
                    duration={500}
                    offset={-70}
                    activeClass="active"
                  >
                    {text}
                  </Link>
                </li>
              ))}
              {onLogout && (
                <li>
                  <button
                    type="button"
                    onClick={onLogout}
                    className="rounded-full bg-red-600 px-5 py-2 text-base font-semibold text-white"
                  >
                    Logout
                  </button>
                </li>
              )}
              {onAdminLogin && (
                <li>
                  <button
                    type="button"
                    onClick={() => {
                      setMenu(false);
                      onAdminLogin();
                    }}
                    className="rounded-full bg-black px-5 py-2 text-base font-semibold text-white"
                  >
                    Admin Login
                  </button>
                </li>
              )}
            </ul>
          </div>
        )}
      </div>
    </>
  );
}

export default Navbar;
