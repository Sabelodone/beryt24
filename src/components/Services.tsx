import { motion } from "framer-motion";
import { Building2, Paintbrush, Sofa, Sparkles, ArrowRight, ChevronRight } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Premium Shopfitting",
    description: "Complete retail and commercial fit-out solutions with meticulous attention to detail.",
    features: ["Custom retail displays", "Modular systems", "Lighting solutions"],
    gradient: "from-blue-50/50 to-indigo-50/30"
  },
  {
    icon: Paintbrush,
    title: "Bespoke Finishes",
    description: "Luxury wall treatments and architectural details that define sophisticated spaces.",
    features: ["Custom wall panels", "Metallic finishes", "Textured surfaces"],
    gradient: "from-amber-50/50 to-orange-50/30"
  },
  {
    icon: Sofa,
    title: "Custom Furniture",
    description: "Handcrafted furniture designed to complement your interior vision with precision.",
    features: ["Bespoke joinery", "Luxury upholstery", "Executive suites"],
    gradient: "from-emerald-50/50 to-teal-50/30"
  },
  {
    icon: Sparkles,
    title: "Full Transformation",
    description: "End-to-end interior transformations with white-glove service from concept to completion.",
    features: ["Project management", "Quality assurance", "Timely delivery"],
    gradient: "from-violet-50/50 to-purple-50/30"
  },
];

export default function Services() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-white via-gray-50/10 to-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-gradient-to-br from-gold/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-gradient-to-tl from-gold/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header - Minimalist */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          {/* Decorative Line with Icon */}
          <div className="flex items-center justify-center gap-6 mb-8">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-gray-300" />
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-gold to-gold-dark rounded-full flex items-center justify-center shadow-lg">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="absolute inset-0 bg-gold/30 blur-xl rounded-full -z-10" />
            </div>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-gray-300" />
          </div>
          
          {/* Minimal Title */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-gray-900 mb-6 tracking-tight">
            <span className="text-gold">Our</span> Services
          </h2>
        </motion.div>

        {/* Services Grid - Elegant */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.8, 
                delay: index * 0.1,
                ease: [0.22, 0.61, 0.36, 1]
              }}
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -6 }}
              className="group relative"
            >
              {/* Card Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
              
              {/* Service Card */}
              <div className="relative bg-white/95 backdrop-blur-sm p-8 h-full rounded-3xl border border-gray-200/50 shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden hover:border-gray-300/50">
                
                {/* Top Section */}
                <div className="flex items-start justify-between mb-8">
                  {/* Icon Container */}
                  <div className="relative">
                    <div className="w-14 h-14 bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-200 flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow duration-500">
                      <service.icon className="w-6 h-6 text-gray-700 group-hover:text-gold transition-colors duration-500" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-7 h-7 bg-gradient-to-br from-gold to-gold-dark rounded-full flex items-center justify-center shadow-md">
                      <span className="text-xs font-bold text-white">{index + 1}</span>
                    </div>
                  </div>

                  {/* Decorative Arrow */}
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gold transform -rotate-45 group-hover:rotate-0 transition-all duration-500 opacity-0 group-hover:opacity-100" />
                </div>

                {/* Content */}
                <div className="space-y-4">
                  {/* Title */}
                  <h3 className="text-xl font-serif text-gray-900 leading-tight">
                    {service.title}
                  </h3>

                  {/* Divider */}
                  <div className="w-8 h-0.5 bg-gradient-to-r from-gold to-transparent" />

                  {/* Description - Minimal */}
                  <p className="text-gray-600 text-sm leading-relaxed font-light">
                    {service.description}
                  </p>

                  {/* Features - Clean */}
                  <div className="pt-4">
                    <div className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-gray-500 group-hover:text-gray-700 transition-colors duration-300">
                          <div className="w-1 h-1 bg-gold rounded-full" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Hover Effects */}
                <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-gold/10 transition-all duration-500 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-transparent to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          {/* Stats - Clean */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto p-8 bg-gradient-to-b from-white to-gray-50/30 rounded-3xl border border-gray-200/50 backdrop-blur-sm">
            {[
              { value: "500+", label: "Projects" },
              { value: "98%", label: "Satisfaction" },
              { value: "15+", label: "Years" },
              { value: "24/7", label: "Support" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                viewport={{ once: true }}
                className="text-center relative"
              >
                {/* Connecting Line */}
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 right-0 w-px h-16 bg-gradient-to-b from-transparent via-gray-300/30 to-transparent -translate-y-1/2" />
                )}
                
                <div className="text-2xl md:text-3xl font-serif text-gray-900 mb-1 font-medium">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-500 uppercase tracking-wider font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA - Minimal */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group px-8 py-3.5 bg-gradient-to-r from-gray-900 to-gray-800 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 font-medium text-sm uppercase tracking-wider flex items-center gap-2 mx-auto"
            >
              <span>Begin Your Project</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}