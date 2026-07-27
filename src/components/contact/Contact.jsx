import React from "react";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="pt-24 pb-24 bg-[#0f172a] text-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}

        <div className="text-center mb-20">

          <p className="text-white uppercase tracking-[10px] text-3xl md:text-4xl font-extrabold">
            CONTACT
          </p>

          <h2 className="mt-4 text-2xl md:text-3xl lg:text-3xl text-blue-400">
            Let's Work Together
          </h2>

          <div className="w-40 h-1.5 bg-blue-500 rounded-full mx-auto mt-6"></div>

          <p className="max-w-3xl mx-auto mt-8 text-lg text-gray-400">
            Have a project idea or an opportunity? Feel free to contact me.
            I'm always open to discussing new projects and collaborations.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left */}

          <div className="space-y-6">

            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-blue-500 transition">

              <FaEnvelope className="text-3xl text-blue-500 mb-4" />

              <h3 className="text-2xl font-bold mb-2">
                Email
              </h3>

              <a
                href="mailto:anuragrajput.p@gmail.com"
                className="text-gray-400 hover:text-blue-400"
              >
                anuragrajput.p@gmail.com
              </a>

            </div>

            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-blue-500 transition">

              <FaGithub className="text-3xl text-blue-500 mb-4" />

              <h3 className="text-2xl font-bold mb-2">
                GitHub
              </h3>

              <a
                href="https://github.com/anurag123384"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-blue-400"
              >
                github.com/anurag123384
              </a>

            </div>

            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-blue-500 transition">

              <FaLinkedin className="text-3xl text-blue-500 mb-4" />

              <h3 className="text-2xl font-bold mb-2">
                LinkedIn
              </h3>

              <a
                href="https://www.linkedin.com/in/anurag-kumar-singh-65a22a253/"
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-blue-400"
              >
                linkedin.com/in/anurag-kumar-singh-65a22a253
              </a>

            </div>

          </div>

          {/* Right */}

          <form className="bg-slate-900 p-8 rounded-2xl border border-slate-800">

            <div className="mb-6">

              <label className="block mb-2 text-gray-300">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
              />

            </div>

            <div className="mb-6">

              <label className="block mb-2 text-gray-300">
                Email
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
              />

            </div>

            <div className="mb-6">

              <label className="block mb-2 text-gray-300">
                Message
              </label>

              <textarea
                rows="6"
                placeholder="Write your message..."
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
              ></textarea>

            </div>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 transition px-8 py-3 rounded-xl flex items-center gap-3 font-semibold"
            >
              <FaPaperPlane />
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
};

export default Contact;