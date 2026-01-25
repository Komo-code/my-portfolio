import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-300 px-6 md:px-16 py-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Left: Name / Copyright */}
        <p className="text-gray-700 text-sm md:text-base text-center md:text-left">
          © {new Date().getFullYear()} Joseph Komo. All rights reserved.
        </p>

        {/* Center: Quick Links */}
        <div className="flex flex-wrap gap-4 text-gray-700 text-sm md:text-base justify-center">
          <a href="#home" className="hover:text-gray-900 transition-colors">
            Home
          </a>
          <a href="#about" className="hover:text-gray-900 transition-colors">
            About
          </a>
          <a href="#projects" className="hover:text-gray-900 transition-colors">
            Projects
          </a>
          <a href="#contact" className="hover:text-gray-900 transition-colors">
            Contact
          </a>
        </div>

        {/* Right: Social Links */}
        <div className="flex gap-4 justify-center md:justify-end">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-gray-900 transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-700 hover:text-gray-900 transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
