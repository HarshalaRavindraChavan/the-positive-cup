import { motion } from "framer-motion";
import chaiImage from "../assets/chai.png";

function Hero() {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-12 pb-8">
      <div className="grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <span className="inline-block bg-[#F3E8DD] text-[#6F4E37] px-4 py-2 rounded-full text-sm font-medium">
            ☕ Welcome to The Positive Cup
          </span>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mt-6 text-5xl md:text-7xl font-bold text-[#6F4E37] leading-tight font-serif"
          >
            Little Moments.
            <br />
            Big Happiness.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-6 text-lg md:text-xl text-gray-600 max-w-lg"
          >
            A cozy corner for positivity, chai, mindful living,
            and beautiful everyday moments.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#6F4E37] text-white px-8 py-4 rounded-full transition-all duration-300"
            >
              Explore Positivity ☕
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border border-[#6F4E37] text-[#6F4E37] px-8 py-4 rounded-full hover:bg-[#6F4E37] hover:text-white transition-all duration-300"
            >
              Read Quotes ✨
            </motion.button>
          </motion.div>
        </div>

        {/* Right Side */}
        <div className="flex justify-center items-center">
          <div className="relative">
            {/* Glow Effect */}
            <div className="absolute inset-0 bg-[#E8D5C4] blur-3xl rounded-full opacity-50"></div>

            {/* Chai Image */}
            <motion.img
              src={chaiImage}
              alt="Chai Cup"
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative w-[350px] md:w-[480px] drop-shadow-2xl"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;