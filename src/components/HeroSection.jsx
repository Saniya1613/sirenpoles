import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="relative bg-civic-light min-h-[60vh] flex flex-col justify-center items-center text-center py-16 px-4">
      <motion.h1
        className="text-4xl md:text-6xl font-extrabold text-civic-blue mb-4"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        Smarter Streets. Safer Cities.
      </motion.h1>
      <motion.p
        className="max-w-2xl mx-auto text-lg md:text-2xl text-gray-700 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
      >
        SirenPoles is an AI-powered smart pole system designed to quietly detect dangerous situations in public spaces and notify authorities before chaos unfolds.
      </motion.p>
      <motion.div
        className="flex flex-col sm:flex-row gap-4 justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.7 }}
      >
        <Link
          to="/how-it-works"
          className="px-6 py-3 rounded bg-civic-blue text-white font-semibold shadow hover:bg-civic-accent transition"
        >
          Explore the System
        </Link>
        <Link
          to="/how-it-works"
          className="px-6 py-3 rounded border border-civic-blue text-civic-blue font-semibold hover:bg-civic-blue hover:text-white transition"
        >
          See How It Works
        </Link>
      </motion.div>
    </section>
  );
}
