"use client";

import { motion } from "framer-motion";

const shapes = [
  { size: 220, x: "5%", y: "12%", blur: 120, color: "rgba(99, 102, 241, 0.45)" },
  { size: 160, x: "82%", y: "18%", blur: 100, color: "rgba(56, 189, 248, 0.35)" },
  { size: 280, x: "50%", y: "60%", blur: 140, color: "rgba(16, 185, 129, 0.35)" },
  { size: 180, x: "18%", y: "70%", blur: 110, color: "rgba(236, 72, 153, 0.28)" },
];

export function FloatingShapes() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {shapes.map((shape, index) => (
        <motion.span
          key={index}
          className="absolute rounded-full"
          style={{
            width: shape.size,
            height: shape.size,
            left: shape.x,
            top: shape.y,
            background: shape.color,
            filter: `blur(${shape.blur}px)`,
          }}
          animate={{
            y: [0, 20, 0, -16, 0],
            x: [0, -12, 12, -18, 0],
            scale: [1, 1.08, 0.96, 1.12, 1],
          }}
          transition={{
            duration: 18 + index * 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
