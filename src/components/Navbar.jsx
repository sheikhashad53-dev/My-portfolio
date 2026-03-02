
// Navbar.jsx
"use client";

import { useEffect, useRef, useState } from "react";
import Overlaymenu from "./OverlayMenu";
import logo3 from "../assets/logo3.png";
import { FiMenu } from "react-icons/fi";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [forceVisible, setForceVisible] = useState(false);

  const lastScrollY = useRef(0);
  const timerId = useRef(null);

  
  // small throttle via ref to avoid rapid state churn
  const ticking = useRef(false);

  useEffect(() => {
    const homeSection = document.querySelector("#home");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // while #home is visible we force the navbar visible
          setForceVisible(true);
          setVisible(true);
        } else {
          setForceVisible(false);
        }
      },
      { threshold: 0.1 }
    );

    if (homeSection) observer.observe(homeSection);
    return () => {
      if (homeSection) observer.unobserve(homeSection);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (forceVisible) {
        // keep visible when #home is in view
        setVisible(true);
        lastScrollY.current = window.scrollY;
        ticking.current = false;
        return;
      }

      const currentScrollY = window.scrollY;

      // If already in a rAF tick, skip (simple throttle)
      if (ticking.current) return;
      ticking.current = true;

      // schedule the visibility change on next frame for smoother updates
      requestAnimationFrame(() => {
        // Show when scrolling up (user likely wants the nav), hide on scroll down
        if (currentScrollY < lastScrollY.current) {
          setVisible(true);
        } else if (currentScrollY > lastScrollY.current && currentScrollY > 80) {
          // only hide after scrolling past 80px so small scrolls don't hide it immediately
          setVisible(false)

          if (timerId.current) clearTimeout(timerId.current);
          timerId.current = setTimeout(() => {
            setVisible(false)
          }, 2500); // show again after 3s of inactivity
          
        }
        lastScrollY.current = currentScrollY;
        ticking.current = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [forceVisible]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full flex items-center justify-between px-6 py-4 z-50 transition-transform duration-300 ${
          visible ? "translate-y-0" : "-translate-y-full"
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="flex items-center space-x-2">
          <img src={logo3} alt="logo" className="w-8 h-8" />
          <div className="text-2xl font-bold text-white hidden sm:block">Ashad</div>
        </div>

        <div className="block lg:absolute lg:left-1/2 lg:transform lg:-translate-x-1/2">
          <button
            onClick={() => setMenuOpen(true)}
            className="text-white text-3xl focus:outline-none"
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <FiMenu />
          </button>
        </div>

        <div className="hidden lg:block">
          <a
            href="#contact"
            className="bg-linear-to-r from-pink-500 to-blue-500 text-white px-5 py-2 rounded-full font-bold shadow-lg hover:opacity-90 transition-opacity duration-300"
          >
            Reach Out
          </a>
        </div>
      </nav>

      <Overlaymenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
