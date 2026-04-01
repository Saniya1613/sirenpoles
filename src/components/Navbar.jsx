import React from "react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "How It Works", path: "/how-it-works" },
  { name: "Hardware", path: "/hardware" },
  { name: "AI Technology", path: "/ai-technology" },
  { name: "Dashboard", path: "/dashboard" },
  { name: "Map", path: "/map" },
  { name: "Privacy & Ethics", path: "/privacy" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const { pathname } = useLocation();
  return (
    <nav className="bg-white/80 backdrop-blur border-b border-blue-100 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center gap-2 font-bold text-civic-blue text-xl">
          <span className="inline-block w-7 h-7 bg-civic-blue rounded-full mr-2" />
          SirenPoles
        </Link>
        <div className="hidden md:flex gap-6">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`hover:text-civic-accent transition-colors font-medium ${pathname === link.path ? "text-civic-blue" : "text-gray-700"}`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
