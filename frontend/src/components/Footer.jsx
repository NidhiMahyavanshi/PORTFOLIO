import React from "react";
import { FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa6";
import { Link } from "react-scroll";

const currentYear = new Date().getFullYear();

const footer = {
  brandName: "Nidhi",
  role: "Web Developer",
  tagline:
    "A professional MERN portfolio showcasing skills, projects, experience, and contact details through a clean responsive interface.",
  email: "22bmiit217@gmail.com",
  phone: "+91 9638275962",
  socialLinks: {
    facebook: "https://www.facebook.com/",
    twitter: "https://x.com/",
    instagram: "https://www.instagram.com/",
    linkedin: "https://www.linkedin.com/",
  },
};

const quickLinks = ["Home", "About", "Portfolio", "Experience", "Contact"];

function Footer() {
  return (
    <>
      <hr />
      <footer className="bg-slate-950 py-12 text-white">
        <div className="max-w-screen-2xl container mx-auto px-4 md:px-20">
          <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
            <div>
              <h2 className="text-2xl font-bold">
                {footer.brandName}{" "}
                <span className="text-blue-400">| {footer.role}</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
                {footer.tagline}
              </p>
              <div className="mt-6 flex space-x-4">
                <SocialLink href={footer.socialLinks.facebook} label="Facebook">
                  <FaFacebook size={22} />
                </SocialLink>
                <SocialLink href={footer.socialLinks.twitter} label="Twitter">
                  <FaTwitter size={22} />
                </SocialLink>
                <SocialLink href={footer.socialLinks.instagram} label="Instagram">
                  <FaInstagram size={22} />
                </SocialLink>
                <SocialLink href={footer.socialLinks.linkedin} label="LinkedIn">
                  <FaLinkedinIn size={22} />
                </SocialLink>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-white">Quick Links</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                {quickLinks.map((item) => (
                  <li key={item}>
                    <Link
                      to={item}
                      smooth={true}
                      duration={500}
                      offset={-70}
                      className="cursor-pointer transition hover:text-blue-400"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-white">Contact</h3>
              <div className="mt-4 space-y-3 text-sm text-slate-300">
                <a
                  href={`mailto:${footer.email}`}
                  className="flex items-center gap-3 transition hover:text-blue-400"
                >
                  <FaEnvelope /> {footer.email}
                </a>
                <a
                  href={`tel:${footer.phone}`}
                  className="flex items-center gap-3 transition hover:text-blue-400"
                >
                  <FaPhoneAlt /> {footer.phone}
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-slate-800 pt-6 text-center text-sm text-slate-400">
            &copy; {currentYear} {footer.brandName}. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}

function SocialLink({ href, label, children }) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noreferrer"
      className="rounded-full bg-white/10 p-3 text-slate-200 transition hover:-translate-y-1 hover:bg-blue-600 hover:text-white"
    >
      {children}
    </a>
  );
}

export default Footer;
