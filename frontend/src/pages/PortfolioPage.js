import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { Navigation, Footer, AnimatedSection, fadeInUp, staggerContainer } from "../App";
import SEO from "../components/SEO";

// ============================================
// PORTFOLIO DATA
// ============================================
const portfolioItems = [
  {
    id: 1,
    title: "Westchester ProSeptic",
    category: "Septic Services",
    description: "Professional septic services website for Westchester County NY. Features septic pumping, repair, installation, hydro jetting & sewage pump services with HomeAdvisor top ratings.",
    image: "https://customer-assets.emergentagent.com/job_premium-site-revamp/artifacts/gs9huqm3_Screenshot%202025-12-24%20at%2004.44.16.png",
    tags: ["Web Design", "SEO", "Local Business"],
    url: "https://westchesterproseptic.com"
  },
  {
    id: 2,
    title: "Corner Cottage Flowers",
    category: "Flowers & Plants",
    description: "NY & CT's premier flower and plant services for homes, offices, and events. Bespoke floral arrangements crafted with 20 years of expertise by florist Nan in Westchester County.",
    image: "https://customer-assets.emergentagent.com/job_premium-site-revamp/artifacts/1xs8q8qj_Screenshot%202025-12-24%20at%2004.44.39.png",
    tags: ["Web Design", "Services", "Branding"],
    url: "https://cornercottageflowers.com"
  },
  {
    id: 3,
    title: "Best Deals Punta Cana",
    category: "Real Estate",
    description: "A comprehensive real estate platform showcasing premium properties in Punta Cana with advanced search and filtering capabilities.",
    image: "https://thegoodlead.us/wp-content/uploads/2023/12/punta-cana-portfolio.jpg.webp",
    tags: ["Web Design", "Real Estate", "WordPress"],
    url: "https://bestdealspuntacana.com"
  },
  {
    id: 4,
    title: "Green Grass Real Estate NY",
    category: "Branding & Graphic Design",
    description: "Complete brand identity and visual design system for a growing real estate agency in New York.",
    image: "https://thegoodlead.us/wp-content/uploads/2023/12/ggre-portfolio.jpg.webp",
    tags: ["Branding", "Logo Design", "Marketing"],
    url: null
  },
  {
    id: 5,
    title: "Casa de Marcel Dominican Republic",
    category: "Excursions Booking System",
    description: "A custom booking platform for excursions and tours in the Dominican Republic with integrated payment processing.",
    image: "https://thegoodlead.us/wp-content/uploads/2023/12/casa-de-marce-lportfolio.jpg.webp",
    tags: ["Custom Software", "Booking System", "Tourism"],
    url: null
  },
  {
    id: 6,
    title: "Team Car Wash",
    category: "Bodywork & Washing",
    description: "Modern website for an automotive service center featuring service listings, booking, and customer reviews.",
    image: "https://thegoodlead.us/wp-content/uploads/2023/12/car-wash-portfolio.jpg.webp",
    tags: ["Web Design", "Local Business", "Services"],
    url: null
  }
];

const categories = [
  "All",
  "Septic Services",
  "Flowers & Plants",
  "Real Estate",
  "Branding & Graphic Design",
  "Excursions Booking System",
  "Bodywork & Washing"
];

// ============================================
// PORTFOLIO PAGE
// ============================================
const PortfolioPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredItem, setHoveredItem] = useState(null);

  const filteredItems = activeCategory === "All"
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <div className="bg-dark-500 min-h-screen">
      <SEO 
        title="Our Portfolio | The Good Lead Westchester County NY"
        description="View our portfolio of web design, branding & digital marketing projects. See how The Good Lead helps Westchester County businesses succeed online."
        url="/portfolio"
      />
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="container-premium relative z-10">
          <AnimatedSection className="text-center max-w-4xl mx-auto">
            <span className="inline-block px-4 py-2 bg-gold-500/10 text-gold-500 rounded-full text-sm font-medium mb-6">
              OUR PORTFOLIO
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Our Most-Recent Works
            </h1>
            <p className="text-xl text-white/60 leading-relaxed">
              Explore our collection of successful projects, each crafted with precision and creativity to deliver exceptional results for our clients.
            </p>
          </AnimatedSection>
        </div>
      </section>
      
      {/* Filter & Portfolio Grid */}
      <section className="pb-20">
        <div className="container-premium">
          {/* Category Filter */}
          <AnimatedSection className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-gold-500 text-dark-500'
                    : 'bg-dark-300 text-white/60 hover:text-white hover:bg-dark-50'
                }`}
              >
                {category}
              </button>
            ))}
          </AnimatedSection>
          
          {/* Portfolio Grid */}
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  onMouseEnter={() => setHoveredItem(item.id)}
                  onMouseLeave={() => setHoveredItem(null)}
                  className="group"
                >
                  <div className="premium-card rounded-2xl overflow-hidden h-full">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      
                      {/* Overlay */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: hoveredItem === item.id ? 1 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 bg-gradient-to-t from-dark-500 via-dark-500/80 to-transparent flex flex-col justify-end p-6"
                      >
                        <span className="text-gold-500 text-sm font-medium mb-2">
                          {item.category}
                        </span>
                        <h3 className="text-xl font-semibold text-white mb-2">
                          {item.title}
                        </h3>
                        <p className="text-white/70 text-sm line-clamp-2">
                          {item.description}
                        </p>
                      </motion.div>
                    </div>
                    
                    <div className="p-6">
                      <span className="text-gold-500 text-sm font-medium">
                        {item.category}
                      </span>
                      <h3 className="text-lg font-semibold text-white mt-1 group-hover:text-gold-500 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-white/50 text-sm mt-2 line-clamp-2">
                        {item.description}
                      </p>
                      
                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mt-4">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 bg-dark-100 rounded-full text-xs text-white/60"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      
                      {/* Visit Website Button */}
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-gold-500/10 border border-gold-500/30 rounded-lg text-gold-500 hover:bg-gold-500 hover:text-dark-500 transition-all text-sm font-medium"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Visit Website
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gold-500/10 via-dark-400 to-gold-500/10" />
        <div className="container-premium relative z-10">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Create Something Amazing?
            </h2>
            <p className="text-white/60 mb-8 text-lg">
              Let us bring your vision to life. Contact us today for a free consultation and custom proposal.
            </p>
            <Link to="/contact" className="btn-premium text-lg px-8 py-4 inline-flex items-center gap-3 group">
              Start Your Project
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default PortfolioPage;
