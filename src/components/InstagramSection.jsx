import { motion } from "framer-motion";

function InstagramSection() {
  const posts = [
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085",
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93",
    "https://images.unsplash.com/photo-1511920170033-f8396924c348",
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-4xl font-bold text-center text-[#6F4E37] mb-4">
        📸 Chai Moments
      </h2>

      <p className="text-center text-gray-600 mb-12">
        A glimpse of warmth, positivity, and beautiful chai moments.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((post, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.15,
            }}
            whileHover={{
              y: -8,
            }}
            className="overflow-hidden rounded-3xl shadow-md hover:shadow-xl"
          >
            <motion.img
              src={post}
              alt="Chai Moment"
              whileHover={{
                scale: 1.08,
              }}
              transition={{
                duration: 0.4,
              }}
              className="w-full h-72 object-cover"
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default InstagramSection;