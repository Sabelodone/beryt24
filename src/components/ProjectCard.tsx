import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Plus, Eye } from "lucide-react";
import { useState } from "react";

interface ProjectCardProps {
  title: string;
  category: string;
  image: string;
  slug: string;
  index: number;
  totalItems: number;
  year: string;
  location: string;
  stats?: Record<string, string>;
}

export default function ProjectCard({ 
  title, 
  category, 
  image, 
  slug, 
  index, 
  totalItems,
  year,
  location,
  stats = {}
}: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Vertical Divider */}
      {index < totalItems - 1 && (
        <div className="hidden lg:block absolute top-0 right-0 w-px h-full bg-border group-hover:opacity-0 transition-opacity duration-300 z-10" />
      )}

      {/* Horizontal Divider */}
      {index < totalItems - 2 && (
        <div className="block md:hidden absolute bottom-0 left-0 w-full h-px bg-border group-hover:opacity-0 transition-opacity duration-300" />
      )}

      {/* Project Link */}
      <Link
        to={`/projects/${slug}`}
        className="block relative overflow-hidden bg-secondary hover:bg-secondary/90 transition-all duration-500 h-full"
      >
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden">
          <motion.div
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full h-full"
          >
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </motion.div>

          {/* Year Badge */}
          <div className="absolute top-6 left-6 px-3 py-1.5 bg-background/90 backdrop-blur-sm">
            <span className="text-xs uppercase tracking-wider text-gold">
              {year}
            </span>
          </div>

          {/* Quick Stats on Hover */}
          {Object.keys(stats).length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ 
                opacity: isHovered ? 1 : 0,
                y: isHovered ? 0 : 20
              }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-6 left-6 space-y-2"
            >
              {Object.entries(stats).map(([key, value]) => (
                <div key={key} className="flex items-center gap-2 text-white text-sm">
                  <span className="font-medium">{value}</span>
                  <div className="w-6 h-px bg-gold/50" />
                  <span className="text-xs uppercase tracking-wider opacity-75">
                    {key}
                  </span>
                </div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs uppercase tracking-[0.2em] text-gold">
              {category}
            </span>
            <div className="w-8 h-8 rounded-full border border-gold/30 flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:border-gold group-hover:bg-gold transition-all duration-500">
              <Plus className="w-4 h-4 text-background group-hover:text-background transition-colors" />
            </div>
          </div>

          <h3 className="text-xl font-serif text-foreground mb-3 leading-tight">
            {title}
          </h3>

          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-px bg-gold/30" />
            <span className="text-sm text-muted-foreground">
              {location}
            </span>
          </div>

          {/* CTA Button */}
          <div className="pt-6 border-t border-border/30">
            <div className="flex items-center gap-3 text-sm text-muted-foreground group-hover:text-gold transition-colors">
              <Eye className="w-4 h-4" />
              <span>Explore Project Details</span>
            </div>
          </div>
        </div>

        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,215,0,0.03)_1px,transparent_0)] bg-[length:20px_20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </Link>
    </motion.div>
  );
}