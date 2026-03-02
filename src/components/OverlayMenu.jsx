// Overlaymenu.jsx
"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion} from "framer-motion";
import { FiX } from "react-icons/fi";

/**
 * Overlaymenu
 *
 * Props:
 *  - isOpen: boolean
 *  - onClose: () => void
 *  - visibleCount?: number  // optional override for how many items to show on small screens
 *
 * Behavior:
 *  - preserves the original `menuItems` array (no mutation)
 *  - on mobile (window.innerWidth < 1024) shows only first 2 items by default
 *  - if visibleCount is provided, that value wins
 *  - clip-path animation origin updates on resize and is SSR-safe
 */
export default function Overlaymenu({ isOpen, onClose, visibleCount }) {
  // original menu data (unchanged)
  const menuItems = [
    "Home",
    "About",
    "Skills",
    "Projects",
    "Experience",
    "Testimonials",
    "Contact",
  ];

  // responsive state for origin + mobile detection
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth < 1024 : false
  );
  const [origin, setOrigin] = useState(
    typeof window !== "undefined" && window.innerWidth < 1024 ? "95% 8%" : "50% 8%"
  );

  useEffect(() => {
    // guard for SSR
    if (typeof window === "undefined") return;

    const onResize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      setOrigin(mobile ? "95% 8%" : "50% 8%");
    };

    window.addEventListener("resize", onResize, { passive: true });
    // ensure state is correct initially
    onResize();

    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Decide how many items to render:
  // - if visibleCount prop is provided -> use it
  // - else if isMobile -> default to 2
  // - else -> show all
  const count = typeof visibleCount === "number" ? visibleCount : isMobile ? 2 : menuItems.length;
  const itemsToRender = menuItems.slice(0, count);

  // animation variants (optional small abstraction)
  const containerVariants = {
    hidden: { clipPath: `circle(0% at ${origin})` },
    show: { clipPath: `circle(150% at ${origin})` },
    exit: { clipPath: `circle(0% at ${origin})` },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center z-50"
          initial="hidden"
          animate="show"
          exit="exit"
          variants={containerVariants}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          style={{ backgroundColor: "rgba(0,0,0,0.95)" }}
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-white text-3xl"
            aria-label="close Menu"
          >
            <FiX />
          </button>

          <ul className="space-y-6 text-center">
            {itemsToRender.map((item, index) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ delay: 0.15 + index * 0.06, duration: 0.35 }}
              >
                <a
                  href={`#${item.toLowerCase()}`}
                  onClick={onClose}
                  className="text-white text-4xl font-semibold hover:text-pink-400 transition-colors duration-300"
                >
                  {item}
                </a>
              </motion.li>
            ))}
          </ul>

          {/* optional utility links — always shown regardless of visibleCount
          <div className="mt-10 flex gap-6 items-center">
            <a
              href="https://github.com/mdashfaqh0"
              target="_blank"
              rel="noreferrer"
              className="text-white text-sm"
            >
              GitHub
            </a>
            <a
              href="https://twitter.com/mdashfaqh0"
              target="_blank"
              rel="noreferrer"
              className="text-white text-sm"
            >
              X
            </a>
          </div> */}
        </motion.div>
      )}
    </AnimatePresence>
  );
}