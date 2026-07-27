import React from "react";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";

const Experience = () => {
  return (
    <section
      id="experience"
      className="pt-24 pb-24 bg-[#0f172a] text-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}

        <div className="text-center mb-20">

          <p className="text-white uppercase tracking-[10px] text-3xl md:text-4xl font-extrabold">
            EXPERIENCE
          </p>

          <h2 className="mt-4 text-2xl md:text-3xl lg:text-3xl text-blue-400">
            My Journey
          </h2>

          <div className="w-40 h-1.5 bg-blue-500 rounded-full mx-auto mt-6"></div>

          <p className="max-w-3xl mx-auto mt-8 text-lg text-gray-400 leading-8">
            My internship experience and educational journey that shaped my
            skills as a Full Stack MERN Developer.
          </p>

        </div>

        {/* Experience Layout */}

        <div className="grid lg:grid-cols-[1fr_120px_1fr] gap-10 items-start">

          {/* LEFT SIDE */}

          <div>

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 transition-all duration-300 shadow-xl">

              <span className="text-blue-400 font-semibold">
                January 2026 – June 2026
              </span>

              <h3 className="text-3xl font-bold mt-4">
                Full Stack MERN Developer Intern
              </h3>

              <h4 className="text-xl text-blue-400 mt-3">
                Digital Mind 360
              </h4>

              <div className="w-20 h-1 bg-blue-500 rounded-full my-6"></div>

              <ul className="space-y-3 text-gray-300 leading-8">

                <li>• Developed responsive MERN Stack web applications.</li>

                <li>• Built reusable React.js components.</li>

                <li>• Integrated REST APIs with Express.js.</li>

                <li>• Worked with MongoDB database management.</li>

                <li>• Collaborated with developers using Git & GitHub.</li>

              </ul>

            </div>

          </div>

          {/* CENTER TIMELINE */}

          <div className="hidden lg:flex flex-col items-center">

            <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center shadow-lg border-4 border-[#0f172a]">

              <FaBriefcase className="text-3xl" />

            </div>

            <div className="w-1 h-44 bg-blue-500"></div>

            <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center shadow-lg border-4 border-[#0f172a]">

              <FaBriefcase className="text-3xl" />

            </div>

            <div className="w-1 h-44 bg-blue-500"></div>

            <div className="w-20 h-20 rounded-full bg-blue-600 flex items-center justify-center shadow-lg border-4 border-[#0f172a]">

              <FaGraduationCap className="text-3xl" />

            </div>

          </div>

          {/* RIGHT SIDE */}
                    <div className="space-y-10">

            {/* Grastech */}

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 transition-all duration-300 shadow-xl">

              <span className="text-blue-400 font-semibold">
                June 2025 – July 2025
              </span>

              <h3 className="text-3xl font-bold mt-4">
                Full Stack MERN Developer Intern
              </h3>

              <h4 className="text-xl text-blue-400 mt-3">
                Grastech
              </h4>

              <div className="w-20 h-1 bg-blue-500 rounded-full my-6"></div>

              <ul className="space-y-3 text-gray-300 leading-8">

                <li>• Developed responsive MERN Stack web applications.</li>

                <li>• Built REST APIs using Node.js & Express.js.</li>

                <li>• Worked with MongoDB database management.</li>

                <li>• Collaborated with developers on real-world projects.</li>

              </ul>

            </div>

            {/* Education */}

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 transition-all duration-300 shadow-xl">

              <span className="text-blue-400 font-semibold">
                2022 – 2026
              </span>

              <h3 className="text-3xl font-bold mt-4">
                Bachelor of Technology
              </h3>

              <h4 className="text-xl text-blue-400 mt-3">
                Computer Science & Engineering
              </h4>

              <div className="w-20 h-1 bg-blue-500 rounded-full my-6"></div>

              <p className="text-gray-300 leading-8">
                Successfully completed my Bachelor of Technology in Computer
                Science & Engineering with a strong foundation in programming,
                data structures, algorithms, web development, database
                management and software engineering.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Experience;