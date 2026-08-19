function Footer() {
  return (
    <footer className="mt-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="border-t border-[#E8DDD2] py-8">

          <div className="flex flex-col md:flex-row items-center justify-between gap-4">

            {/* Brand */}
            <div className="text-center md:text-left">
              <h3 className="text-lg font-semibold text-[#6F4E37]">
                ☕ The Positive Cup
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                Little Moments. Big Happiness.
              </p>
            </div>

            {/* Links */}
            <div className="flex items-center gap-6 text-sm">
              <a
                href="#"
                className="text-gray-500 hover:text-[#6F4E37] transition-colors"
              >
                Instagram
              </a>

              <a
                href="#"
                className="text-gray-500 hover:text-[#6F4E37] transition-colors"
              >
                Quotes
              </a>

              <a
                href="#"
                className="text-gray-500 hover:text-[#6F4E37] transition-colors"
              >
                Stories
              </a>
            </div>

          </div>

          {/* Copyright */}
          <div className="mt-6 text-center text-xs text-gray-400">
            © 2026 The Positive Cup
          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;