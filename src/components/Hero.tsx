import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { useRef } from "react";
import heroImage from "../assets/hero-bank.jpg";
import heroImageMobile from "../assets/hero-bank.jpg";

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const headline = "BERYT24";
  const tagline = "Designing and Building Spaces That Inspire";

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background with Parallax - Lightened */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0"
      >
        <picture>
          <source media="(max-width: 768px)" srcSet={heroImageMobile || heroImage} />
          <motion.img
            src={heroImage}
            alt="Luxury bank interior fit-out"
            className="w-full h-full object-cover brightness-110"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ 
              duration: 1.8, 
              ease: [0.22, 0.61, 0.36, 1] 
            }}
            loading="eager"
            decoding="async"
          />
        </picture>
        
        {/* Lightened Gradient Overlays */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/3" />
          <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent" />
        </div>
      </motion.div>

      {/* Content - Centered */}
      <motion.div 
        style={{ opacity }}
        className="relative z-10 w-full max-w-6xl mx-auto px-6 text-center"
      >
        <div className="max-w-4xl mx-auto">
          {/* Main Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-4"
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white tracking-tight">
              {headline.split("").map((char, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.2 + (index * 0.05),
                    ease: "backOut"
                  }}
                  className="inline-block"
                >
                  {char}
                </motion.span>
              ))}
            </h1>
          </motion.div>

          {/* Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mb-10"
          >
            <p className="text-xl md:text-2xl lg:text-3xl text-white/90 font-sans font-light tracking-wide">
              {tagline}
            </p>
          </motion.div>

          {/* Decorative Line */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "150px" }}
            transition={{ duration: 1, delay: 0.8, ease: "circOut" }}
            className="h-[2px] bg-gradient-to-r from-transparent via-gold-light to-transparent mx-auto mb-12"
          />

          {/* CTA Buttons - Enhanced */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/projects"
              className="group relative px-8 py-4 bg-white text-gray-900 rounded-lg font-medium text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-gold-light/20 hover:-translate-y-1"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-gold-light/0 via-gold-light/10 to-gold-light/0 group-hover:via-gold-light/20 transition-all duration-500" />
              <span className="relative flex items-center justify-center gap-3">
                View Our Work
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
            
            <Link
              to="/contact"
              className="group relative px-8 py-4 border-2 border-white/30 text-white rounded-lg font-medium text-lg transition-all duration-300 hover:border-gold-light hover:bg-gold-light/5 hover:-translate-y-1"
            >
              <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-transparent via-gold-light/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className="relative flex items-center justify-center gap-3">
                Start Project
                <Sparkles className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:rotate-12" />
              </span>
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center"
        >
          <div className="w-px h-16 bg-gradient-to-b from-gold-light/50 via-white/30 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}