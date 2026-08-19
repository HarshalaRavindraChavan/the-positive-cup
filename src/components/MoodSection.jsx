import MoodCard from "./MoodCard";

function MoodSection() {
  const moods = [
    {
      emoji: "🌅",
      title: "Morning Motivation",
    },
    {
      emoji: "🌿",
      title: "Peace & Calm",
    },
    {
      emoji: "🤎",
      title: "Gratitude",
    },
    {
      emoji: "✨",
      title: "Self Love",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-4xl font-bold text-center text-[#6F4E37] mb-4">
        ☕ Choose Your Mood
      </h2>

      <p className="text-center text-gray-600 mb-12">
        Pick a vibe and discover positivity made for your moment.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {moods.map((mood, index) => (
          <MoodCard
            key={index}
            emoji={mood.emoji}
            title={mood.title}
          />
        ))}
      </div>
    </section>
  );
}

export default MoodSection;