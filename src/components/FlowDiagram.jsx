import React from "react";
import { motion } from "framer-motion";

// Simple animated flow diagram using SVG and Framer Motion
export default function FlowDiagram() {
  return (
    <div className="flex justify-center">
      <motion.svg
        width="480"
        height="120"
        viewBox="0 0 480 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-2xl"
      >
        {/* Step circles */}
        {[60, 140, 220, 300, 380, 460].map((cx, i) => (
          <motion.circle
            key={i}
            cx={cx}
            cy={60}
            r={24}
            fill="#2563eb"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 + i * 0.1, duration: 0.4 }}
          />
        ))}
        {/* Connecting arrows */}
        {[1, 2, 3, 4, 5].map(i => (
          <motion.line
            key={i}
            x1={60 + (i - 1) * 80 + 24}
            y1={60}
            x2={60 + i * 80 - 24}
            y2={60}
            stroke="#60a5fa"
            strokeWidth={4}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 + i * 0.1, duration: 0.3 }}
          />
        ))}
        {/* Step numbers */}
        {[60, 140, 220, 300, 380, 460].map((cx, i) => (
          <text
            key={i}
            x={cx}
            y={65}
            textAnchor="middle"
            fontSize="18"
            fill="#fff"
            fontWeight="bold"
          >
            {i + 1}
          </text>
        ))}
      </motion.svg>
    </div>
  );
}
