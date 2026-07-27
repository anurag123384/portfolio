import React from "react";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#020617] border-t border-slate-800 text-white">

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">

        <div className="grid md:grid-cols-3 gap-10">

          {/* Brand */}

          <div>

            <h2 className="text-3xl font-bold">
              Anurag
              <span className="text-blue-500">.</span>
            </h2>

            <p className="mt-5 text-gray-400 leading-8">
              Full Stack MERN Developer passionate about creating
              responsive, scalable and user-friendly web applications
              using modern technologies.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-2xl font-bold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">

              <li>
                <a href="#home" className="hover:text-blue-500 transition">
                  Home
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-blue-500 transition">
                  About
                </a>
              </li>

              <li>
                <a href="#skills" className="hover:text-blue-500 transition">
                  Skills
                </a>
              </li>

              <li>
                <a href="#projects" className="hover:text-blue-500 transition">
                  Projects
                </a>
              </li>

              <li>
                <a
                  href="#certificates"
                  className="hover:text-blue-500 transition"
                >
                  Certificates
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-blue-500 transition">
                  Contact
                </a>
              </li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-2xl font-bold mb-5">
              Connect
            </h3>

            <div className="space-y-5">

              <a
                href="mailto:anuragrajput.p@gmail.com"
                className="flex items-center gap-3 text-gray-400 hover:text-blue-500 transition"
              >
                <FaEnvelope />
                anuragrajput.p@gmail.com
              </a>

              <a
                href="https://github.com/anurag123384"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-blue-500 transition"
              >
                <FaGithub />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/anurag-kumar-singh-65a22a253/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-gray-400 hover:text-blue-500 transition"
              >
                <FaLinkedin />
                LinkedIn
              </a>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">

          <p className="text-gray-500 text-center">
            © {currentYear} Anurag Kumar Singh. All Rights Reserved.
          </p>

          <a
            href="#home"
            className="bg-blue-600 hover:bg-blue-700 p-4 rounded-full transition"
          >
            <FaArrowUp className="text-xl" />
          </a>

        </div>

      </div>

    </footer>
  );
};

export default Footer;