import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { MapPin, Phone, Mail, Send, Clock, Building, MessageSquare, ChevronRight, Sparkles, Target, Award } from "lucide-react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary/10 to-background">
      <Navbar />
      <main>
        {/* Premium Hero Section with Color */}
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 overflow-hidden">
          {/* Colorful Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-purple-600/5 to-emerald-600/10" />
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-blue-500/30 via-purple-500/40 to-emerald-500/30" />
          
          {/* Animated Color Orbs */}
          <div className="absolute top-1/4 -left-24 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 -right-24 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-500" />
          
          <div className="container-luxury relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center max-w-4xl mx-auto"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-3 mb-8 px-8 py-3 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-emerald-500/10 backdrop-blur-sm rounded-full border border-blue-500/20"
              >
                <Sparkles className="w-5 h-5 text-blue-500" />
                <span className="text-sm font-medium bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 bg-clip-text text-transparent">
                  Get in Touch
                </span>
                <Sparkles className="w-5 h-5 text-emerald-500" />
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-5xl md:text-6xl lg:text-7xl font-serif text-foreground leading-tight mb-6"
              >
                <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 bg-clip-text text-transparent">
                  Let's Create
                </span>
                <br />
                Something Extraordinary
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-xl text-muted-foreground font-sans leading-relaxed max-w-2xl mx-auto"
              >
                Share your vision with us and let our expertise transform your space into a masterpiece of design and functionality.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Main Contact Section */}
        <section className="py-20 md:py-32">
          <div className="container-luxury">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
              {/* Form Section */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Form Background with Color */}
                <div className="absolute -inset-4 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-emerald-500/5 rounded-3xl blur-xl" />
                <div className="relative bg-background/80 backdrop-blur-sm border border-border/50 rounded-2xl p-10 shadow-2xl shadow-blue-500/5">
                  <div className="flex items-center gap-4 mb-10">
                    <div className="w-16 h-16 flex items-center justify-center bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl">
                      <Send className="w-8 h-8 text-blue-600" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-serif text-foreground">
                        Start Your Project
                      </h2>
                      <p className="text-sm text-muted-foreground mt-2">
                        We'll respond within 24 hours
                      </p>
                    </div>
                  </div>
                  
                  <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="group">
                        <label className="text-sm font-medium text-foreground mb-3 block">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full bg-secondary/30 border border-border rounded-xl px-5 py-4 text-foreground font-sans focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all group-hover:border-purple-500/50"
                          placeholder="John Smith"
                        />
                      </div>
                      <div className="group">
                        <label className="text-sm font-medium text-foreground mb-3 block">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full bg-secondary/30 border border-border rounded-xl px-5 py-4 text-foreground font-sans focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all group-hover:border-purple-500/50"
                          placeholder="john@company.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="group">
                        <label className="text-sm font-medium text-foreground mb-3 block">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full bg-secondary/30 border border-border rounded-xl px-5 py-4 text-foreground font-sans focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all group-hover:border-purple-500/50"
                          placeholder="+27 12 345 6789"
                        />
                      </div>
                      <div className="group">
                        <label className="text-sm font-medium text-foreground mb-3 block">
                          Project Type
                        </label>
                        <select
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleChange}
                          className="w-full bg-secondary/30 border border-border rounded-xl px-5 py-4 text-foreground font-sans focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all group-hover:border-purple-500/50 cursor-pointer"
                        >
                          <option value="">Select project type</option>
                          <option value="shopfitting" className="bg-background">Shopfitting</option>
                          <option value="office-fitout" className="bg-background">Office Fit-out</option>
                          <option value="retail" className="bg-background">Retail</option>
                          <option value="hospitality" className="bg-background">Hospitality</option>
                          <option value="maintenance" className="bg-background">Maintenance</option>
                          <option value="other" className="bg-background">Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="group">
                      <label className="text-sm font-medium text-foreground mb-3 block">
                        Project Details *
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={6}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full bg-secondary/30 border border-border rounded-xl px-5 py-4 text-foreground font-sans focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all group-hover:border-purple-500/50 resize-none"
                        placeholder="Tell us about your vision, requirements, and timeline..."
                      />
                    </div>

                    <button
                      type="submit"
                      className="group relative w-full bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 text-white font-semibold py-5 rounded-xl hover:shadow-2xl hover:shadow-purple-500/30 hover:-translate-y-1 transition-all duration-500 overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <span className="relative flex items-center justify-center gap-3">
                        Send Message
                        <Send className="w-5 h-5 transition-transform group-hover:translate-x-2 group-hover:rotate-12" />
                      </span>
                    </button>
                  </form>
                </div>
              </motion.div>

              {/* Contact Info & Map Section */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                {/* Contact Info Cards */}
                <div className="grid grid-cols-1 gap-8">
                  {/* Contact Information */}
                  <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-background to-secondary/50 border border-border/50 p-8 shadow-xl shadow-purple-500/5">
                    <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-xl" />
                    <div className="flex items-center gap-4 mb-10">
                      <div className="w-14 h-14 flex items-center justify-center bg-gradient-to-br from-emerald-500/20 to-blue-500/20 rounded-2xl">
                        <Building className="w-7 h-7 text-emerald-600" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-serif text-foreground">
                          Contact Information
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          Reach out to our dedicated team
                        </p>
                      </div>
                    </div>
                    
                    <div className="space-y-8">
                      {/* Address */}
                      <div className="group flex items-start gap-5 p-4 rounded-xl hover:bg-gradient-to-r hover:from-blue-500/5 hover:to-purple-500/5 transition-all duration-300">
                        <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl group-hover:scale-110 transition-transform duration-300">
                          <MapPin className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-semibold text-blue-600 mb-2">ADDRESS</h4>
                          <p className="text-foreground font-sans">
                            16 TARRY ROAD, FACTORY 3 & 4<br />
                            ALRODE, ALBERTON<br />
                            JOHANNESBURG, SOUTH AFRICA
                          </p>
                        </div>
                      </div>

                      {/* Email */}
                      <div className="group flex items-start gap-5 p-4 rounded-xl hover:bg-gradient-to-r hover:from-purple-500/5 hover:to-emerald-500/5 transition-all duration-300">
                        <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-purple-500/20 to-emerald-500/20 rounded-xl group-hover:scale-110 transition-transform duration-300">
                          <Mail className="w-6 h-6 text-purple-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-semibold text-purple-600 mb-2">EMAIL</h4>
                          <a 
                            href="mailto:info@beryth24.co.za" 
                            className="text-foreground font-sans hover:text-purple-600 transition-colors duration-300 group-hover:underline"
                          >
                            info@beryth24.co.za
                          </a>
                        </div>
                      </div>

                      {/* Phone */}
                      <div className="group flex items-start gap-5 p-4 rounded-xl hover:bg-gradient-to-r hover:from-emerald-500/5 hover:to-blue-500/5 transition-all duration-300">
                        <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-emerald-500/20 to-blue-500/20 rounded-xl group-hover:scale-110 transition-transform duration-300">
                          <Phone className="w-6 h-6 text-emerald-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-semibold text-emerald-600 mb-2">PHONE NUMBERS</h4>
                          <div className="space-y-3">
                            <a 
                              href="tel:+27727113929" 
                              className="block text-foreground font-sans hover:text-emerald-600 transition-colors duration-300 group-hover:underline"
                            >
                              072 711 3929
                            </a>
                            <a 
                              href="tel:+27761258113" 
                              className="block text-foreground font-sans hover:text-emerald-600 transition-colors duration-300 group-hover:underline"
                            >
                              076 125 8113
                            </a>
                          </div>
                        </div>
                      </div>

                      {/* Hours */}
                      <div className="group flex items-start gap-5 p-4 rounded-xl hover:bg-gradient-to-r hover:from-blue-500/5 hover:to-purple-500/5 transition-all duration-300">
                        <div className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-xl group-hover:scale-110 transition-transform duration-300">
                          <Clock className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-semibold text-blue-600 mb-2">OFFICE HOURS</h4>
                          <p className="text-foreground font-sans">
                            Monday - Friday: 8:00 AM - 5:00 PM<br />
                            Saturday: By Appointment<br />
                            Sunday: Closed
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Map Section */}
                  <div className="relative overflow-hidden rounded-2xl border border-border/50 shadow-xl shadow-blue-500/5">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-emerald-500/10" />
                    <div className="relative p-6 border-b border-border/50">
                      <h4 className="font-semibold text-foreground flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-blue-600" />
                        Our Location
                        <span className="text-xs font-normal text-muted-foreground ml-2">
                          Get directions
                        </span>
                      </h4>
                    </div>
                    <div className="h-[320px] relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-b from-blue-500/20 to-transparent z-10 pointer-events-none" />
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.126096772125!2d28.11372111504225!3d-26.21821348343161!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e950e8a6a8a8a8b%3A0x8f2e5b5b5b5b5b5b!2s16%20Tarry%20Rd%2C%20Alrode%2C%20Alberton%2C%201451%2C%20South%20Africa!5e0!3m2!1sen!2sza!4v1638276282801!5m2!1sen!2sza"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="hover:scale-105 transition-transform duration-700"
                        title="BERYT24 Office Location"
                      />
                    </div>
                    <div className="p-5 text-center bg-gradient-to-r from-background/80 to-background/50 backdrop-blur-sm">
                      <p className="text-sm font-medium text-foreground">
                        16 Tarry Road, Alrode, Alberton
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Johannesburg, South Africa
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Quick Contact Banner */}
        <section className="py-20 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-emerald-600/10 border-y border-border/50">
          <div className="container-luxury">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto"
            >
              <div className="inline-flex items-center gap-3 mb-6 px-6 py-3 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-emerald-500/20 rounded-full">
                <Target className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 bg-clip-text text-transparent">
                  Immediate Assistance
                </span>
                <Award className="w-5 h-5 text-emerald-600" />
              </div>
              
              <h3 className="text-3xl md:text-4xl font-serif text-foreground mb-8">
                Ready to Start Your Project?
              </h3>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <a 
                  href="tel:+27727113929" 
                  className="group relative px-10 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-2xl hover:shadow-blue-500/30 hover:-translate-y-1 transition-all duration-500"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl" />
                  <span className="relative flex items-center justify-center gap-3 font-semibold">
                    <Phone className="w-5 h-5" />
                    Call: 072 711 3929
                  </span>
                </a>
                
                <a 
                  href="mailto:info@beryth24.co.za" 
                  className="group relative px-10 py-4 bg-gradient-to-r from-transparent via-purple-500/10 to-transparent border border-purple-500/30 text-foreground rounded-xl hover:bg-gradient-to-r hover:from-purple-600 hover:to-emerald-600 hover:text-white hover:border-transparent hover:shadow-2xl hover:shadow-purple-500/30 hover:-translate-y-1 transition-all duration-500"
                >
                  <span className="flex items-center justify-center gap-3 font-semibold">
                    <Mail className="w-5 h-5" />
                    Email: info@beryth24.co.za
                  </span>
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ContactPage;