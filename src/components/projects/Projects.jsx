import React from "react";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Hospital Management System",
    description:
      "A complete MERN Stack application for managing patients, doctors, appointments and authentication with a responsive dashboard.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/anurag123384",
    live: "#",
  },
  {
    title: "AI Virtual Assistant",
    description:
      "An AI-powered assistant built with React and Gemini API supporting text-based interaction with a clean and modern interface.",
    tech: ["React", "Gemini API", "JavaScript"],
    github: "https://github.com/anurag123384",
    live: "#",
  },
  {
    title: "Crop Yield Prediction",
    description:
      "Machine Learning based crop yield prediction system using environmental parameters with an easy-to-use frontend.",
    tech: ["React", "Node.js", "MongoDB", "ML"],
    github: "https://github.com/anurag123384",
    live: "#",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="pt-24 pb-24 bg-[#0f172a] text-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="text-center mb-20 pt-30">
          <p className="text-white uppercase tracking-[10px] text-3xl md:text-4xl font-extrabold">
            PROJECTS
          </p>

          <h2 className="mt-4 text-2xl md:text-3xl lg:text-3xl text-blue-400 ">
            My Recent Work
          </h2>

          <div className="w-40 h-1.5 bg-blue-500 rounded-full mx-auto mt-6"></div>

          <p className="max-w-3xl mx-auto mt-8 text-lg text-gray-400">
            A selection of projects showcasing my experience in full-stack web
            development, APIs and modern UI design.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 leading-7 mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((item, i) => (
                  <span
                    key={i}
                    className="bg-blue-600/20 text-blue-400 px-3 py-1 rounded-full text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 border border-blue-500 px-4 py-2 rounded-lg hover:bg-blue-500"
                >
                  <FaExternalLinkAlt />
                  Live
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;