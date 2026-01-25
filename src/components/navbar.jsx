import { useState } from "react";
import dp from "../assets/dp.png";
import { Link } from "react-scroll";
import { FiMenu, FiX } from "react-icons/fi"; // hamburger & close icons

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const scrollDuration = 800; // faster, smoother scroll

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { name: "Home", to: "home" },
    { name: "About", to: "about" },
    { name: "Projects", to: "projects" },
    { name: "Contact", to: "contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-50 shadow-md z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="home"
          smooth="linear"
          duration={scrollDuration}
          offset={-80}
          className="cursor-pointer"
          onClick={closeMenu}
        >
          <img src={dp} alt="Logo" className="h-10 w-auto object-contain" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 font-medium text-gray-700">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth="linear"
              duration={scrollDuration}
              offset={-80}
              className="cursor-pointer relative hover:text-gray-900 transition-colors"
            >
              {link.name}
              {/* Active link indicator */}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}
        </div>

        {/* Hamburger for Mobile */}
        <div className="md:hidden flex items-center">
          <button onClick={toggleMenu} className="focus:outline-none text-gray-700">
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-50 shadow-md w-full px-6 py-6 flex flex-col gap-4 animate-slide-down">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth="linear"
              duration={scrollDuration}
              offset={-80}
              className="cursor-pointer text-gray-700 text-lg font-medium hover:text-gray-900 transition"
              onClick={closeMenu}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
