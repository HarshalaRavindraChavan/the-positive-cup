import { motion } from "framer-motion";
import { useState } from "react";

const quotes = [
  "Every sip is a reminder to slow down and enjoy the moment.",
  "Happiness grows in small moments.",
  "A warm cup and a peaceful mind can change the day.",
  "Kindness is free. Sprinkle it everywhere.",
  "Little moments create beautiful memories.",
];

function QuoteCard() {
  const [quote, setQuote] = useState(quotes[0]);

  const generateQuote = () => {
    const random =
      quotes[Math.floor(Math.random() * quotes.length)];

    setQuote(random);
  };

  return (
    <section className="max-w-4xl mx-auto px-6 pt-2 pb-12">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-white rounded-3xl shadow-lg p-10 text-center"
      >
        <h2 className="text-3xl font-bold text-[#6F4E37] mb-4">
          ✨ Quote of the Day
        </h2>

        <p className="text-xl text-gray-600 italic min-h-[60px]">
          "{quote}"
        </p>

        <button
          onClick={generateQuote}
          className="mt-8 bg-[#6F4E37] text-white px-6 py-3 rounded-full hover:scale-105 transition-all duration-300"
        >
          New Quote ✨
        </button>
      </motion.div>
    </section>
  );
}

export default QuoteCard;