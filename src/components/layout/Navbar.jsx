import React, { useEffect, useState } from "react";
import { FaBars, FaTimes, FaDownload } from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Skills", link: "#skills" },
    { name: "Experience", link: "#experience" },
    { name: "Projects", link: "#projects" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#020617]/90 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="grid grid-cols-2 lg:grid-cols-3 items-center h-20">

          {/* Left Empty (Logo Removed) */}

          <div className="hidden lg:block"></div>

          {/* Desktop Navigation */}

          <nav className="hidden lg:flex justify-center items-center gap-8">

            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.link}
                className="text-gray-300 hover:text-blue-500 transition font-medium"
              >
                {item.name}
              </a>
            ))}

          </nav>

          {/* Right Resume */}

          <div className="hidden lg:flex justify-end">

            <a
              href="/resume.pdf"
              download
              className="bg-blue-600 hover:bg-blue-700 transition px-5 py-2.5 rounded-xl flex items-center gap-2 font-semibold"
            >
              <FaDownload />
              Resume
            </a>

          </div>

          {/* Mobile Left */}

          <div className="lg:hidden text-2xl font-bold">
            Portfolio
          </div>

          {/* Mobile Right */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden justify-self-end text-2xl"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>

        {/* Mobile Menu */}
                {menuOpen && (
          <div className="lg:hidden bg-[#020617] border-t border-slate-800">

            <nav className="flex flex-col py-6">

              {navLinks.map((item) => (
                <a
                  key={item.name}
                  href={item.link}
                  onClick={() => setMenuOpen(false)}
                  className="px-6 py-4 text-gray-300 hover:text-blue-500 hover:bg-slate-900 transition"
                >
                  {item.name}
                </a>
              ))}

              <div className="px-6 pt-5">

                <a
                  href="/resume.pdf"
                  download
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 transition px-5 py-3 rounded-xl font-semibold"
                >
                  <FaDownload />
                  Resume
                </a>

              </div>

            </nav>

          </div>
        )}

      </div>
    </header>
  );
};

export default Navbar;