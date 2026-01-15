import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CTA from "../components/CTA";
import { Award, Target, Users, Shield, Clock, Star, Building, CheckCircle } from "lucide-react";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero Section with Gradient */}
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-background" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
          
          <div className="container-luxury relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl text-center mx-auto"
            >
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-3 text-uppercase-spaced text-gold mb-8 px-6 py-2 bg-gold/10 rounded-full"
              >
                <Star className="w-4 h-4" />
                About Beryth24
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-5xl md:text-6xl lg:text-7xl font-serif text-foreground leading-tight mb-6"
              >
                Crafting
                <br />
                <span className="text-gold">Excellence</span> Across
                <br />
                South Africa
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl text-muted-foreground font-sans leading-relaxed max-w-2xl mx-auto"
              >
                Proudly South African construction specialists transforming visions into exceptional built environments.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* About Us Section with Stats */}
        <section className="section-padding bg-background">
          <div className="container-luxury">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
              >
                <div className="sticky top-24">
                  <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-8">
                    About
                    <br />
                    <span className="text-gold">BERYT24</span>
                  </h2>
                  <div className="w-20 h-1 bg-gold mb-8" />
                  <p className="text-lg text-muted-foreground font-sans leading-relaxed">
                    A proudly South African construction company delivering expert services across a broad range of construction and interior fit-out projects.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div className="space-y-6 text-muted-foreground font-sans text-lg leading-relaxed">
                  <p>
                    We specialize in both new builds and the refurbishment or maintenance of existing structures, offering tailored solutions that meet each client's specific vision and requirements.
                  </p>
                  <p>
                    Our experienced team manages both traditional and turnkey projects, adapting seamlessly to any procurement model. At every stage, we are driven by a commitment to safety, superior workmanship, timely delivery, and exceptional value for money.
                  </p>
                  <p>
                    With a diverse portfolio spanning the public, private, and parastatal sectors, we take pride in the long-term relationships we've built. A large portion of our work comes from returning clients and referrals — a testament to the trust, reliability, and quality that define Beryth24.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Mission & Vision Cards */}
        <section className="py-20 md:py-32 bg-gradient-to-b from-background to-secondary/30">
          <div className="container-luxury">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-16 md:mb-20"
            >
              <span className="inline-flex items-center gap-3 text-uppercase-spaced text-gold mb-4 px-6 py-2 bg-gold/10 rounded-full">
                <Target className="w-4 h-4" />
                Our Purpose & Vision
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-foreground">
                Mission & Vision
              </h2>
            </motion.div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
              {/* Mission Card */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-background to-secondary border border-border hover:border-gold/50 transition-all duration-500"
              >
                <div className="absolute top-0 left-0 w-32 h-32 bg-gold/5 rounded-full -translate-x-16 -translate-y-16 group-hover:scale-150 transition-transform duration-700" />
                <div className="relative p-10">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-14 h-14 flex items-center justify-center bg-gold/10 rounded-xl">
                      <Target className="w-7 h-7 text-gold" />
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-widest text-gold">Our Purpose</span>
                      <h3 className="text-2xl font-serif text-foreground mt-1">Mission</h3>
                    </div>
                  </div>
                  <p className="text-lg text-muted-foreground font-sans leading-relaxed">
                    To be South Africa's leading shopfitting company, known for transforming retail and commercial spaces into exceptional environments. We strive to set the standard for creativity, quality, and reliability in every project we undertake.
                  </p>
                </div>
              </motion.div>

              {/* Vision Card */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gold/5 via-gold/5 to-background border border-gold/20 hover:border-gold/40 transition-all duration-500"
              >
                <div className="absolute bottom-0 right-0 w-40 h-40 bg-gold/5 rounded-full translate-x-20 translate-y-20 group-hover:scale-150 transition-transform duration-700" />
                <div className="relative p-10">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-14 h-14 flex items-center justify-center bg-gold/20 rounded-xl">
                      <Star className="w-7 h-7 text-gold" />
                    </div>
                    <div>
                      <span className="text-xs uppercase tracking-widest text-gold">Our Aspiration</span>
                      <h3 className="text-2xl font-serif text-foreground mt-1">Vision</h3>
                    </div>
                  </div>
                  <p className="text-lg text-muted-foreground font-sans leading-relaxed">
                    To redefine excellence in construction and interior fit-out solutions, creating spaces that inspire, function flawlessly, and stand the test of time. We aim to be the trusted partner for businesses seeking premium, innovative, and sustainable built environments.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="section-padding bg-background">
          <div className="container-luxury">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <span className="inline-flex items-center gap-3 text-uppercase-spaced text-gold mb-4 px-6 py-2 bg-gold/10 rounded-full">
                <CheckCircle className="w-4 h-4" />
                Our Core Values
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-foreground">
                The Principles That
                <br />
                <span className="text-gold">Define Our Work</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Shield,
                  title: "Safety First",
                  description: "Prioritizing safety at every stage of construction and fit-out",
                  color: "bg-blue-500/10",
                  iconColor: "text-blue-500"
                },
                {
                  icon: Award,
                  title: "Quality Craftsmanship",
                  description: "Superior workmanship and attention to detail in every project",
                  color: "bg-gold/10",
                  iconColor: "text-gold"
                },
                {
                  icon: Clock,
                  title: "Timely Delivery",
                  description: "Commitment to project timelines and efficient execution",
                  color: "bg-emerald-500/10",
                  iconColor: "text-emerald-500"
                },
                {
                  icon: Users,
                  title: "Client Relationships",
                  description: "Building lasting partnerships based on trust and reliability",
                  color: "bg-purple-500/10",
                  iconColor: "text-purple-500"
                },
              ].map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative overflow-hidden bg-secondary/30 rounded-xl p-8 border border-border/50 hover:border-gold/30 transition-all duration-500 hover:-translate-y-2"
                >
                  <div className={`absolute top-4 right-4 w-16 h-16 ${value.color} rounded-full blur-xl opacity-50 group-hover:opacity-70 transition-opacity duration-500`} />
                  <div className={`w-16 h-16 ${value.color} rounded-xl flex items-center justify-center mb-6 relative z-10`}>
                    <value.icon className={`w-8 h-8 ${value.iconColor}`} />
                  </div>
                  <h3 className="text-xl font-serif text-foreground mb-4 relative z-10">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground font-sans text-sm leading-relaxed relative z-10">
                    {value.description}
                  </p>
                  <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent group-hover:w-full transition-all duration-700" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 md:py-32 bg-gradient-to-b from-background to-secondary">
          <div className="container-luxury">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-16 md:mb-20"
            >
              <span className="inline-flex items-center gap-3 text-uppercase-spaced text-gold mb-4 px-6 py-2 bg-gold/10 rounded-full">
                <Building className="w-4 h-4" />
                Our Advantage
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-foreground">
                Why Choose
                <br />
                <span className="text-gold">Beryth24</span>
              </h2>
              <p className="text-lg text-muted-foreground font-sans leading-relaxed max-w-2xl mx-auto mt-6">
                Discover the distinct advantages that make us the preferred choice for premium construction and fit-out solutions.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Expert Team",
                  description: "Our experienced professionals bring decades of combined expertise to every project.",
                  highlight: "25+ Years",
                  icon: Users
                },
                {
                  title: "End-to-End Service",
                  description: "From initial concept to final handover, we manage every aspect of your project.",
                  highlight: "Full Turnkey",
                  icon: CheckCircle
                },
                {
                  title: "Proven Track Record",
                  description: "A portfolio of successful projects across multiple sectors and industries.",
                  highlight: "500+ Projects",
                  icon: Award
                },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="group relative overflow-hidden bg-background border border-border/50 rounded-2xl p-10 hover:border-gold/30 transition-all duration-500 hover:-translate-y-2"
                >
                  <div className="absolute top-6 right-6 w-16 h-16 bg-gold/5 rounded-full blur-xl opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
                  <div className="w-16 h-16 flex items-center justify-center bg-gold/10 rounded-xl mb-6">
                    <item.icon className="w-8 h-8 text-gold" />
                  </div>
                  <div className="text-xs uppercase tracking-widest text-gold mb-2">
                    {item.highlight}
                  </div>
                  <h3 className="text-xl font-serif text-foreground mb-4">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground font-sans leading-relaxed">
                    {item.description}
                  </p>
                  <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-transparent via-gold to-transparent group-hover:w-full transition-all duration-700" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;