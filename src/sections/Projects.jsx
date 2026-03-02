import { useState, useEffect, useRef, useMemo } from "react";
import { useScroll, useMotionValueEvent, AnimatePresence, motion, vw } from "framer-motion";
import img1 from "../assets/img1.JPG";
import img2 from "../assets/img2.JPG";
import img3 from "../assets/img3.JPG";
import photo1 from "../assets/photo1.JPG";
import photo2 from "../assets/photo2.PNG";
import photo3 from "../assets/photo3.png";

const useIsMobile = (query = "(max-width: 639px)") => {
  const [isMobile, setIsMobile] = useState (
    typeof window !== "undefined" && window.matchMedia(query).matches
  )
  useEffect(() => {
    if(typeof window === "undefined") return;
    const mql = window.matchMedia(query);
    const handler = (e) => setIsMobile(e.matches);

    mql.addEventListener("change", handler);
    setIsMobile(mql.matches);
    return () => mql.removeEventListener("change", handler);
  }, [query]);
  return isMobile;
}

export default function Projects(){
  const isMobile = useIsMobile();
  const sceneRef = useRef(null);

  const projects = useMemo(
    () => [
      {
        title: "nk studio",
        link: "https://www.nk.studio/",
        bgColor: "#0d4d3d",
        image: isMobile ? photo1 : img1, // use mobile or desktop image
      },
      {
        title: "Gamily",
        link: "https://gamilyapp.com/",
        bgColor: "#3884d3",
        image: isMobile ? photo2 : img2,
      },
      {
        title: "Hungry Tiger",
        link: "https://www.eathungrytiger.com/",
        bgColor: "#dc9317",
        image: isMobile ? photo3 : img3,
      },
    ],
    [isMobile] // re-run only when `isMobile` changes
  );

  const {scrollYProgress} = useScroll({
    target:sceneRef,
    offset: ["start end", "end start"]
  })
  const thresholds = projects.map((_, i) => (i + 1)/projects.length)
  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = thresholds.findIndex((t) => v <= t);
    setActiveIndex(idx === -1 ? thresholds.length -1 : idx);
  });

  const activeProject = projects[activeIndex];


  return(
    <section id="projects" 
    ref={sceneRef} 
    className="relative text-white"
    style= {{
      height: `${100*projects.length}vh`,
      backgroundColor: activeProject.bgColor,
      transition: "background-color 400ms ease"
    }}
    >
      <div className="sticky top-0 h-screen flex flex-col items-center justify-start pt-8">
        <h2 className="text-3xl font-semibold z-10 text-center mb-8">
          My Work
        </h2>
        <div className="relative w-full flex-1 flex items-center justify-center pb-24">
          {projects.map((project, index) => (
            <div
            key={project.title}
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ${
              activeIndex === index ? "opacity-100 z-20" : "opacity-0 z-0 sm:z-10"
            }`}
            style={{width : "85%", maxWidth: "1200px", marginTop: "-50px"}}
            >
              <AnimatePresence mode="wait">
                {activeIndex === index && (
                  <motion.h3 
                  key={project.title}
                  initial={{opacity:0, y:-30}}
                  animate={{opacity:1, y:0}}
                  exit={{opacity:0, y: 30}}
                  transition={{duration:0.5, ease : "easeOut"}}
                  className="absolute -top-20 -left-17 text-[clamp(2.5rem,5vw,5rem)] text-white/95 font-semibold"
                  style={{
                    zIndex: 5,
                    fontStyle: "italic",
                    fontFamily: "'Poppins', sans-serif",
                  }}
                  >
                    {project.title}
                  </motion.h3>
                )}
              </AnimatePresence>

              <div className="relative w-full overflow-hidden bg-black/20 shadow-2xl rounded-xl h-[60vh] max-h-[500px]"
                style={{zIndex:10, transition: "box-shadow 250ms ease"}}
              >
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover drop-shadow-xl md:drop-shadow-2xl"
                  style={{
                    position : "relative",
                    zIndex : 10,
                    filter : "drop-shadow(0 16px 40px rgba(0,0,0,0.65))",
                    transition : "filter 200ms ease",
                  }}
                  loading="lazy" 
                />
                <div className="pointer-events-none absolute inset-0"
                  style={{
                    zIndex: 11,
                    background: "linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0) 40%)"
                  }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="absolute bottom-20 z-30">
          <a href={activeProject?.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-3 font-semibold rounded-lg bg-white text-black hover:bg-gray-200 transition-all shadow-lg"
          aria-label={`View ${activeProject?.title}`}
          >View Project</a>
        </div>
      </div>

    </section>
  )
}
