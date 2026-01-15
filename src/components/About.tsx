import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Target, Eye, Award, Shield, Users, Clock, TrendingUp } from "lucide-react";

export default function About() {
  return (
    <section className="section-padding bg-background overflow-hidden">
      <div className="container-luxury">
        {/* Header Section */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-uppercase-spaced text-gold mb-4 block">
              Who We Are
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-foreground leading-tight mb-8">
              About <span className="text-gold">BERYT24</span>
            </h1>
            <p className="text-xl text-muted-foreground font-sans leading-relaxed">
              Transforming visions into exceptional built environments across South Africa
            </p>
          </motion.div>
        </div>

        {/* About Us Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 mb-24">
          {/* Left - Main Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-2xl md:text-3xl font-serif text-foreground mb-6">
                ABOUT US
              </h2>
              <div className="space-y-6 text-muted-foreground font-sans text-lg leading-relaxed">
                <p>
                  Beryth24 is a proudly South African construction company delivering expert services 
                  across a broad range of construction and interior fit-out projects. We specialize 
                  in both new builds and the refurbishment or maintenance of existing structures, 
                  offering tailored solutions that meet each client's specific vision and requirements.
                </p>
                <p>
                  Our experienced team manages both traditional and turnkey projects, adapting 
                  seamlessly to any procurement model. At every stage, we are driven by a commitment 
                  to safety, superior workmanship, timely delivery, and exceptional value for money.
                </p>
                <p>
                  With a diverse portfolio spanning the public, private, and parastatal sectors, 
                  we take pride in the long-term relationships we've built. A large portion of 
                  our work comes from returning clients and referrals — a testament to the trust, 
                  reliability, and quality that define Beryth24.
                </p>
              </div>
            </div>

            {/* Core Values */}
            <div className="grid grid-cols-2 gap-6 mt-12">
              {[
                { icon: Shield, label: "Safety First", color: "text-blue-500" },
                { icon: Award, label: "Quality Craftsmanship", color: "text-gold" },
                { icon: Clock, label: "Timely Delivery", color: "text-emerald-500" },
                { icon: Users, label: "Client Relationships", color: "text-purple-500" },
              ].map((value, index) => (
                <motion.div
                  key={value.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 * index }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4 p-4 bg-secondary group hover:bg-secondary/80 transition-colors duration-300"
                >
                  <div className={`w-10 h-10 flex items-center justify-center ${value.color}`}>
                    <value.icon className="w-6 h-6" />
                  </div>
                  <span className="font-medium text-foreground">{value.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Mission & Vision */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="space-y-12"
          >
            {/* Mission Card */}
            <div className="relative p-8 bg-gradient-to-br from-gold/10 to-transparent border border-gold/20">
              <div className="absolute -top-4 left-8 px-4 py-2 bg-gold text-background text-sm font-medium">
                OUR MISSION
              </div>
              <div className="flex items-start gap-6 mt-4">
                <div className="w-12 h-12 flex items-center justify-center bg-gold/20">
                  <Target className="w-6 h-6 text-gold" />
                </div>
                <div className="flex-1">
                  <p className="text-lg text-foreground font-sans leading-relaxed">
                    To be South Africa's leading shopfitting company, known for transforming 
                    retail and commercial spaces into exceptional environments. We strive to 
                    set the standard for creativity, quality, and reliability in every project we undertake.
                  </p>
                </div>
              </div>
            </div>

            {/* Vision Card */}
            <div className="relative p-8 bg-gradient-to-br from-secondary to-background border border-border">
              <div className="absolute -top-4 left-8 px-4 py-2 bg-foreground text-background text-sm font-medium">
                OUR VISION
              </div>
              <div className="flex items-start gap-6 mt-4">
                <div className="w-12 h-12 flex items-center justify-center bg-foreground/10">
                  <Eye className="w-6 h-6 text-foreground" />
                </div>
                <div className="flex-1">
                  <p className="text-lg text-foreground font-sans leading-relaxed">
                    Our vision is to redefine excellence in construction and interior fit-out 
                    solutions, creating spaces that inspire, function flawlessly, and stand 
                    the test of time. We aim to be the trusted partner for businesses seeking 
                    premium, innovative, and sustainable built environments.
                  </p>
                </div>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 mt-8">
              {[
                { number: "25+", label: "Years Experience", icon: TrendingUp },
                { number: "500+", label: "Projects Delivered" },
                { number: "95%", label: "Repeat Clients" },
                { number: "100%", label: "Satisfaction Rate" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-6 bg-secondary group hover:bg-secondary/80 transition-all duration-300"
                >
                  <div className="text-4xl md:text-5xl font-serif text-foreground mb-2 group-hover:text-gold transition-colors duration-300">
                    {stat.number}
                  </div>
                  <div className="text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center border-t border-border pt-16 mt-16"
        >
          <h3 className="text-3xl md:text-4xl font-serif text-foreground mb-6">
            Ready to Transform Your Space?
          </h3>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            Partner with Beryth24 for premium construction and fit-out solutions 
            that exceed expectations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="btn-luxury text-sm group"
            >
              Get in Touch
              <ArrowRight className="ml-3 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/projects"
              className="btn-luxury-outline text-sm group"
            >
              View Our Work
              <ArrowRight className="ml-3 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}