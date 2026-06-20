"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface FloatingElement {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  type: "petal" | "particle" | "ripple";
}

export default function FloatingElements() {
  const [elements, setElements] = useState<FloatingElement[]>([]);

  useEffect(() => {
    const newElements: FloatingElement[] = [];
    
    // Create floating lotus petals
    for (let i = 0; i < 8; i++) {
      newElements.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 15 + 10,
        duration: Math.random() * 10 + 15,
        delay: Math.random() * 5,
        type: "petal",
      });
    }

    // Create subtle particles
    for (let i = 8; i < 20; i++) {
      newElements.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        duration: Math.random() * 8 + 10,
        delay: Math.random() * 3,
        type: "particle",
      });
    }

    setElements(newElements);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {elements.map((el) => {
        if (el.type === "petal") {
          return (
            <motion.div
              key={el.id}
              className="absolute"
              style={{
                left: `${el.x}%`,
                top: `${el.y}%`,
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, 15, -10, 0],
                rotate: [0, 10, -5, 0],
                opacity: [0.2, 0.4, 0.2],
              }}
              transition={{
                duration: el.duration,
                delay: el.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <svg
                width={el.size}
                height={el.size * 1.5}
                viewBox="0 0 20 30"
                fill="none"
              >
                <path
                  d="M10 0C10 0 0 10 0 20C0 25 4 30 10 30C16 30 20 25 20 20C20 10 10 0 10 0Z"
                  fill="#EFD4D4"
                  opacity="0.3"
                />
              </svg>
            </motion.div>
          );
        }

        if (el.type === "particle") {
          return (
            <motion.div
              key={el.id}
              className="absolute rounded-full bg-[#C8A96B]"
              style={{
                left: `${el.x}%`,
                top: `${el.y}%`,
                width: el.size,
                height: el.size,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: el.duration,
                delay: el.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          );
        }

        return null;
      })}

      {/* Water Ripple Effects */}
      <motion.div
        className="absolute bottom-1/4 left-1/4 w-32 h-32 rounded-full border border-[#C8A96B]/10"
        animate={{
          scale: [1, 2, 3],
          opacity: [0.3, 0.1, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeOut",
        }}
      />
      <motion.div
        className="absolute bottom-1/3 right-1/3 w-24 h-24 rounded-full border border-[#C8A96B]/10"
        animate={{
          scale: [1, 2.5, 4],
          opacity: [0.2, 0.05, 0],
        }}
        transition={{
          duration: 8,
          delay: 2,
          repeat: Infinity,
          ease: "easeOut",
        }}
      />
    </div>
  );
}
