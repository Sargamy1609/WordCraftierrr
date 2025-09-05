import React from "react";
import {
  MapPin,
  Mail,
  Phone,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
} from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-20 px-12 pb-4">
      <div className="container mx-auto px-2">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link to="/" className="inline-block mb-6">
              <h2 className="text-2xl font-bold">
                WordCraftier<span className="text-accent">.</span>
              </h2>
            </Link>
            <p className="text-gray-400 mb-8 text-justify text-sm">
              To empower students worldwide by providing unparalleled academic writing
              support, fostering success, and promoting a deeper understanding of their subjects.
            </p>
            <div className="flex items-center gap-2 text-gray-400 mb-3">
              <MapPin className="w-5 h-5" />
              <a
                href="https://www.google.com/maps/search/?api=1&query=122+Leadenhall+Street,+London,+United+Kingdom"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--color-accent)] transition-colors"
              >
                122 Leadenhall Street, London, United Kingdom
              </a>
            </div>
            <div className="flex items-center gap-2 text-gray-400 mb-3">
              <Mail className="w-5 h-5" />
              <a
                href="mailto:support@wordcraftier.com"
                className="hover:text-[var(--color-accent)] transition-colors"
              >
                support@wordcraftier.com
              </a>
            </div>
            <div className="flex items-center gap-2 text-gray-400">
              <Phone className="w-5 h-5" />
              <a
                href="tel:+447459188286"
                className="hover:text-[var(--color-accent)] transition-colors"
              >
                (+44)7459 188286
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4 relative">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-accent"></span>
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/about"
                  className="text-gray-400 hover:text-accent transition-colors text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-gray-400 hover:text-accent transition-colors text-sm"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/cases"
                  className="text-gray-400 hover:text-accent transition-colors text-sm"
                >
                  Cases
                </Link>
              </li>
              <li>
                <Link
                  to="/pricing"
                  className="text-gray-400 hover:text-accent transition-colors text-sm"
                >
                  Pricing
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-400 hover:text-accent transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4 relative">
              Our Services
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-accent"></span>
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/services"
                  className="text-gray-400 text-sm hover:text-accent transition-colors"
                >
                  Assignments
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-gray-400 text-sm hover:text-accent transition-colors"
                >
                  Dissertation
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-gray-400 text-sm hover:text-accent transition-colors"
                >
                  Tech Projects
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="text-gray-400 text-sm hover:text-accent transition-colors"
                >
                  Non Tech Projects
                </Link>
              </li>
            </ul>
          </div>
          {/* Column 4 - Social Media */}
          <div>
            <h3 className="text-xl font-semibold mb-4 relative">
              Connect With Us
              <span className="absolute -bottom-2 left-0 w-12 h-0.5 bg-accent"></span>
            </h3>
            <p className="text-gray-400 mb-4 text-sm">
              Stay connected through our social channels.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/profile.php?id=61576496732741"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-accent rounded-full flex items-center justify-center hover:bg-opacity-90 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com/wordcraftier"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-accent rounded-full flex items-center justify-center hover:bg-opacity-90 transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/wordcraftier"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-accent rounded-full flex items-center justify-center hover:bg-opacity-90 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/company/wordcraftier"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-accent rounded-full flex items-center justify-center hover:bg-opacity-90 transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-gray-800 mt-8 pt-6 text-gray-400 text-xs">
          <p>WordCraftier – Academic Writing Services</p>
          <p>Copyright © {new Date().getFullYear()}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
