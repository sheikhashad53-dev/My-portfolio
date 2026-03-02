import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroAnimation({ onFinish }) {
  const greetings = [
    "Hello!",
      "नमस्ते",
      "¡Hola!",
      "Bonjour!",
      "Hallo!",
      "Ciao!",
      "こんにちは!",
      "안녕하세요!",
      "السلام عليكم",
      "Assalamualaikum",
  ];

  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // LOCK SCROLL & FORCE BLACK BACKGROUND
    document.body.style.overflow = "hidden";
    document.body.style.backgroundColor = "#000000";
    document.body.style.cursor = "wait";

    window.scrollTo(0, 0);

    let intervalId;
    let timeoutId;

    if (index < greetings.length - 1) {
      intervalId = setInterval(() => {
        setIndex((i) => i + 1);
      }, 250); // Speed of word change
    } else {
      // WAIT slightly longer on the final word ("Salam") for impact
      timeoutId = setTimeout(() => {
        setVisible(false);
      }, 400);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
      if (timeoutId) clearTimeout(timeoutId);
      document.body.style.overflow = "auto";
      document.body.style.cursor = "default";
    };
  }, [index, greetings.length]);

  return (
    <AnimatePresence mode="wait" onExitComplete={onFinish}>
      {visible && (
        <motion.div
          className="fixed inset-0 z-9999 flex items-center justify-center bg-black"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: {
              duration: 1, // Matches the slow, heavy lift of the reference
              ease: [0.87, 1, 0.36, 1], // The exact "Awwwards" curtain ease curve
            },
          }}
        >
          {/* Inner AnimatePresence for smooth text switching */}
          <AnimatePresence mode="wait">
            <motion.h1
              key={index}
              className="text-4xl md:text-6xl font-medium text-white tracking-tight flex items-center"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              // CRITICAL FIX: 
              // If it's the last word ("Salam"), we DO NOT fade it out.
              // It stays solid (opacity: 1) and travels up with the black curtain.
              exit={
                index === greetings.length - 1
                  ? { opacity: 1, y: 0, transition: { duration: 0 } }
                  : { opacity: 0, y: -15, transition: { duration: 0.15 } }
              }
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {greetings[index]}
            </motion.h1>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
