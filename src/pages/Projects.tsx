import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CTA from "../components/CTA";
import { Link } from "react-router-dom";
import { ArrowUpRight, Plus, Building, Utensils, Store, BanknoteIcon } from "lucide-react";

import projectRetail from "@/assets/project-retail.jpg";
import projectRestaurant from "@/assets/project-restaurant.jpg";
import projectBank from "@/assets/project-bank.jpg";
import projectSupermarket from "@/assets/project-supermarket.jpg";

const projects = [
  {
    title: "ABSA Flagship Branch",
    category: "Banking",
    location: "Johannesburg",
    year: "2024",
    image: projectBank,
    slug: "absa-flagship",
    description: "A complete transformation of ABSA's flagship branch, featuring premium materials and cutting-edge design.",
    icon: BanknoteIcon,
  },
  {
    title: "Dopio Zero Restaurant",
    category: "Hospitality",
    location: "Cape Town",
    year: "2024",
    image: projectRestaurant,
    slug: "dopio-zero",
    description: "An intimate dining experience crafted with warm woods, brass accents, and sophisticated lighting.",
    icon: Utensils,
  },
  {
    title: "Standard Bank HQ",
    category: "Corporate",
    location: "Johannesburg",
    year: "2023",
    image: projectRetail,
    slug: "standard-bank",
    description: "Executive floor fit-out combining modern functionality with timeless elegance.",
    icon: Building,
  },
  {
    title: "SPAR Premium Store",
    category: "Retail",
    location: "Pretoria",
    year: "2023",
    image: projectSupermarket,
    slug: "spar-premium",
    description: "A fresh approach to grocery retail with innovative display solutions and customer-centric design.",
    icon: Store,
  },
  {
    title: "FNB Innovation Hub",
    category: "Banking",
    location: "Durban",
    year: "2023",
    image: projectBank,
    slug: "fnb-innovation",
    description: "A modern banking space designed to foster innovation and enhance customer engagement.",
    icon: BanknoteIcon,
  },
  {
    title: "Pick n Pay Flagship",
    category: "Retail",
    location: "Cape Town",
    year: "2022",
    image: projectSupermarket,
    slug: "pick-n-pay",
    description: "Complete store renovation with focus on premium product presentation and customer flow.",
    icon: Store,
  },
];

const categoryFilters = ["All", "Banking", "Hospitality", "Corporate", "Retail"];

const ProjectsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 md:pt-40 md:pb-24 bg-gradient-to-b from-secondary to-background">
          <div className="container-luxury">
            <div className="max-w-6xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-12"
              >
                <div className="inline-flex items-center gap-3 text-gold mb-6">
                  <div className="w-12 h-px bg-gold/50" />
                  <span className="text-uppercase-spaced text-sm tracking-[0.3em]">
                    Our Portfolio
                  </span>
                  <div className="w-12 h-px bg-gold/50" />
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif text-foreground leading-[0.9] mb-8 tracking-tight">
                  Featured
                  <br />
                  <span className="text-gold">Projects</span>
                </h1>
                <p className="text-lg text-muted-foreground font-sans leading-relaxed max-w-2xl mx-auto px-4">
                  A curated selection of transformative spaces crafted for South Africa's 
                  leading brands, showcasing precision, elegance, and innovation.
                </p>
              </motion.div>

              {/* Category Filters */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="flex justify-center items-center gap-4 mb-4 flex-wrap"
              >
                {categoryFilters.map((filter) => (
                  <button
                    key={filter}
                    className={`px-6 py-3 text-sm uppercase tracking-wider transition-all duration-300 ${
                      filter === "All"
                        ? "bg-gold text-background"
                        : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-20 md:py-32 bg-background">
          <div className="container-luxury">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
              {projects.map((project, index) => (
                <motion.div
                  key={project.slug}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: Math.floor(index / 3) * 0.2 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className="group"
                >
                  <Link
                    to={`/projects/${project.slug}`}
                    className="block h-full bg-secondary hover:bg-secondary/90 transition-all duration-500"
                  >
                    {/* Image Container */}
                    <div className="relative overflow-hidden aspect-square">
                      <motion.div
                        whileHover={{ scale: 1.08 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="w-full h-full"
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                      </motion.div>
                      
                      {/* Category Icon */}
                      <div className="absolute top-6 left-6 w-12 h-12 bg-background/90 backdrop-blur-sm flex items-center justify-center">
                        <project.icon className="w-5 h-5 text-gold" />
                      </div>
                      
                      {/* View Project */}
                      <div className="absolute bottom-6 right-6 flex items-center gap-2 text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                        <span>View Project</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-8 border-t border-border/50">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <span className="text-xs uppercase tracking-[0.2em] text-gold">
                            {project.category}
                          </span>
                          <div className="w-1 h-1 bg-gold/50 rounded-full" />
                          <span className="text-xs text-muted-foreground">
                            {project.year}
                          </span>
                        </div>
                      </div>
                      
                      <h3 className="text-2xl font-serif text-foreground mb-3 leading-tight">
                        {project.title}
                      </h3>
                      
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-px bg-gold/30" />
                        <span className="text-sm text-muted-foreground">
                          {project.location}
                        </span>
                      </div>
                      
                      <p className="text-muted-foreground font-sans text-sm leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                      
                      <div className="mt-6 pt-6 border-t border-border/30 flex items-center justify-between">
                        <span className="text-xs uppercase tracking-wider text-muted-foreground">
                          Explore Details
                        </span>
                        <div className="w-8 h-8 rounded-full border border-gold/30 flex items-center justify-center group-hover:bg-gold group-hover:border-gold transition-all duration-300">
                          <Plus className="w-4 h-4 text-gold group-hover:text-background transition-colors duration-300" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Stats Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="mt-32 pt-20 border-t border-border/50"
            >
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {[
                  { value: "50+", label: "Projects Completed" },
                  { value: "15", label: "Industry Awards" },
                  { value: "100%", label: "Client Satisfaction" },
                  { value: "12", label: "Years Experience" },
                ].map((stat, index) => (
                  <div key={index} className="space-y-3">
                    <div className="text-4xl md:text-5xl font-serif text-foreground">
                      {stat.value}
                    </div>
                    <div className="w-12 h-px bg-gold mx-auto" />
                    <div className="text-sm uppercase tracking-wider text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Call to Action Banner */}
        <section className="py-20 bg-gradient-to-r from-background via-secondary/50 to-background border-y border-border/50">
          <div className="container-luxury">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-serif text-foreground mb-6">
                Ready to Transform
                <br />
                Your Space?
              </h2>
              <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
                Let's collaborate to create something extraordinary. Our team is ready to bring your vision to life.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 bg-gold text-background px-10 py-4 text-sm uppercase tracking-wider hover:bg-gold/90 transition-all duration-300 group"
              >
                Start Your Project
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
            </div>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default ProjectsPage;