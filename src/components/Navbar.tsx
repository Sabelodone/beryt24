import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from "framer-motion";
import {
  Menu,
  X,
  ChevronRight,
  Phone,
  Home,
  User,
  Briefcase,
  FolderKanban,
  Mail,
  Sparkles,
  Award
} from "lucide-react";
import { NavLink } from "./NavLink";
import logo from "../assets/logo_no_bg_tolerant.png";
import { Link } from "react-router-dom";

const navItems = [
  { name: "Home", href: "/", icon: <Home className="w-4 h-4" /> },
  { name: "About", href: "/about", icon: <User className="w-4 h-4" /> },
  { name: "Services", href: "/services", icon: <Briefcase className="w-4 h-4" /> },
  { name: "Projects", href: "/projects", icon: <FolderKanban className="w-4 h-4" /> },
  { name: "Contact", href: "/contact", icon: <Mail className="w-4 h-4" /> },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  const { scrollY } = useScroll();

  // Background transforms from transparent to white
  const navBackground = useTransform(
    scrollY,
    [0, 100],
    ["rgba(255, 255, 255, 0)", "rgba(255, 255, 255, 0.98)"]
  );

  const navBlur = useTransform(scrollY, [0, 100], ["blur(0px)", "blur(12px)"]);
  
  const navBorder = useTransform(
    scrollY,
    [0, 100],
    ["0 0 0 rgba(0,0,0,0)", "0 1px 0 rgba(0,0,0,0.05)"]
  );

  // Text color transforms for Get Quote button
  const quoteButtonTextColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(255, 255, 255, 1)", "rgba(0, 0, 0, 1)"]
  );

  const quoteButtonBackground = useTransform(
    scrollY,
    [0, 100],
    ["rgba(212, 175, 55, 1)", "rgba(255, 255, 255, 1)"] // gold to white
  );

  const quoteButtonBorder = useTransform(
    scrollY,
    [0, 100],
    ["0 0 0 rgba(212, 175, 55, 0)", "0 0 0 1px rgba(0, 0, 0, 0.1)"]
  );

  const phoneTextColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(255, 255, 255, 1)", "rgba(0, 0, 0, 0.7)"]
  );

  const scaleX = useSpring(useTransform(scrollY, [0, 500], [0, 1]), {
    stiffness: 100,
    damping: 30,
  });

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const handleMobileLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* NAVBAR - Always visible at top */}
      <motion.header
        ref={navRef}
        style={{
          backgroundColor: navBackground,
          backdropFilter: navBlur,
          WebkitBackdropFilter: navBlur,
          boxShadow: navBorder,
        }}
        className="fixed top-0 left-0 right-0 z-[9999]"
        initial={false}
        animate={{ y: 0 }}
        transition={{ duration: 0.2 }}
      >
        <nav className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* LOGO */}
            <Link to="/" className="!p-0">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative flex items-center p-2.5 rounded-2xl bg-white/80 backdrop-blur-sm border border-white/30 shadow-md hover:shadow-lg transition-shadow"
              >
                <motion.img
                  src={logo}
                  alt="Logo"
                  className="w-10 h-10 md:w-12 md:h-12 object-contain"
                  animate={{ y: [0, -2, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />
                <div className="ml-3 hidden sm:block">
                  <span className="text-lg font-serif font-semibold bg-gradient-to-r from-gold to-gold-dark bg-clip-text text-transparent">
                    BERYT24
                  </span>
                </div>
              </motion.div>
            </Link>

            {/* DESKTOP NAV */}
            <div className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.href}
                  icon={item.icon}
                  className="rounded-xl hover:bg-white/50 transition-all duration-200"
                >
                  {item.name}
                </NavLink>
              ))}
            </div>

            {/* DESKTOP CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <motion.div 
                style={{ color: phoneTextColor }}
                className="flex items-center gap-2 text-sm font-medium"
              >
                <Phone className="w-4 h-4 text-gold" />
                <a href="tel:+27727113929" className="hover:text-gold transition-colors">
                  +27 72 711 3929
                </a>
              </motion.div>

              <motion.div
                style={{
                  backgroundColor: quoteButtonBackground,
                  color: quoteButtonTextColor,
                  border: quoteButtonBorder,
                }}
                className="px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer hover:brightness-105"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  to="/contact"
                  className="flex items-center gap-1"
                >
                  Get Quote
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </motion.div>
            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-3 rounded-xl bg-white/80 backdrop-blur-sm border border-white/30 shadow-md hover:shadow-lg transition-all"
            >
              <Menu className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[9998]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />

            <motion.aside
              className="fixed right-0 top-0 h-full w-full max-w-sm bg-gradient-to-b from-white to-gray-50/95 backdrop-blur-xl border-l border-white/30 z-[9999] p-6 shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              {/* Mobile Menu Header */}
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-3">
                  <img
                    src={logo}
                    alt="Logo"
                    className="w-14 h-14 object-contain"
                  />
                  <div>
                    <span className="text-xl font-serif font-bold text-gray-800">BERYT24</span>
                    <p className="text-xs text-gray-500 mt-1">Premium Shopfitting</p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  <X className="w-6 h-6 text-gray-700" />
                </button>
              </div>

              {/* Mobile Navigation Items */}
              <div className="space-y-2 mb-10">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={handleMobileLinkClick}
                    className="flex items-center gap-4 px-5 py-4 rounded-xl text-gray-800 hover:bg-gradient-to-r hover:from-gold/5 hover:to-transparent hover:text-gray-900 transition-all group"
                  >
                    <div className="w-10 h-10 flex items-center justify-center bg-gray-100 group-hover:bg-gold/10 rounded-xl transition-colors">
                      {item.icon}
                    </div>
                    <span className="font-medium text-lg">{item.name}</span>
                    <ChevronRight className="w-4 h-4 ml-auto text-gray-400 group-hover:text-gold" />
                  </Link>
                ))}
              </div>

              {/* Mobile Contact Info */}
              <div className="absolute bottom-8 left-6 right-6">
                {/* Phone Number Card */}
                <div className="mb-6 p-4 bg-gradient-to-r from-gold/10 to-transparent rounded-xl border border-gold/20">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 flex items-center justify-center bg-gold/20 rounded-lg">
                      <Phone className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Call Us Directly</p>
                      <a 
                        href="tel:+27727113929" 
                        className="text-lg font-semibold text-gray-800 hover:text-gold transition-colors"
                        onClick={handleMobileLinkClick}
                      >
                        +27 72 711 3929
                      </a>
                    </div>
                  </div>
                </div>

                {/* Get Quote Button */}
                <Link
                  to="/contact"
                  onClick={handleMobileLinkClick}
                  className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-gold to-gold-dark text-white rounded-xl shadow-lg hover:shadow-xl hover:brightness-110 transition-all font-semibold"
                >
                  <Sparkles className="w-5 h-5" />
                  Get Free Quote
                  <ChevronRight className="w-5 h-5" />
                </Link>

                {/* Brand Tagline */}
                <div className="mt-6 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <Award className="w-4 h-4 text-gold" />
                    <span className="text-xs text-gray-500">Excellence in Every Detail</span>
                    <Award className="w-4 h-4 text-gold" />
                  </div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* SCROLL INDICATOR */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold to-gold-dark z-[10000] origin-left"
        style={{ scaleX }}
      />
    </>
  );
}