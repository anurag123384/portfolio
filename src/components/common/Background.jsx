import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaArrowDown } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import profile from "../../assets/images/profile.png";
import Background from "../common/Background";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-slate-950 overflow-hidden flex items-center"
    >
      <Background />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid lg:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-blue-500 text-xl mb-4">
            👋 Hello, I'm
          </p>

          <h1 className="text-6xl lg:text-8xl font-extrabold leading-tight">
            Anurag
            <br />
            Kumar Singh
          </h1>

          <div className="text-3xl text-blue-400 font-semibold mt-6 min-h-[70px]">
            <TypeAnimation
              sequence={[
                "Full Stack MERN Developer",
                2000,
                "React Developer",
                2000,
                "Node.js Developer",
                2000,
                "Backend Developer",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />
          </div>

          <p className="text-gray-400 text-lg leading-8 mt-6 max-w-xl">
            Passionate Full Stack MERN Developer who builds modern,
            scalable, responsive and user-friendly web applications
            using React, Node.js, Express.js and MongoDB.
          </p>

          <div className="flex flex-wrap gap-5 mt-10">
            <a
              href="#projects"
              className="px-8 py-4 bg-blue-600 rounded-xl hover:bg-blue-700 transition duration-300 font-semibold"
            >
              View Projects
            </a>

            <a
              href="/resume.pdf"
              className="px-8 py-4 border border-blue-500 rounded-xl hover:bg-blue-600 transition duration-300 font-semibold"
            >
              Download Resume
            </a>
          </div>

          <div className="flex gap-6 mt-10 text-3xl">
            <a
              href="https://github.com/"
              className="hover:text-blue-500 transition"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/"
              className="hover:text-blue-500 transition"
            >
              <FaLinkedin />
            </a>

            <a
              href="mailto:example@gmail.com"
              className="hover:text-blue-500 transition"
            >
              <MdEmail />
            </a>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="relative">

            <div className="absolute -inset-6 bg-blue-600 rounded-full blur-3xl opacity-30 animate-pulse"></div>

            <img
              src={profile}
              alt="Profile"
              className="relative w-80 h-80 lg:w-[420px] lg:h-[420px] rounded-full border-4 border-blue-500 object-cover shadow-[0_0_50px_rgba(59,130,246,0.5)]"
            />

          </div>
        </motion.div>

      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-4xl text-blue-500 animate-bounce">
        <FaArrowDown />
      </div>
    </section>
  );
}

export default Hero;