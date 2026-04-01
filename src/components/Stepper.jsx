import React from "react";
import { motion } from "framer-motion";

const steps = [
  "AI cameras continuously observe public spaces.",
  "Computer vision models analyze behavior patterns and objects.",
  "AI identifies unusual activity (weapons, violent behavior, suspicious patterns).",
  "Edge AI filters false positives.",
  "A secure alert is sent to nearby authorities or security teams.",
  "Authorities respond quickly without causing public panic."
];

export default function Stepper() {
  return (
    <ol className="relative border-l-2 border-civic-blue ml-4">
      {steps.map((step, idx) => (
        <motion.li
          key={idx}
          className="mb-10 ml-6"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.1, duration: 0.5 }}
        >
          <span className="absolute -left-4 flex items-center justify-center w-8 h-8 bg-civic-blue text-white rounded-full font-bold text-lg border-4 border-white shadow">
            {idx + 1}
          </span>
          <p className="text-lg text-gray-800 font-medium">{step}</p>
        </motion.li>
      ))}
    </ol>
  );
}
