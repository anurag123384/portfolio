import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaCode,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiPostman,
} from "react-icons/si";

const frontendSkills = [
  { name: "React.js", icon: <FaReact /> },
  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "HTML5", icon: <FaHtml5 /> },
  { name: "CSS3", icon: <FaCss3Alt /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  { name: "Bootstrap", icon: <FaBootstrap /> },
];

const backendSkills = [
  { name: "Node.js", icon: <FaNodeJs /> },
  { name: "Express.js", icon: <SiExpress /> },
  { name: "MongoDB", icon: <SiMongodb /> },
];

const tools = [
  { name: "Git", icon: <FaGitAlt /> },
  { name: "GitHub", icon: <FaGithub /> },
  { name: "VS Code", icon: <FaCode /> },
  { name: "Postman", icon: <SiPostman /> },
];

function Skills() {
  return (
    <section
      id="skills"
      className="relative bg-[#050B1F] py-20 overflow-hidden"
    >
      {/* Background Glow */}

      <div className="absolute top-0 left-0 w-[450px] h-[450px] rounded-full bg-blue-600/10 blur-[170px]"></div>

      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full bg-cyan-500/10 blur-[170px]"></div>

      <div className="relative max-w-7xl mx-auto px-8">

        {/* Heading */}

        <div className="text-center pt-24 mb-20">

          <h2 className="text-6xl font-black pt-30 text-white">
            MY SKILLS
          </h2>

          <div className="flex justify-center items-center gap-3 mt-5">

            <div className="w-24 h-[2px] bg-blue-500"></div>

            <div className="w-3 h-3 rounded-full bg-blue-500"></div>

            <div className="w-24 h-[2px] bg-blue-500"></div>

          </div>

          <h3 className="mt-4 text-2xl md:text-3xl lg:text-3xl text-blue-400">
            Technologies I Work With
          </h3>

          <p className="mt-8 max-w-3xl mx-auto text-lg leading-9 text-gray-400">
            Building modern, scalable and responsive web applications
            using today's technologies while continuously improving my
            development skills.
          </p>

        </div>

        {/* Frontend */}

        <div>

          <h3 className="text-center text-3xl font-bold text-blue-400 mb-10">
            Frontend Development
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">

            {frontendSkills.map((skill) => (

              <div
                key={skill.name}
                className="group bg-[#0B122B] border border-slate-800 rounded-3xl p-8 flex flex-col items-center justify-center hover:border-blue-500 hover:-translate-y-2 transition-all duration-300"
              >

                <div className="text-6xl text-blue-500 group-hover:scale-110 transition-all">

                  {skill.icon}

                </div>

                <h4 className="mt-6 text-xl font-semibold text-white">

                  {skill.name}

                </h4>

              </div>

            ))}

          </div>

        </div>

        {/* Backend */}

        <div className="mt-24">

          <h3 className="text-center text-3xl font-bold text-blue-400 mb-10">
            Backend Development
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {backendSkills.map((skill) => (

              <div
                key={skill.name}
                className="group bg-[#0B122B] border border-slate-800 rounded-3xl p-8 flex flex-col items-center justify-center hover:border-blue-500 hover:-translate-y-2 transition-all duration-300"
              >

                <div className="text-6xl text-blue-500 group-hover:scale-110 transition-all">

                  {skill.icon}

                </div>

                <h4 className="mt-6 text-xl font-semibold text-white">

                  {skill.name}

                </h4>

              </div>

            ))}

          </div>

        </div>

        {/* Tools & Platforms */}

        <div className="mt-24">

          <h3 className="text-center text-3xl font-bold text-blue-400 mb-10">

            Tools & Platforms

          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

            {tools.map((skill) => (

              <div
                key={skill.name}
                className="group bg-[#0B122B] border border-slate-800 rounded-3xl p-8 flex flex-col items-center justify-center hover:border-blue-500 hover:-translate-y-2 transition-all duration-300"
              >

                <div className="text-6xl text-blue-500 group-hover:scale-110 transition-all">

                  {skill.icon}

                </div>

                <h4 className="mt-6 text-xl font-semibold text-white">

                  {skill.name}

                </h4>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}

export default Skills;