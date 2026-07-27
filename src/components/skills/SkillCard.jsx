import { motion } from "framer-motion";

function SkillCard({ icon, name }) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.03 }}
      transition={{ duration: 0.3 }}
      className="group bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center hover:border-blue-500 hover:shadow-[0_0_25px_rgba(59,130,246,0.35)] transition-all duration-300 cursor-pointer"
    >
      <div className="text-5xl text-blue-400 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>

      <h3 className="mt-5 text-lg font-semibold text-white">
        {name}
      </h3>
    </motion.div>
  );
}

export default SkillCard;