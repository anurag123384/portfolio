import { TypeAnimation } from "react-type-animation";

import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaPaperPlane,
  FaDownload,
  FaCertificate,
} from "react-icons/fa";

import profile from "../../assets/images/profile.png";
import certificate from "../../assets/certificates/certificate1.jpeg";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#050B1F] overflow-hidden flex items-center"
    >
      {/* Background */}

      <div className="absolute inset-0">

        <div className="absolute -left-32 top-0 w-[500px] h-[500px] rounded-full bg-blue-600/10 blur-[170px]"></div>

        <div className="absolute right-0 bottom-0 w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[170px]"></div>

      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-36 pb-20">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}

          <div>

            <div className="inline-flex items-center px-5 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium">

              👋 Welcome To My Portfolio

            </div>

            <h2 className="mt-8 text-5xl md:text-6xl lg:text-7xl font-black text-white">

              Hi, I'm

            </h2>

            <h1 className="mt-4 text-5xl lg:text-6xl font-black text-blue-500 leading-tight">

              Anurag Kumar Singh

            </h1>

            <div className="mt-6 flex items-center gap-3">

              <div className="w-1 h-8 rounded-full bg-blue-500"></div>

              <div className="text-2xl font-semibold text-blue-400">

                <TypeAnimation
                  sequence={[
                    "Full Stack MERN Developer",
                    2000,
                    "React.js Developer",
                    2000,
                    "Node.js Developer",
                    2000,
                    "Open To Work",
                    2000,
                  ]}
                  speed={50}
                  repeat={Infinity}
                />

              </div>

            </div>

            <p className="mt-8 max-w-xl text-lg leading-9 text-gray-400">

              Passionate Full Stack MERN Developer focused on building
              modern, scalable and responsive web applications using
              React.js, Node.js, Express.js and MongoDB.

            </p>

            {/* Buttons */}

            <div className="flex flex-wrap gap-4 mt-10">

              <a
                href="#contact"
                className="flex items-center gap-2 px-7 py-4 rounded-xl bg-blue-600 hover:bg-blue-700 transition duration-300 font-semibold"
              >
                <FaPaperPlane />
                Contact Me
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-7 py-4 rounded-xl border border-blue-500 text-blue-400 hover:bg-blue-600 hover:text-white transition duration-300 font-semibold"
              >
                <FaDownload />
                Resume
              </a>

              <a
                href={certificate}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-7 py-4 rounded-xl border border-yellow-500 text-yellow-400 hover:bg-yellow-500 hover:text-black transition duration-300 font-semibold"
              >
                <FaCertificate />
                Certificates
              </a>

            </div>

            {/* Social */}

            <div className="mt-12">

              <p className="text-gray-400 mb-5">

                Connect With Me

              </p>

              <div className="flex gap-5">
                                <a
                  href="https://github.com/anurag123384"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full border border-slate-700 bg-[#0B122B] flex items-center justify-center hover:border-blue-500 hover:text-blue-400 transition duration-300"
                >
                  <FaGithub />
                </a>

                <a
                  href="https://www.linkedin.com/in/anurag-kumar-singh-65a22a253/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full border border-slate-700 bg-[#0B122B] flex items-center justify-center hover:border-blue-500 hover:text-blue-400 transition duration-300"
                >
                  <FaLinkedinIn />
                </a>

                <a
                  href="mailto:anuragrajput.p@gmail.com"
                  className="w-12 h-12 rounded-full border border-slate-700 bg-[#0B122B] flex items-center justify-center hover:border-blue-500 hover:text-blue-400 transition duration-300"
                >
                  <FaEnvelope />
                </a>

              </div>

            </div>

          </div>

          {/* Right Side */}

          <div className="flex justify-center lg:justify-end">

            <div className="relative">

              {/* Glow */}

              <div className="absolute -inset-10 rounded-full bg-blue-600/20 blur-[80px]"></div>

              {/* Profile Image */}

              <img
                src={profile}
                alt="Anurag Kumar Singh"
                className="relative w-[320px] h-[320px] md:w-[380px] md:h-[380px] lg:w-[430px] lg:h-[430px] rounded-full object-cover border-[6px] border-blue-500 shadow-[0_0_60px_rgba(59,130,246,0.45)]"
              />

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Gradient */}

      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#050B1F] to-transparent"></div>

    </section>
  );
}

export default Hero;