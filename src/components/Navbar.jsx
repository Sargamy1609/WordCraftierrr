import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const MobileMenu = ({
  isOpen,
  onClose,
  mobileDropdown,
  toggleMobileDropdown,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 w-screen h-screen bg-white z-[99999]">
      <div className="h-full flex flex-col">
        {/* Top Bar with Logo and Close Button */}
        <div className="flex items-center justify-between py-6 px-8 border-b border-gray-100">
          <Link
            to="/"
            className="text-[var(--color-black)] text-3xl font-black"
          >
            WORDCRAFTIER
            <span className="text-[var(--color-accent)] font-black">.</span>
          </Link>
          <button
            onClick={onClose}
            className="text-[var(--color-black)] p-2 hover:text-[var(--color-accent)] transition-colors"
            aria-label="Close menu"
          >
            <svg
              className="w-7 h-7"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>

        {/* Centered Menu Links */}
        <div className="flex-grow flex flex-col items-center py-4">
          <div className="text-center space-y-4">
            <Link
              to="/"
              className="block text-2xl text-[var(--color-accent)] font-medium"
              onClick={onClose}
            >
              Home
            </Link>
            <Link
              to="/about"
              className="block text-2xl text-[var(--color-black)] hover:text-[var(--color-accent)] transition-colors"
              onClick={onClose}
            >
              About Us
            </Link>
            <Link
              to="/services"
              className="block text-2xl text-[var(--color-black)] hover:text-[var(--color-accent)] transition-colors"
              onClick={onClose}
            >
              Services
            </Link>

            {/* Projects Dropdown */}
            {/* <div className="relative">
              <button 
                onClick={() => toggleMobileDropdown('projects')}
                className="flex items-center justify-center text-2xl text-[var(--color-black)] hover:text-[var(--color-accent)] transition-colors"
              >
                Projects
                <svg 
                  className={`w-5 h-5 ml-2 transition-transform duration-200 ${
                    mobileDropdown === 'projects' ? 'rotate-180' : ''
                  }`} 
                  viewBox="0 0 20 20" 
                  fill="currentColor"
                >
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
              <div className={`mt-2 space-y-4 overflow-hidden transition-all duration-300 ${
                mobileDropdown === 'projects' ? 'max-h-48 opacity-100' : 'max-h-0 opacity-0'
              }`}>
                <Link 
                  to="/projects/all" 
                  className="block text-xl text-[var(--color-black)] hover:text-[var(--color-accent)] transition-colors"
                  onClick={onClose}
                >
                  All Projects
                </Link>
                <Link 
                  to="/projects/recent" 
                  className="block text-xl text-[var(--color-black)] hover:text-[var(--color-accent)] transition-colors"
                  onClick={onClose}
                >
                  Recent Projects
                </Link>
              </div>
            </div> */}

            {/* Pages Dropdown */}
            {/* <div className="relative">
              <button
                onClick={() => toggleMobileDropdown("pages")}
                className="flex items-center justify-center text-2xl text-[var(--color-black)] hover:text-[var(--color-accent)] transition-colors"
              >
                Pages
                <svg
                  className={`w-5 h-5 ml-2 transition-transform duration-200 ${
                    mobileDropdown === "pages" ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
              <div
                className={`mt-2 space-y-4 overflow-hidden transition-all duration-300 ${
                  mobileDropdown === "pages"
                    ? "max-h-48 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <Link
                  to="/team"
                  className="block text-xl text-[var(--color-black)] hover:text-[var(--color-accent)] transition-colors"
                  onClick={onClose}
                >
                  Team
                </Link>
                <Link
                  to="/pricing"
                  className="block text-xl text-[var(--color-black)] hover:text-[var(--color-accent)] transition-colors"
                  onClick={onClose}
                >
                  Pricing
                </Link>
                <Link
                  to="/faq"
                  className="block text-xl text-[var(--color-black)] hover:text-[var(--color-accent)] transition-colors"
                  onClick={onClose}
                >
                  FAQ
                </Link>
              </div>
            </div> */}

            {/* Blog Dropdown */}
            {/* <div className="relative">
              <button
                onClick={() => toggleMobileDropdown("blog")}
                className="flex items-center justify-center text-2xl text-[var(--color-black)] hover:text-[var(--color-accent)] transition-colors"
              >
                Blog
                <svg
                  className={`w-5 h-5 ml-2 transition-transform duration-200 ${
                    mobileDropdown === "blog" ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
              <div
                className={`mt-2 space-y-4 overflow-hidden transition-all duration-300 ${
                  mobileDropdown === "blog"
                    ? "max-h-48 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <Link
                  to="/blog/all"
                  className="block text-xl text-[var(--color-black)] hover:text-[var(--color-accent)] transition-colors"
                  onClick={onClose}
                >
                  All Posts
                </Link>
                <Link
                  to="/blog/latest"
                  className="block text-xl text-[var(--color-black)] hover:text-[var(--color-accent)] transition-colors"
                  onClick={onClose}
                >
                  Latest Posts
                </Link>
              </div>
            </div> */}

            <Link
              to="/contact"
              className="block text-2xl text-[var(--color-black)] hover:text-[var(--color-accent)] transition-colors"
              onClick={onClose}
            >
              Contact
            </Link>
          </div>

          {/* Mobile Contact Info & CTA */}
          <div className="fixed bottom-0 left-0 right-0 px-8 py-6 bg-white border-t border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center">
                <div className="mr-3">
                  <svg
                    className="w-10 h-10 text-[var(--color-accent)]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-[var(--color-black)]">
                    Free Consultation
                  </p>
                <a
                  href="https://wa.me/447459188286"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-semibold text-[var(--color-black)] hover:text-[var(--color-accent)] transition-colors"
                >
                  +44 7459188286
                </a>
                </div>
              </div>
              <Link
                to="/contact"
                className="bg-[var(--color-accent)] text-[var(--color-white)] px-8 py-4 hover:bg-opacity-90 transition-colors"
                onClick={onClose}
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Navbar = () => {
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);
  const [isPagesOpen, setIsPagesOpen] = useState(false);
  const [isBlogOpen, setIsBlogOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState("");

  // Close mobile menu when screen size becomes larger
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
        setMobileDropdown("");
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Handle mobile dropdown toggles
  const toggleMobileDropdown = (name) => {
    setMobileDropdown(mobileDropdown === name ? "" : name);
  };

  return (
    <nav className="py-4 z-10 relative">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Link
              to="/"
              className="text-[var(--color-black)] text-3xl font-black flex gap-5"
            >
              <img src="/logo.png" height={"30px"} width={"30px"} />
              WORDCRAFTIER.
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link to="/" className="text-[var(--color-accent)] font-medium">
              Home
            </Link>
            <Link
              to="/about"
              className="text-[var(--color-black)] hover:text-[var(--color-accent)]"
            >
              About Us
            </Link>
            <Link
              to="/services"
              className="text-[var(--color-black)] hover:text-[var(--color-accent)]"
            >
              Services
            </Link>

            {/* Projects Dropdown */}
            {/* <div className="relative group">
              <button
                className="flex items-center text-[var(--color-black)] hover:text-[var(--color-accent)]"
                onClick={() => setIsProjectsOpen(!isProjectsOpen)}
              >
                Projects
                <svg
                  className="w-4 h-4 ml-1"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div> */}

            {/* Pages Dropdown */}
            {/* <div className="relative group">
              <button
                className="flex items-center text-[var(--color-black)] hover:text-[var(--color-accent)]"
                onClick={() => setIsPagesOpen(!isPagesOpen)}
              >
                Pages
                <svg
                  className="w-4 h-4 ml-1"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div> */}

            {/* Blog Dropdown */}
            {/* <div className="relative group">
              <button
                className="flex items-center text-[var(--color-black)] hover:text-[var(--color-accent)]"
                onClick={() => setIsBlogOpen(!isBlogOpen)}
              >
                Blog
                <svg
                  className="w-4 h-4 ml-1"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div> */}

            <Link
              to="/contact"
              className="text-[var(--color-black)] hover:text-[var(--color-accent)]"
            >
              Contact
            </Link>
          </div>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-6">
            <div className="flex items-center">
              <div className="mr-3">
                {/* Chat bubble icon from the design */}
                <svg
                  className="w-8 h-8 text-[var(--color-accent)]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                  />
                </svg>
              </div>
              <div>
                <p className="text-sm text-[var(--color-black)]">
                  Free Consultation
                </p>
                <a
                  href="https://wa.me/447459188286"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-semibold text-[var(--color-black)] hover:text-[var(--color-accent)] transition-colors"
                >
                  +44 7459188286
                </a>

              </div>
            </div>
            <Link
              to="/contact"
              className="bg-[var(--color-accent)] text-[var(--color-white)] px-6 py-3 hover:bg-opacity-90 transition-colors"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-[var(--color-black)] hover:text-[var(--color-accent)] p-2"
              aria-label="Toggle mobile menu"
            >
              {!isMobileMenuOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M4 6h16M4 12h16M4 18h16"></path>
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Render MobileMenu as a portal */}
        <MobileMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          mobileDropdown={mobileDropdown}
          toggleMobileDropdown={toggleMobileDropdown}
        />
      </div>
    </nav>
  );
};

export default Navbar;
