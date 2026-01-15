import { motion, useAnimationControls } from "framer-motion";
import { useRef, useEffect, useState } from "react";

// Import local logos from assets folder
import absaLogo from "../assets/logos/Absa_Logo.svg.png";
import standardBankLogo from "../assets/logos/standard.webp";
import fnbLogo from "../assets/logos/First_National_Bank_Logo.svg.png";
import picknpayLogo from "../assets/logos/pick n pay.webp";
import spurLogo from "../assets/logos/spur.png";
import doppioLogo from "../assets/logos/dopio.png";

const clients = [
  { 
    name: "ABSA", 
    logo: absaLogo,
    url: "https://www.absa.co.za/"
  },
  { 
    name: "Standard Bank", 
    logo: standardBankLogo,
    url: "https://www.standardbank.co.za/"
  },
  { 
    name: "FNB", 
    logo: fnbLogo,
    url: "https://www.fnb.co.za/"
  },
  { 
    name: "Pick n Pay", 
    logo: picknpayLogo,
    url: "https://www.pnp.co.za/"
  },
  { 
    name: "SPUR", 
    logo: spurLogo,
    url: "https://www.spur.co.za/"
  },
  { 
    name: "Dopio Zero", 
    logo: doppioLogo,
    url: "https://dopiozero.com/"
  },
];

export default function ClientLogos() {
  const controls = useAnimationControls();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Create duplicated array for seamless loop
  const duplicatedClients = [...clients, ...clients, ...clients, ...clients];

  useEffect(() => {
    const startAnimation = async () => {
      if (!containerRef.current) return;
      
      // Calculate the width of one set of clients
      const singleSetWidth = containerRef.current.scrollWidth / 4;
      
      // Reset position
      await controls.set({ x: 0 });
      
      // Start infinite animation
      await controls.start({
        x: -singleSetWidth * 3,
        transition: {
          duration: 60,
          ease: "linear",
          repeat: Infinity,
          repeatType: "loop"
        }
      });
    };

    if (!isPaused) {
      startAnimation();
    }
  }, [controls, isPaused]);

  return (
    <section 
      className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-gradient-to-r from-transparent to-gold" />
            <span className="text-sm uppercase tracking-[0.3em] text-gray-500 font-medium">
              Trusted Partners
            </span>
            <div className="h-px w-8 bg-gradient-to-r from-gold to-transparent" />
          </div>
          
          <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">
            Working With Industry <span className="text-gold">Leaders</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Delivering premium fit-out solutions for South Africa's most respected brands
          </p>
        </motion.div>

        {/* Infinite Scrolling Carousel */}
        <div className="relative overflow-hidden py-8">
          {/* Gradient overlays for smooth edges */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-50 via-gray-50 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-50 via-gray-50 to-transparent z-10 pointer-events-none" />
          
          {/* Infinite Carousel */}
          <div className="relative">
            <motion.div
              ref={containerRef}
              animate={controls}
              className="flex gap-16 items-center"
              style={{ willChange: 'transform' }}
            >
              {duplicatedClients.map((client, index) => (
                <motion.div
                  key={`${client.name}-${index}`}
                  className="group relative flex-shrink-0 w-48 h-24 flex items-center justify-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 border border-gray-100"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {/* Subtle background glow */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-transparent via-white to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Logo */}
                  <div className="relative z-10 w-full h-full flex items-center justify-center p-2">
                    <img
                      src={client.logo}
                      alt={`${client.name} logo`}
                      className="max-w-full max-h-12 object-contain opacity-80 group-hover:opacity-100 group-hover:brightness-110 transition-all duration-500"
                      loading="lazy"
                      onError={(e) => {
                        // Fallback text if image fails
                        e.currentTarget.style.display = 'none';
                        const fallback = document.createElement('div');
                        fallback.className = 'text-gray-600 text-lg font-semibold';
                        fallback.textContent = client.name;
                        e.currentTarget.parentElement?.appendChild(fallback);
                      }}
                    />
                  </div>
                  
                  {/* Hover Tooltip */}
                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    {client.name}
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-900 rotate-45" />
                  </div>
                  
                  {/* Click to visit indicator */}
                  <div className="absolute -top-2 -right-2 w-5 h-5 bg-gold rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Decorative Elements */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16 mt-16 pt-8 border-t border-gray-100"
        >
          <div className="text-center">
            <div className="text-3xl font-serif text-gold mb-2">250+</div>
            <div className="text-sm text-gray-500 uppercase tracking-wider">Projects</div>
          </div>
          <div className="h-12 w-px bg-gradient-to-b from-transparent via-gray-200 to-transparent hidden md:block" />
          <div className="text-center">
            <div className="text-3xl font-serif text-gold mb-2">98%</div>
            <div className="text-sm text-gray-500 uppercase tracking-wider">Satisfaction</div>
          </div>
          <div className="h-12 w-px bg-gradient-to-b from-transparent via-gray-200 to-transparent hidden md:block" />
          <div className="text-center">
            <div className="text-3xl font-serif text-gold mb-2">15+</div>
            <div className="text-sm text-gray-500 uppercase tracking-wider">Years</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}