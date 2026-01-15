import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import projectRetail from "../assets/project-retail.jpg";
import projectRestaurant from "../assets/project-restaurant.jpg";
import projectBank from "../assets/project-bank.jpg";
import projectSupermarket from "../assets/project-supermarket.jpg";
const projects: Array<{
  title: string;
  category: string;
  image: string;
  slug: string;
  year: string;
  location: string;
  stats: Record<string, string>;
}> = [
  {
    title: "ABSA Flagship Branch",
    category: "Banking",
    image: projectBank,
    slug: "absa-flagship",
    year: "2024",
    location: "Johannesburg",
    stats: { area: "2,500 sqm", duration: "8 months" },
  },
  {
    title: "Dopio Zero Restaurant",
    category: "Hospitality",
    image: projectRestaurant,
    slug: "dopio-zero",
    year: "2024",
    location: "Cape Town",
    stats: { capacity: "85 guests", duration: "6 months" },
  },
  {
    title: "Standard Bank HQ",
    category: "Corporate",
    image: projectRetail,
    slug: "standard-bank",
    year: "2023",
    location: "Johannesburg",
    stats: { area: "3,200 sqm", offices: "45 units" },
  },
  {
    title: "SPUR",
    category: "Retail",
    image: projectSupermarket,
    slug: "spur",
    year: "2023",
    location: "Pretoria",
    stats: { area: "4,500 sqm", checkouts: "18 lanes" },
  },
];

export default function ProjectGrid() {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-background to-secondary/30">
      <div className="container-luxury">
        {/* Section Header */}
        <div className="relative mb-20 md:mb-24">
          <div className="absolute top-1/2 left-0 w-full h-px bg-border -translate-y-1/2" />
          <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-8 bg-background px-8 py-10 md:px-12 md:py-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="flex-1"
            >
              <div className="inline-flex items-center gap-4 mb-6">
                <div className="w-12 h-px bg-gold" />
                <span className="text-sm uppercase tracking-[0.3em] text-gold">
                  Portfolio
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-foreground leading-[0.95] tracking-tight">
                Featured
                <br />
                <span className="text-gold">Projects</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex flex-col items-start md:items-end gap-4"
            >
              <p className="text-lg text-muted-foreground font-sans leading-relaxed max-w-md text-left md:text-right">
                Discover our most recent work showcasing precision, elegance, and innovation.
              </p>
              <Link
                to="/projects"
                className="group flex items-center gap-3 text-sm uppercase tracking-wider text-foreground hover:text-gold transition-colors"
              >
                <span>View All Projects</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.slug}
              {...project}
              index={index}
              totalItems={projects.length}
            />
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 pt-16 border-t border-border/50"
        >
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-muted-foreground mb-8">
              Each project represents a unique collaboration focused on excellence 
              and attention to detail.
            </p>
            <Link
              to="/projects"
              className="inline-flex items-center gap-4 px-10 py-5 border border-gold text-gold hover:bg-gold hover:text-background transition-all duration-300 group"
            >
              <span className="text-sm uppercase tracking-wider">
                Explore Full Portfolio
              </span>
              <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform duration-300" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}