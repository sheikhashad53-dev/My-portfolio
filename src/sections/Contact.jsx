import { useEffect, useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import ParticlesBackground from "../components/ParticlesBackground";
import { motion, AnimatePresence } from "framer-motion";
import Astra from "../assets/Astra.png";

const SERVICE_ID = import.meta.env.VITE_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_PUBLIC_KEY;

export default function Contact() {
  // original form state + errors + status (preserved)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    budget: "",
    idea: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  // small UI-only typing headline state (harmless to original logic)
  const typingText = "Let's build something futuristic together ✨";
  const [typed, setTyped] = useState("");
  const typeIndex = useRef(0);
  useEffect(() => {
    typeIndex.current = 0;
    setTyped("");
    const iv = setInterval(() => {
      typeIndex.current += 1;
      setTyped(typingText.slice(0, typeIndex.current));
      if (typeIndex.current >= typingText.length) clearInterval(iv);
    }, 28);
    return () => clearInterval(iv);
  }, [typingText]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "budget" && value && !/^\d*$/.test(value)) return;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const required = ["name", "email", "service", "idea"];
    const newErrors = {};
    required.forEach(
      (field) =>
        !formData[field]?.toString().trim() &&
        (newErrors[field] = "This field is required.")
    );
    if (formData.service !== "other" && !formData.budget?.trim())
      newErrors.budget = "Fill this field correctly.";
    setErrors(newErrors);
    return Object.keys(newErrors).length;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) return;
    setStatus("Sending...");

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          ...formData,
          from_name: formData.name,
          reply_to: formData.email,
        },
        PUBLIC_KEY
      );
      setStatus("Message sent successfully!");
      setFormData({
        name: "",
        email: "",
        service: "",
        budget: "",
        idea: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("Failed to send message. Please try again later.");
    }
  };



  return (
    <section
      id="contact"
      className="w-full min-h-screen relative bg-black overflow-hidden text-white py-20 px-6 md:px-20 flex flex-col md:flex-row items-center gap-10"
    >
      <ParticlesBackground />
      <div className="relative z-10 w-full flex flex-col md:flex-row items-center gap-10">
        <motion.div
          className="w-full md:w-1/2 flex justify-center"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.img
            src={Astra}
            alt="contact"
            className="w-72 md:w-140 rounded-2xl shadow-lg object-cover"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        {/* Right side - enhanced UI but ORIGINAL logic preserved */}
        <motion.div
          className="w-full md:w-1/2 bg-white/5 p-6 md:p-8 rounded-2xl shadow-lg border border-white/10 relative overflow-hidden"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* subtle decorative glow */}
          <div className="absolute -left-32 -top-20 w-80 h-80 rounded-full blur-[60px] bg-linear-to-tr from-[#7cf9ff]/20 to-[#a28bff]/10 pointer-events-none" />

          <div className="flex items-start gap-4 mb-4">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.06, type: "spring", stiffness: 140 }}
              className="w-12 h-12 rounded-lg flex items-center justify-center bg-linear-to-br from-[#7cf9ff]/20 to-[#a28bff]/20 border border-white/8"
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                className="text-white/90"
              >
                <path
                  d="M12 2L15.5 8.5L22 10L17 14.5L18.5 21L12 17.5L5.5 21L7 14.5L2 10L8.5 8.5L12 2Z"
                  stroke="#E8F7FF"
                  strokeWidth="0.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>

            <div>
              <h3 className="text-white text-lg font-semibold">Let's Work Together</h3>
              <p className="text-white/60 text-sm">
                Fill the form — we'll reach out with a plan & estimate.
              </p>
            </div>
          </div>

          {/* typing gradient headline (UI-only) */}
          <motion.h2
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.12 }}
            className="text-2xl font-extrabold bg-clip-text text-transparent bg-linear-to-r from-[#9be7ff] via-[#d6b8ff] to-[#ffb6d0] mb-4"
          >
            {typed}
            <span className="inline-block w-1 h-6 align-middle bg-white ml-2 animate-pulse" />
          </motion.h2>

          {/* FORM (uses your original handlers: handleChange + handleSubmit + validateForm) */}
          <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
            <div className="flex flex-col">
              <label className="mb-1 text-white/85">
                <span className="block">
                  Your Name <span className="text-red-500">*</span>
                </span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`p-3 rounded-md bg-white/10 border ${
                    errors.name ? "border-red-500" : "border-gray-500"
                  } text-white focus:outline-none focus:border-blue-500 transition`}
                />
                <motion.span whileHover={{ x: 4 }} className="absolute right-3 top-3 opacity-80">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <path
                      d="M12 12c2.7 0 4.9-2.2 4.9-4.9S14.7 2.2 12 2.2 7.1 4.4 7.1 7.1 9.3 12 12 12zM3 20.2v-1.5C3 15.9 7.6 14 12 14s9 1.9 9 4.7v1.5"
                      stroke="#E8F7FF"
                      strokeWidth="0.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.span>
              </div>
              {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
            </div>

            <div className="flex flex-col">
              <label className="mb-1 text-white/85">
                <span className="block">
                  Your Email <span className="text-red-500">*</span>
                </span>
              </label>
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`p-3 rounded-md bg-white/10 border ${
                    errors.email ? "border-red-500" : "border-gray-500"
                  } text-white focus:outline-none focus:border-blue-500 transition`}
                />
                <motion.span whileHover={{ rotate: 8 }} className="absolute right-3 top-3 opacity-80">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M3 8.5l9 6 9-6" stroke="#E8F7FF" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.span>
              </div>
              {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
            </div>

            <div className="flex flex-col">
              <label className="mb-1 text-white/85">
                <span className="block">
                  Service Interested In <span className="text-red-500">*</span>
                </span>
              </label>
              <div className="relative">
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={`p-3 rounded-md bg-white/10 border ${
                    errors.service ? "border-red-500" : "border-gray-500"
                  } text-white focus:outline-none focus:border-blue-500 transition`}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  <option value="web_development" className="text-black">
                    Web Development
                  </option>
                  <option value="mobile_app" className="text-black">
                    Mobile App Development
                  </option>
                  <option value="ui_ux_design" className="text-black">
                    UI/UX Design
                  </option>
                  <option value="other" className="text-black">
                    Other
                  </option>
                </select>

                <motion.span whileHover={{ x: -4 }} className="absolute right-3 top-3 opacity-80">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M7 10l5 5 5-5" stroke="#E8F7FF" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.span>
              </div>
              {errors.service && <p className="text-red-500 text-xs">{errors.service}</p>}
            </div>

            {formData.service && formData.service !== "other" && (
              <div className="flex flex-col">
                <label className="mb-1 text-white/85">
                  <span className="block">
                    Estimated Budget (USD) <span className="text-red-500">*</span>
                  </span>
                </label>
                <input
                  type="text"
                  name="budget"
                  placeholder="Estimated Budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className={`p-3 rounded-md bg-white/10 border ${
                    errors.budget ? "border-red-500" : "border-gray-500"
                  } text-white focus:outline-none focus:border-blue-500 transition`}
                />
                {errors.budget && <p className="text-red-500 text-xs">{errors.budget}</p>}
              </div>
            )}

            <div className="flex flex-col">
              <label className="mb-1 text-white/85">
                <span className="block">
                  Project Idea <span className="text-red-500">*</span>
                </span>
              </label>
              <textarea
                name="idea"
                placeholder="Describe your project idea"
                value={formData.idea}
                onChange={handleChange}
                rows="4"
                className={`p-3 rounded-md bg-white/10 border ${
                  errors.idea ? "border-red-500" : "border-gray-500"
                } text-white focus:outline-none focus:border-blue-500 resize-none transition`}
              />
              {errors.idea && <p className="text-red-500 text-xs">{errors.idea}</p>}
            </div>

            {/* status message */}
            <AnimatePresence>
              {status && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`text-sm ${status === "Message sent successfully!" ? "text-green-400" : status === "Sending..." ? "text-yellow-400" : "text-red-400"}`}
                >
                  {status}
                </motion.p>
              )}
            </AnimatePresence>

            {/* Submit button (keeps original disabled logic) */}
            <motion.button
              className="bg-linear-to-r from-[#7cf9ff] to-[#a28bff] hover:from-[#6fe8ff] hover:to-[#b693ff] disabled:opacity-60 text-black py-3 rounded-md font-semibold transition-shadow shadow-lg"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={status === "Sending..."}
              type="submit"
            >
              <div className="flex items-center justify-center gap-3">
                <motion.span initial={{ x: -6 }} animate={{ x: 0 }} transition={{ type: "spring", stiffness: 160 }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M4 12L20 3L13 21L11 13L4 12Z" stroke="#062230" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.span>
                <span>{status === "Sending..." ? "Sending..." : "Send Message"}</span>
              </div>
            </motion.button>
          </form>


        </motion.div>
      </div>
    </section>
  );
}