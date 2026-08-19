function Navbar() {
  return (
    <nav className="max-w-7xl mx-auto px-6 md:px-12 py-4">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-3xl md:text-4xl font-bold text-[#6F4E37]">
          ☕ The Positive Cup
        </h1>

        {/* Navigation */}
        <div className="flex items-center gap-8">
          <a
            href="#"
            className="text-[#6F4E37] hover:text-[#D4A017] transition-all duration-300"
          >
            Home
          </a>

          <a
            href="#"
            className="text-[#6F4E37] hover:text-[#D4A017] transition-all duration-300"
          >
            Quotes
          </a>

          <a
            href="#"
            className="text-[#6F4E37] hover:text-[#D4A017] transition-all duration-300"
          >
            Stories
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;