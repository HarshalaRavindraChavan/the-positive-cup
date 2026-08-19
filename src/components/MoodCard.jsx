import { motion } from "framer-motion";

function MoodCard({ emoji, title }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{
        y: -8,
        scale: 1.03,
      }}
      whileTap={{
        scale: 0.98,
      }}
      className="
        bg-[#FFFDF9]
        border border-[#E8DDD2]
        hover:border-[#D4A017]
        p-8
        rounded-3xl
        shadow-md
        hover:shadow-xl
        transition-all
        duration-300
        cursor-pointer
      "
    >
      <motion.div
        whileHover={{ rotate: 8 }}
        transition={{ duration: 0.2 }}
        className="text-5xl mb-4"
      >
        {emoji}
      </motion.div>

      <h3 className="text-xl font-semibold text-[#6F4E37]">
        {title}
      </h3>
    </motion.div>
  );
}

export default MoodCard;