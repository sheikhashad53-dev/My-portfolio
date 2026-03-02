import { motion } from "framer-motion";
import m1 from "../assets/m1.PNG"
import m2 from "../assets/m2.PNG"
import w1 from "../assets/w1.PNG"
import w2 from "../assets/w2.PNG" 

const testimonials = [
  {
    name: "Yash Sahu",
    role: "Software Engineer at HCL Technologies",
    review:
      "Gaurav is a visionary developer. His attention to detail and creativity blew us away. Our project was a massive success because of him.",
    image: m1,
  },
  {
    name: "Heather Forster",
    role: "UI/UX Designer at PixelWorks",
    review:
      "Working with Gaurav was an absolute pleasure. He brings design and code together like magic. Highly recommend him!",
    image: w1,
  },
  {
    name: "Amy Jacobsan",
    role: "Tech Manager at CodeEmpire",
    review:
      "From concept to execution, Gaurav handled everything flawlessly. His work ethic and innovation are unmatched.",
    image: m2,
  },
  {
    name: "Carry Smith",
    role: "CTO at Innovate Labs",
    review:
      "Gaurav transformed our outdated platform into something modern and powerful. His skills are world-class.",
    image: w2,
  },
];


export default function Testimonials(){
  return(
    <section id="testimonials" className="relative min-h-screen bg-black text-white flex flex-col items-center justify-between px-6 py-20">
      <motion.h2 className="text-4xl font-bold mb-16"
      initial={{opacity:0, y:-50}}
      animate={{opacity:1, y:0}}
      transition={{duration:0.6}}
      >
        What People Say About Me
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-10 w-full max-w-6xl">
        {testimonials.map((t,i) => (
          <motion.div
          key={t.name +1}
          initial={{opacity:0, y:50}}
          whileInView={{opacity:1, y:0}}
          transition={{duration:0.6, delay: i*0.2}}
          viewport={{once:true}}
          className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl p-6 flex flex-col items-center text-center transform transition duration-500 hover:scale-105 hover:-rotate-1"
          >
            <img src={t.image} alt={t.name} className="w-20 h-20 rounded-full mb-4 border-2 border-white/30" />
            <h3 className="text-xl font-semibold mb-1">{t.name}</h3>
            <p className="text-sm text-gray-400 mb-4">{t.role}</p>
            <p className="text-gray-300 italic">"{t.review}"</p>
          </motion.div>
        ))}

      </div>
    </section>
  )
}
