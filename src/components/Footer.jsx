import React from "react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-blue-100 py-6 mt-12">
      <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} SirenPoles – Civic Safety Innovation. For public good.
      </div>
    </footer>
  );
}
