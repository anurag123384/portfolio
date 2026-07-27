import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="pt-24 pb-24 bg-[#020617] text-white"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* ===== Heading ===== */}

        <div className="text-center mb-20">

          <p className="text-white uppercase tracking-[12px] text-2xl md:text-3xl lg:text-4xl font-bold">
  ABOUT ME
</p>

         <h2 className="mt-4 text-2xl md:text-3xl lg:text-3xl text-blue-400">
  Get To Know Me
</h2>
          <div className="w-40 h-1.5 bg-blue-500 rounded-full mx-auto mt-6"></div>

          <p className="max-w-3xl mx-auto mt-8 text-lg md:text-xl text-gray-400 leading-8">
            Passionate about building modern, scalable and responsive web
            applications with the MERN Stack while continuously learning new
            technologies and improving my development skills.
          </p>

        </div>

        {/* ===== Content ===== */}

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side */}

          <div>

            <h3 className="text-4xl font-bold mb-6">
              Full Stack MERN Developer
            </h3>

            <p className="text-lg text-gray-300 leading-8 mb-6">
              I'm
              <span className="text-blue-500 font-semibold">
                {" "}Anurag Kumar Singh
              </span>
              , a passionate Full Stack MERN Developer dedicated to creating
              modern, responsive and scalable web applications using React.js,
              Node.js, Express.js and MongoDB.
            </p>

            <p className="text-lg text-gray-300 leading-8 mb-6">
              I enjoy transforming ideas into real-world applications through
              clean code, intuitive user interfaces and efficient backend
              architecture. Every project helps me improve my problem-solving
              abilities and development skills.
            </p>

            <p className="text-lg text-gray-300 leading-8">
              My goal is to join a forward-thinking software company where I
              can contribute to impactful products, collaborate with talented
              developers and continue growing as a Full Stack MERN Developer.
            </p>

          </div>

          {/* Right Side */}

          <div className="grid grid-cols-2 gap-6">

            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">

              <h3 className="text-5xl font-bold text-blue-500">
                MERN
              </h3>

              <p className="mt-4 text-gray-300 text-lg">
                Full Stack Development
              </p>

            </div>

            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">

              <h3 className="text-5xl font-bold text-blue-500">
                React
              </h3>

              <p className="mt-4 text-gray-300 text-lg">
                Modern Frontend UI
              </p>

            </div>

            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">

              <h3 className="text-5xl font-bold text-blue-500">
                Node
              </h3>

              <p className="mt-4 text-gray-300 text-lg">
                Backend & REST APIs
              </p>

            </div>

            <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300">

              <h3 className="text-5xl font-bold text-blue-500">
                MongoDB
              </h3>

              <p className="mt-4 text-gray-300 text-lg">
                Database Management
              </p>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;