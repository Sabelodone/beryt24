import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, ChevronRight } from "lucide-react";

const footerLinks = {
  company: [
    { name: "About Us", href: "/about" },
    { name: "Our Projects", href: "/projects" },
    { name: "Our Services", href: "/about#services" },
    { name: "Contact Us", href: "/contact" },
  ],
  services: [
    { name: "Premium Shopfitting", href: "/about#services" },
    { name: "Custom Finishes", href: "/about#services" },
    { name: "Bespoke Furniture", href: "/about#services" },
    { name: "Complete Fit-out", href: "/about#services" },
  ],
};

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: "#" },
  { name: "Instagram", icon: Instagram, href: "#" },
  { name: "LinkedIn", icon: Linkedin, href: "#" },
];

export default function Footer() {
  return (
    <footer className="relative bg-background overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-gold/5 via-transparent to-transparent opacity-50" />
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      
      <div className="container-luxury relative z-10">
        {/* Main Footer */}
        <div className="py-20 md:py-28 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <Link to="/" className="inline-block mb-8 group">
              <span className="text-3xl font-serif font-bold text-foreground tracking-tight">
                BERYT
                <span className="text-gold">24</span>
              </span>
              <div className="w-12 h-0.5 bg-gold mt-2 transform origin-left transition-transform duration-500 group-hover:scale-x-125" />
            </Link>
            <p className="text-muted-foreground font-sans text-sm leading-relaxed mb-8 tracking-wide">
              Exquisite shopfitting and interior fit-out specialists crafting 
              premium commercial spaces with unmatched precision and elegance.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="group relative w-12 h-12 flex items-center justify-center bg-secondary hover:bg-gold transition-all duration-500 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/0 via-gold/10 to-gold/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <social.icon className="w-5 h-5 text-foreground group-hover:text-background relative z-10 transition-colors duration-300" />
                  <div className="absolute inset-0 border border-gold/20 group-hover:border-gold transition-colors duration-300" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Company Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <div className="mb-8">
              <h4 className="text-sm uppercase tracking-[0.3em] text-gold font-medium mb-6">Company</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.name} className="group">
                    <Link
                      to={link.href}
                      className="flex items-center text-muted-foreground hover:text-foreground font-sans text-sm transition-all duration-300 group-hover:translate-x-2"
                    >
                      <ChevronRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0" />
                      <span className="relative">
                        {link.name}
                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-500" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Services Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="mb-8">
              <h4 className="text-sm uppercase tracking-[0.3em] text-gold font-medium mb-6">Services</h4>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.name} className="group">
                    <Link
                      to={link.href}
                      className="flex items-center text-muted-foreground hover:text-foreground font-sans text-sm transition-all duration-300 group-hover:translate-x-2"
                    >
                      <ChevronRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0" />
                      <span className="relative">
                        {link.name}
                        <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-500" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <div className="mb-8">
              <h4 className="text-sm uppercase tracking-[0.3em] text-gold font-medium mb-6">Contacts</h4>
              <ul className="space-y-6">
                <li className="group">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 flex items-center justify-center bg-secondary group-hover:bg-gold transition-all duration-500 flex-shrink-0">
                      <Mail className="w-4 h-4 text-foreground group-hover:text-background transition-colors duration-300" />
                    </div>
                    <div>
                      <a
                        href="mailto:info@beryth24.co.za"
                        className="text-foreground font-sans text-sm transition-colors duration-300 block mb-1"
                      >
                        info@beryth24.co.za
                      </a>
                      <p className="text-xs text-muted-foreground">Email Inquiries</p>
                    </div>
                  </div>
                </li>
                <li className="group">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 flex items-center justify-center bg-secondary group-hover:bg-gold transition-all duration-500 flex-shrink-0">
                      <MapPin className="w-4 h-4 text-foreground group-hover:text-background transition-colors duration-300" />
                    </div>
                    <div>
                      <p className="text-foreground font-sans text-sm mb-1">16 TARRY ROAD, FACTORY 3</p>
                      <p className="text-xs text-muted-foreground">Johannesburg, South Africa</p>
                    </div>
                  </div>
                </li>
                <li className="group">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 flex items-center justify-center bg-secondary group-hover:bg-gold transition-all duration-500 flex-shrink-0">
                      <Phone className="w-4 h-4 text-foreground group-hover:text-background transition-colors duration-300" />
                    </div>
                    <div>
                      <a
                        href="tel:+27123456789"
                        className="text-foreground font-sans text-sm transition-colors duration-300 block mb-1"
                      >
                        +27 12 345 6789
                      </a>
                      <p className="text-xs text-muted-foreground">Call Us Directly</p>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
            
            {/* Newsletter Signup */}
            <div className="mt-10">
              <p className="text-sm text-muted-foreground mb-4">Stay updated with our latest projects</p>
              <div className="relative">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full px-4 py-3 bg-secondary border border-border text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:border-gold transition-colors duration-300"
                />
                <button className="absolute right-2 top-2 px-4 py-1.5 bg-gold text-background text-xs uppercase tracking-wider hover:bg-gold/90 transition-colors duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-px bg-gold/50" />
            <p className="text-muted-foreground font-sans text-xs tracking-wide">
              © {new Date().getFullYear()} BERYT24 Shopfitting. Excellence in every detail.
            </p>
          </div>
          
          <div className="flex items-center gap-8">
            <a href="#" className="text-muted-foreground hover:text-foreground font-sans text-xs uppercase tracking-wider transition-colors duration-300 relative group">
              <span>Privacy Policy</span>
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-500" />
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground font-sans text-xs uppercase tracking-wider transition-colors duration-300 relative group">
              <span>Terms of Service</span>
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-500" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}