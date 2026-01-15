import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CTA from "../components/CTA";
import {
  ArrowLeft,
  ArrowRight,
  MapPin,
  Calendar,
  Building,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2
} from "lucide-react";

import projectRetail from "@/assets/project-retail.jpg";
import projectRestaurant from "@/assets/project-restaurant.jpg";
import projectBank from "@/assets/project-bank.jpg";
import projectSupermarket from "@/assets/project-supermarket.jpg";

// Placeholder image for additional project photos
const PLACEHOLDER_IMAGE = "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800";

// Create array of placeholder images for each project
const generateProjectImages = (mainImage: string, count: number = 6) => {
  const images = [mainImage];
  for (let i = 1; i < count; i++) {
    images.push(`${PLACEHOLDER_IMAGE}&q=${i}`);
  }
  return images;
};

const projectsData: Record<
  string,
  {
    title: string;
    category: string;
    location: string;
    year: string;
    client: string;
    image: string;
    images: string[]; // Array of all project images
    description: string;
    scope: string[];
    materials: string[];
    stats?: { label: string; value: string }[]; // Additional stats
  }
> = {
  "absa-flagship": {
    title: "ABSA Flagship Branch",
    category: "Banking",
    location: "Johannesburg, South Africa",
    year: "2024",
    client: "ABSA Group",
    image: projectBank,
    images: generateProjectImages(projectBank, 8),
    description:
      "A complete transformation of ABSA's flagship branch in the heart of Johannesburg. This project showcases the perfect blend of modern banking functionality with premium design aesthetics. Every element was carefully considered to create an environment that reflects ABSA's commitment to excellence and innovation.",
    scope: [
      "Full interior fit-out",
      "Custom teller counters",
      "Executive offices",
      "Customer waiting areas",
      "Lighting design",
      "Signage and wayfinding",
      "Security integration",
      "Digital banking zones",
    ],
    materials: [
      "Italian marble flooring",
      "Warm oak paneling",
      "Brushed brass fixtures",
      "Acoustic ceiling panels",
      "Premium upholstery",
      "Smart glass partitions",
      "LED lighting systems",
    ],
    stats: [
      { label: "Area", value: "2,500 sqm" },
      { label: "Duration", value: "8 months" },
      { label: "Capacity", value: "150+ people" },
    ],
  },
  "dopio-zero": {
    title: "Dopio Zero Restaurant",
    category: "Hospitality",
    location: "Cape Town, South Africa",
    year: "2024",
    client: "Dopio Zero Group",
    image: projectRestaurant,
    images: generateProjectImages(projectRestaurant, 7),
    description:
      "An intimate dining experience crafted with warm woods, brass accents, and sophisticated lighting. The design creates a seamless flow between the bar, dining area, and private spaces, while maintaining a distinct character in each zone.",
    scope: [
      "Restaurant interior",
      "Custom bar counter",
      "Booth seating",
      "Kitchen fit-out",
      "Ambient lighting",
      "Outdoor terrace",
      "Wine cellar",
    ],
    materials: [
      "Reclaimed oak timber",
      "Polished brass",
      "Leather upholstery",
      "Terrazzo flooring",
      "Custom tiles",
      "Hand-blown glass",
      "Natural stone",
    ],
    stats: [
      { label: "Seating Capacity", value: "85 guests" },
      { label: "Kitchen Size", value: "120 sqm" },
      { label: "Terrace", value: "Private outdoor" },
    ],
  },
  "standard-bank": {
    title: "Standard Bank HQ",
    category: "Corporate",
    location: "Johannesburg, South Africa",
    year: "2023",
    client: "Standard Bank Group",
    image: projectRetail,
    images: generateProjectImages(projectRetail, 9),
    description:
      "Executive floor fit-out combining modern functionality with timeless elegance. The space was designed to facilitate collaboration while providing private areas for focused work and confidential meetings.",
    scope: [
      "Executive floor renovation",
      "Boardroom suite",
      "Private offices",
      "Collaboration spaces",
      "Reception area",
      "Wellness rooms",
      "Parenting room",
      "IT infrastructure",
    ],
    materials: [
      "Premium wood veneers",
      "Natural stone",
      "Glass partitions",
      "Acoustic fabrics",
      "Integrated technology",
      "Sustainable bamboo",
      "Magnetic glass walls",
    ],
    stats: [
      { label: "Floor Area", value: "3,200 sqm" },
      { label: "Offices", value: "45 units" },
      { label: "Meeting Rooms", value: "12 rooms" },
    ],
  },
  "spar-premium": {
    title: "SPUR",
    category: "Retail",
    location: "Pretoria, South Africa",
    year: "2023",
    client: "SPAR Group",
    image: projectSupermarket,
    images: generateProjectImages(projectSupermarket, 6),
    description:
      "A fresh approach to grocery retail with innovative display solutions and customer-centric design. The store layout optimizes customer flow while highlighting premium products and fresh produce sections.",
    scope: [
      "Complete store fit-out",
      "Display fixtures",
      "Checkout counters",
      "Fresh produce section",
      "Bakery installation",
      "Wine & deli section",
      "Customer lounge",
    ],
    materials: [
      "Durable laminates",
      "Stainless steel",
      "LED lighting systems",
      "Anti-slip flooring",
      "Refrigeration units",
      "Custom joinery",
      "Digital signage",
    ],
    stats: [
      { label: "Store Size", value: "4,500 sqm" },
      { label: "Checkouts", value: "18 lanes" },
      { label: "Parking", value: "300 bays" },
    ],
  },
  "fnb-innovation": {
    title: "FNB Innovation Hub",
    category: "Banking",
    location: "Durban, South Africa",
    year: "2023",
    client: "First National Bank",
    image: projectBank,
    images: generateProjectImages(projectBank, 8),
    description:
      "A modern banking space designed to foster innovation and enhance customer engagement. The hub combines traditional banking services with digital interaction zones and collaborative spaces.",
    scope: [
      "Innovation hub design",
      "Digital kiosks",
      "Consultation pods",
      "Staff workstations",
      "Training facility",
      "VR demonstration area",
      "Co-working spaces",
    ],
    materials: [
      "Sustainable timber",
      "Recycled materials",
      "Smart glass",
      "Acoustic panels",
      "Energy-efficient lighting",
      "Interactive screens",
      "Modular furniture",
    ],
    stats: [
      { label: "Innovation Zones", value: "6 areas" },
      { label: "Digital Kiosks", value: "15 units" },
      { label: "Capacity", value: "200 people" },
    ],
  },
  "pick-n-pay": {
    title: "Pick n Pay Flagship",
    category: "Retail",
    location: "Cape Town, South Africa",
    year: "2022",
    client: "Pick n Pay Holdings",
    image: projectSupermarket,
    images: generateProjectImages(projectSupermarket, 7),
    description:
      "Complete store renovation with focus on premium product presentation and customer flow. The design emphasizes fresh departments and creates distinct shopping zones for an elevated retail experience.",
    scope: [
      "Store renovation",
      "Premium displays",
      "Deli and bakery sections",
      "Wine section",
      "Customer service area",
      "Kids play zone",
      "Coffee bar",
    ],
    materials: [
      "Custom joinery",
      "Ceramic tiles",
      "Metal fixtures",
      "Refrigeration systems",
      "Branded elements",
      "Natural wood",
      "Glass displays",
    ],
    stats: [
      { label: "Renovation Area", value: "5,000 sqm" },
      { label: "Product Lines", value: "25,000+" },
      { label: "Staff", value: "150 employees" },
    ],
  },
};

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? projectsData[slug] : null;
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!project) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="pt-40 pb-20 text-center">
          <h1 className="text-4xl font-serif text-foreground mb-4">Project Not Found</h1>
          <Link to="/projects" className="btn-luxury-outline text-xs">
            Back to Projects
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const projectSlugs = Object.keys(projectsData);
  const currentIndex = projectSlugs.indexOf(slug || "");
  const prevProject = currentIndex > 0 ? projectSlugs[currentIndex - 1] : null;
  const nextProject = currentIndex < projectSlugs.length - 1 ? projectSlugs[currentIndex + 1] : null;

  const handleImageClick = (index: number) => {
    setSelectedImageIndex(index);
  };

  const handleNextImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % project.images.length);
    }
  };

  const handlePrevImage = () => {
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex - 1 + project.images.length) % project.images.length);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero Image with Navigation */}
        <section className="pt-20 md:pt-24 relative">
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="w-full h-[60vh] md:h-[80vh] relative"
          >
            <img
              src={project.images[activeImageIndex]}
              alt={project.title}
              className="w-full h-full object-cover cursor-pointer"
              onClick={() => handleImageClick(activeImageIndex)}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
            
            {/* Image Navigation Dots */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              {project.images.slice(0, 6).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImageIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    activeImageIndex === index ? "bg-gold w-8" : "bg-white/50 hover:bg-white/80"
                  }`}
                />
              ))}
            </div>

            {/* Zoom Indicator */}
            <button
              onClick={() => handleImageClick(activeImageIndex)}
              className="absolute top-6 right-6 bg-black/50 hover:bg-black/70 p-3 rounded-full transition-colors z-10 group"
            >
              <Maximize2 className="w-5 h-5 text-white group-hover:scale-110 transition-transform" />
            </button>
          </motion.div>

          {/* Quick Stats Bar */}
          <div className="container-luxury -mt-12 relative z-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-secondary p-6 md:p-8 shadow-lg grid grid-cols-2 md:grid-cols-4 gap-6"
            >
              <div>
                <span className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">Category</span>
                <span className="text-foreground font-sans font-medium">{project.category}</span>
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">Location</span>
                <span className="text-foreground font-sans font-medium">{project.location}</span>
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">Year</span>
                <span className="text-foreground font-sans font-medium">{project.year}</span>
              </div>
              <div>
                <span className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">Client</span>
                <span className="text-foreground font-sans font-medium">{project.client}</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Project Info */}
        <section className="section-padding bg-background">
          <div className="container-luxury">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
              {/* Main Content */}
              <div className="lg:col-span-2">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-foreground mb-6">
                    {project.title}
                  </h1>
                  <p className="text-lg text-muted-foreground font-sans leading-relaxed mb-12">
                    {project.description}
                  </p>

                  {/* Project Gallery */}
                  <div className="mb-16">
                    <h3 className="text-xl font-serif text-foreground mb-8 flex items-center justify-between">
                      <span>Project Gallery</span>
                      <span className="text-sm text-muted-foreground font-sans font-normal">
                        {project.images.length} images
                      </span>
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {project.images.map((img, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.4, delay: index * 0.1 }}
                          className="aspect-square relative overflow-hidden group cursor-pointer"
                          onClick={() => handleImageClick(index)}
                        >
                          <img
                            src={img}
                            alt={`${project.title} - View ${index + 1}`}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <Maximize2 className="w-8 h-8 text-white bg-black/50 p-2 rounded-full" />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Scope & Materials */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                      <h3 className="text-xl font-serif text-foreground mb-6 flex items-center gap-3">
                        <div className="w-12 h-px bg-gold" />
                        Scope of Work
                      </h3>
                      <ul className="space-y-4">
                        {project.scope.map((item) => (
                          <motion.li
                            key={item}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4 }}
                            className="flex items-start gap-3 text-muted-foreground font-sans group"
                          >
                            <span className="w-2 h-2 bg-gold rounded-full mt-2 flex-shrink-0" />
                            <span className="group-hover:text-foreground transition-colors">{item}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-xl font-serif text-foreground mb-6 flex items-center gap-3">
                        <div className="w-12 h-px bg-gold" />
                        Materials & Finishes
                      </h3>
                      <ul className="space-y-4">
                        {project.materials.map((item) => (
                          <motion.li
                            key={item}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.1 }}
                            className="flex items-start gap-3 text-muted-foreground font-sans group"
                          >
                            <span className="w-2 h-2 bg-gold rounded-full mt-2 flex-shrink-0" />
                            <span className="group-hover:text-foreground transition-colors">{item}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Sidebar */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="lg:col-span-1"
              >
                <div className="sticky top-32 space-y-8">
                  {/* Project Details Card */}
                  <div className="bg-secondary p-8 border-l-4 border-gold">
                    <h4 className="text-uppercase-spaced text-foreground mb-8">Project Details</h4>
                    <div className="space-y-8">
                      <div className="flex items-start gap-4">
                        <Building className="w-5 h-5 text-gold mt-1 flex-shrink-0" />
                        <div>
                          <span className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">
                            Client
                          </span>
                          <span className="text-foreground font-sans">{project.client}</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <MapPin className="w-5 h-5 text-gold mt-1 flex-shrink-0" />
                        <div>
                          <span className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">
                            Location
                          </span>
                          <span className="text-foreground font-sans">{project.location}</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <Calendar className="w-5 h-5 text-gold mt-1 flex-shrink-0" />
                        <div>
                          <span className="text-xs uppercase tracking-wider text-muted-foreground block mb-1">
                            Completed
                          </span>
                          <span className="text-foreground font-sans">{project.year}</span>
                        </div>
                      </div>
                    </div>

                    {/* Additional Stats */}
                    {project.stats && (
                      <div className="mt-10 pt-8 border-t border-border">
                        <h5 className="text-sm uppercase tracking-wider text-muted-foreground mb-4">Key Statistics</h5>
                        <div className="space-y-4">
                          {project.stats.map((stat, index) => (
                            <div key={index} className="flex justify-between items-center">
                              <span className="text-sm text-muted-foreground">{stat.label}</span>
                              <span className="font-medium text-foreground">{stat.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="mt-10 pt-8 border-t border-border">
                      <Link
                        to="/contact"
                        className="btn-luxury-primary w-full justify-center text-xs group hover:scale-[1.02] transition-transform"
                      >
                        Start Your Project
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </div>

                  {/* Share Section */}
                  <div className="bg-secondary p-8">
                    <h4 className="text-uppercase-spaced text-foreground mb-6">Share This Project</h4>
                    <div className="flex gap-4">
                      {["Facebook", "LinkedIn", "Twitter", "Email"].map((platform) => (
                        <button
                          key={platform}
                          className="flex-1 py-3 text-xs uppercase tracking-wider border border-border hover:border-gold hover:text-gold transition-colors"
                        >
                          {platform}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Project Navigation */}
            <div className="mt-20 pt-12 border-t border-border">
              <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                {prevProject && (
                  <Link
                    to={`/projects/${prevProject}`}
                    className="group flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors w-full md:w-auto"
                  >
                    <div className="w-12 h-12 border border-border flex items-center justify-center group-hover:border-gold transition-colors">
                      <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
                    </div>
                    <div className="text-left">
                      <span className="text-xs uppercase tracking-wider block mb-1">Previous</span>
                      <span className="font-medium">{projectsData[prevProject].title}</span>
                    </div>
                  </Link>
                )}

                <Link
                  to="/projects"
                  className="text-sm uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
                >
                  View All Projects
                </Link>

                {nextProject && (
                  <Link
                    to={`/projects/${nextProject}`}
                    className="group flex items-center gap-4 text-muted-foreground hover:text-foreground transition-colors w-full md:w-auto justify-end"
                  >
                    <div className="text-right">
                      <span className="text-xs uppercase tracking-wider block mb-1">Next</span>
                      <span className="font-medium">{projectsData[nextProject].title}</span>
                    </div>
                    <div className="w-12 h-12 border border-border flex items-center justify-center group-hover:border-gold transition-colors">
                      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>

        <CTA />
      </main>
      <Footer />

      {/* Lightbox Modal */}
      {selectedImageIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImageIndex(null)}
        >
          <button
            className="absolute top-6 right-6 text-white hover:text-gold transition-colors z-10"
            onClick={() => setSelectedImageIndex(null)}
          >
            <X className="w-8 h-8" />
          </button>

          <button
            className="absolute left-6 top-1/2 -translate-y-1/2 text-white hover:text-gold transition-colors z-10"
            onClick={(e) => {
              e.stopPropagation();
              handlePrevImage();
            }}
          >
            <ChevronLeft className="w-12 h-12" />
          </button>

          <button
            className="absolute right-6 top-1/2 -translate-y-1/2 text-white hover:text-gold transition-colors z-10"
            onClick={(e) => {
              e.stopPropagation();
              handleNextImage();
            }}
          >
            <ChevronRight className="w-12 h-12" />
          </button>

          <motion.img
            key={selectedImageIndex}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            src={project.images[selectedImageIndex]}
            alt={`${project.title} - Full view`}
            className="max-w-full max-h-[90vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-sm">
            Image {selectedImageIndex + 1} of {project.images.length}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ProjectDetail;