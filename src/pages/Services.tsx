import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ServicesComponent from "../components/Services";
import CTA from "../components/CTA";
import { 
  Building2, 
  Paintbrush, 
  Sofa, 
  Sparkles, 
  Shield,
  Clock,
  Users,
  CheckCircle
} from "lucide-react";

// Import your images
import projectBank from "../assets/project-bank.jpg";
import projectRestaurant from "../assets/project-restaurant.jpg";
import projectRetail from "../assets/project-retail.jpg";
import projectSupermarket from "../assets/project-supermarket.jpg";

const detailedServices = [
  {
    icon: Building2,
    title: "Premium Shopfitting",
    description: "Complete retail and commercial fit-out solutions with meticulous attention to detail. We specialize in creating bespoke retail environments that enhance customer experience and maximize brand presence.",
    features: [
      "Custom retail displays & fixtures",
      "Modular shopfitting systems",
      "Specialized lighting solutions",
      "Cash wrap & point-of-sale areas",
      "Window displays & visual merchandising"
    ],
    gradient: "from-blue-500/10 to-indigo-500/5",
    image: projectRetail
  },
  {
    icon: Paintbrush,
    title: "Bespoke Finishes",
    description: "Luxury wall treatments and architectural details that define sophisticated spaces. Our craftsmen deliver impeccable finishes using premium materials and advanced techniques.",
    features: [
      "Custom wall panels & cladding",
      "Metallic & specialty finishes",
      "Textured surfaces & feature walls",
      "Acoustic treatments",
      "Custom cornices & moldings"
    ],
    gradient: "from-amber-500/10 to-orange-500/5",
    image: projectRestaurant
  },
  {
    icon: Sofa,
    title: "Custom Furniture",
    description: "Handcrafted furniture designed to complement your interior vision with precision. From boardrooms to reception areas, we create pieces that combine form and function.",
    features: [
      "Bespoke joinery & cabinetry",
      "Luxury upholstery & seating",
      "Executive office suites",
      "Reception & waiting areas",
      "Custom storage solutions"
    ],
    gradient: "from-emerald-500/10 to-teal-500/5",
    image: projectBank
  },
  {
    icon: Sparkles,
    title: "Full Fit-Out Solutions",
    description: "End-to-end interior transformations with white-glove service from concept to completion. We manage every aspect of your project with precision and care.",
    features: [
      "Complete project management",
      "Quality assurance protocols",
      "Timely delivery guarantees",
      "Post-installation support",
      "Maintenance programs"
    ],
    gradient: "from-violet-500/10 to-purple-500/5",
    image: projectSupermarket
  },
];

const advantages = [
  {
    icon: Shield,
    title: "Guaranteed Quality",
    description: "All our work comes with a comprehensive quality guarantee and warranty."
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
    description: "We pride ourselves on meeting project deadlines without compromising quality."
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Our skilled craftsmen bring decades of experience to every project."
  },
  {
    icon: CheckCircle,
    title: "Full Compliance",
    description: "All work meets and exceeds South African building regulations and standards."
  }
];

const ServicesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-24 overflow-hidden">
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-secondary via-background to-background" />
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl" />
          
          <div className="container-luxury relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl text-center mx-auto"
            >
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="inline-flex items-center gap-3 text-uppercase-spaced text-gold mb-6 px-6 py-2 bg-gold/10 rounded-full"
              >
                <Sparkles className="w-4 h-4" />
                Our Expertise
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-5xl md:text-6xl lg:text-7xl font-serif text-foreground leading-tight mb-6"
              >
                Premium
                <br />
                <span className="text-gold">Services</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl text-muted-foreground font-sans leading-relaxed max-w-2xl mx-auto"
              >
                Transforming spaces with precision craftsmanship and innovative solutions for retail, corporate, and hospitality environments.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* Services Overview */}
        <section className="section-padding bg-background">
          <div className="container-luxury">
            <ServicesComponent />
          </div>
        </section>

        {/* Detailed Services Section */}
        <section className="py-20 md:py-32 bg-gradient-to-b from-background to-secondary/30">
          <div className="container-luxury">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-serif text-foreground">
                Comprehensive
                <br />
                <span className="text-gold">Solutions</span>
              </h2>
              <p className="text-lg text-muted-foreground mt-6">
                From initial concept to final installation, we deliver excellence at every stage of your project.
              </p>
            </motion.div>

            <div className="space-y-16">
              {detailedServices.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
                >
                  <div className={`relative p-10 rounded-3xl ${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} rounded-3xl`} />
                    <div className="relative z-10">
                      <div className="flex items-center gap-6 mb-8">
                        <div className="w-16 h-16 flex items-center justify-center bg-white/90 rounded-2xl">
                          <service.icon className="w-8 h-8 text-gold" />
                        </div>
                        <h3 className="text-3xl font-serif text-foreground">
                          {service.title}
                        </h3>
                      </div>
                      
                      <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                        {service.description}
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {service.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-3">
                            <div className="w-2 h-2 bg-gold rounded-full" />
                            <span className="text-foreground font-medium">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className={`${index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}`}>
                    <div className="aspect-square overflow-hidden rounded-3xl">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="section-padding bg-background">
          <div className="container-luxury">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-serif text-foreground">
                Why Choose
                <br />
                <span className="text-gold">BERYT24</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {advantages.map((advantage, index) => (
                <motion.div
                  key={advantage.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-8 bg-secondary/30 rounded-2xl border border-border/50 hover:border-gold/30 transition-all duration-300 hover:-translate-y-2"
                >
                  <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center bg-gold/10 rounded-2xl">
                    <advantage.icon className="w-8 h-8 text-gold" />
                  </div>
                  <h3 className="text-xl font-serif text-foreground mb-4">
                    {advantage.title}
                  </h3>
                  <p className="text-muted-foreground font-sans leading-relaxed">
                    {advantage.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Process Section */}
        <section className="py-20 md:py-32 bg-gradient-to-b from-background to-secondary/30">
          <div className="container-luxury">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center max-w-3xl mx-auto mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-serif text-foreground">
                Our Process
              </h2>
              <p className="text-lg text-muted-foreground mt-6">
                A systematic approach to ensure your project's success from start to finish.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { number: "01", title: "Consultation", description: "Understanding your vision and requirements" },
                { number: "02", title: "Design", description: "Creating detailed plans and 3D visualizations" },
                { number: "03", title: "Execution", description: "Precise implementation with quality materials" },
                { number: "04", title: "Handover", description: "Final inspection and project completion" },
              ].map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative p-8 bg-background rounded-2xl border border-border/50"
                >
                  <div className="text-4xl font-serif text-gold mb-4">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-serif text-foreground mb-4">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {step.description}
                  </p>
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

export default ServicesPage;