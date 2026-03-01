import { useEffect, useRef, useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { 
  Menu, X, ArrowRight, Globe, Users, Search, Palette, 
  Mail, Code, ChevronDown
} from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Logo URL
const LOGO_URL = "https://customer-assets.emergentagent.com/job_85ef88a4-f3ec-4a1a-955a-38af7168e13f/artifacts/ebnrohxx_%20logo%20TGL%20blanc%20-2.png";

// ============================================
// ANIMATION VARIANTS
// ============================================
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
  }
};

// ============================================
// ANIMATED SECTION WRAPPER
// ============================================
const AnimatedSection = ({ children, className = "", delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: { 
          opacity: 1, 
          y: 0,
          transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// ============================================
// NAVIGATION
// ============================================
const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact-the-good-lead" },
  ];

  const industryLinks = [
    { label: "Contractors", href: "/websites-for-contractors-westchester-county-ny" },
    { label: "Restaurants", href: "/websites-for-restaurants-westchester-county-ny" },
    { label: "Medical Practices", href: "/websites-for-medical-practices-westchester-county-ny" },
    { label: "Law Firms", href: "/websites-for-lawyers-westchester-county-ny" },
    { label: "Local Businesses", href: "/websites-for-local-businesses-westchester-county-ny" },
    { label: "E-commerce", href: "/websites-for-ecommerce-westchester-county-ny" },
  ];

  const [isIndustriesOpen, setIsIndustriesOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-dark-500/90 backdrop-blur-xl border-b border-white/5' 
          : 'bg-transparent'
      }`}
    >
      <div className="container-premium">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <img 
              src={LOGO_URL} 
              alt="The Good Lead" 
              className="h-12 w-auto object-contain"
            />
          </Link>
          
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={`text-sm font-medium transition-colors duration-300 ${
                  location.pathname.startsWith(link.href)
                    ? 'text-gold-500'
                    : 'text-white/70 hover:text-gold-500'
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            {/* Industries Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setIsIndustriesOpen(true)}
              onMouseLeave={() => setIsIndustriesOpen(false)}
            >
              <button 
                className={`text-sm font-medium transition-colors duration-300 flex items-center gap-1 ${
                  location.pathname.includes('websites-for-')
                    ? 'text-gold-500'
                    : 'text-white/70 hover:text-gold-500'
                }`}
                data-testid="industries-dropdown-btn"
              >
                Industries
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isIndustriesOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {isIndustriesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-dark-400/95 backdrop-blur-xl rounded-xl border border-white/10 shadow-2xl overflow-hidden"
                    data-testid="industries-dropdown-menu"
                  >
                    {industryLinks.map((link) => (
                      <Link
                        key={link.label}
                        to={link.href}
                        className={`block px-4 py-3 text-sm transition-colors ${
                          location.pathname === link.href
                            ? 'text-gold-500 bg-gold-500/10'
                            : 'text-white/70 hover:text-gold-500 hover:bg-white/5'
                        }`}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
          
          <div className="hidden lg:block">
            <Link
              to="/contact"
              className="btn-premium inline-flex items-center gap-2 text-sm"
            >
              Get a Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-white"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>
      
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden mobile-menu border-t border-white/5"
          >
            <div className="container-premium py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-white/70 hover:text-gold-500 transition-colors py-2 text-lg"
                >
                  {link.label}
                </Link>
              ))}
              
              {/* Mobile Industries */}
              <div className="border-t border-white/10 pt-4">
                <p className="text-gold-500 font-medium text-sm mb-2">Industries</p>
                {industryLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-white/50 hover:text-gold-500 transition-colors py-1.5 text-base pl-2"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              
              <Link
                to="/contact-the-good-lead"
                onClick={() => setIsMobileMenuOpen(false)}
                className="btn-premium inline-flex items-center gap-2 mt-4"
              >
                Get a Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

// ============================================
// FOOTER
// ============================================
const Footer = () => {
  return (
    <footer className="py-16 bg-dark-400 border-t border-white/5">
      <div className="container-premium">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <img src={LOGO_URL} alt="The Good Lead - Digital Agency in Westchester County NY" className="h-10 w-auto" />
            </Link>
            <p className="text-white/50 text-sm leading-relaxed">
              We are a Westchester County, NY-based Web Design agency with a passion for creating beautiful and user-friendly websites that captivate audiences.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              <li><Link to="/website-in-westchester-county-ny" className="text-white/50 hover:text-gold-500 transition-colors text-sm">Web Design</Link></li>
              <li><Link to="/social-media-manager-in-westchester-county-ny" className="text-white/50 hover:text-gold-500 transition-colors text-sm">Social Media</Link></li>
              <li><Link to="/search-engine-optimization-seo-in-westchester-county-ny" className="text-white/50 hover:text-gold-500 transition-colors text-sm">SEO</Link></li>
              <li><Link to="/logo-design-and-branding-in-westchester-county-ny" className="text-white/50 hover:text-gold-500 transition-colors text-sm">Branding</Link></li>
              <li><Link to="/email-marketing-in-westchester-county-ny" className="text-white/50 hover:text-gold-500 transition-colors text-sm">Email Marketing</Link></li>
              <li><Link to="/custom-software-development-in-westchester-county-ny" className="text-white/50 hover:text-gold-500 transition-colors text-sm">Custom Software</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Industries</h4>
            <ul className="space-y-3">
              <li><Link to="/websites-for-contractors-westchester-county-ny" className="text-white/50 hover:text-gold-500 transition-colors text-sm">Contractors</Link></li>
              <li><Link to="/websites-for-restaurants-westchester-county-ny" className="text-white/50 hover:text-gold-500 transition-colors text-sm">Restaurants</Link></li>
              <li><Link to="/websites-for-medical-practices-westchester-county-ny" className="text-white/50 hover:text-gold-500 transition-colors text-sm">Medical Practices</Link></li>
              <li><Link to="/websites-for-lawyers-westchester-county-ny" className="text-white/50 hover:text-gold-500 transition-colors text-sm">Law Firms</Link></li>
              <li><Link to="/websites-for-local-businesses-westchester-county-ny" className="text-white/50 hover:text-gold-500 transition-colors text-sm">Local Businesses</Link></li>
              <li><Link to="/websites-for-ecommerce-westchester-county-ny" className="text-white/50 hover:text-gold-500 transition-colors text-sm">E-commerce</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/portfolio" className="text-white/50 hover:text-gold-500 transition-colors text-sm">Portfolio</Link></li>
              <li><Link to="/blog" className="text-white/50 hover:text-gold-500 transition-colors text-sm">Blog</Link></li>
              <li><Link to="/contact-the-good-lead" className="text-white/50 hover:text-gold-500 transition-colors text-sm">Contact</Link></li>
              <li><Link to="/terms" className="text-white/50 hover:text-gold-500 transition-colors text-sm">Terms & Conditions</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Get Started</h4>
            <p className="text-white/50 text-sm mb-4">
              Ready to elevate your digital presence?
            </p>
            <Link
              to="/contact-the-good-lead"
              className="btn-premium inline-flex items-center gap-2 text-sm"
            >
              Request a Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} The Good Lead. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/terms" className="text-white/40 hover:text-gold-500 text-sm transition-colors">Terms</Link>
            <span className="text-white/20">|</span>
            <p className="text-white/40 text-sm">Westchester County, NY</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

// ============================================
// HERO SECTION
// ============================================
const HeroSection = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const serviceTags = [
    { label: "Web Design", link: "/website-in-westchester-county-ny" },
    { label: "SEO", link: "/search-engine-optimization-seo-in-westchester-county-ny" },
    { label: "Social Media", link: "/social-media-manager-in-westchester-county-ny" },
    { label: "Custom Software", link: "/custom-software-development-in-westchester-county-ny" },
    { label: "Email Marketing", link: "/email-marketing-in-westchester-county-ny" },
    { label: "Branding", link: "/logo-design-and-branding-in-westchester-county-ny" }
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/hero-bg.jpg" 
          alt="" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-dark-500/85" />
      </div>
      {/* Background Effects */}
      <div className="absolute inset-0 hero-gradient" />
      <motion.div 
        className="absolute top-1/4 right-1/4 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl"
        style={{ y }}
      />
      
      <div className="container-premium relative z-10">
        <motion.div 
          className="max-w-5xl mx-auto text-center"
          style={{ opacity }}
        >
          {/* Logo */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="mb-8"
          >
            <img 
              src={LOGO_URL} 
              alt="The Good Lead - Digital Agency in Westchester County NY" 
              className="h-24 md:h-32 mx-auto object-contain"
            />
          </motion.div>
          
          {/* Expertise Tags */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.1 }}
            className="mb-8"
          >
            <h3 className="text-sm md:text-base text-white/60 uppercase tracking-widest mb-4">
              Expertise at your fingertips :
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {serviceTags.map((tag, index) => (
                <motion.div
                  key={tag.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * index, duration: 0.4 }}
                >
                  <Link
                    to={tag.link}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-white/80 hover:border-gold-500/50 hover:text-gold-500 hover:bg-gold-500/5 transition-all duration-300 inline-block"
                  >
                    {tag.label}
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Main Headline */}
          <motion.h1
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
          >
            <span className="text-white">Digital Agency in </span>
            <span className="text-gradient">Westchester County NY</span>
          </motion.h1>
          
          {/* Subheadline */}
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3 }}
            className="text-lg md:text-xl text-white/60 max-w-3xl mx-auto mb-8 leading-relaxed"
          >
            Unlock your business potential with our tailored solutions, and experience growth fueled by our innovative strategies.
          </motion.p>
          
          {/* CTA */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/contact"
              className="btn-premium text-lg px-8 py-4 inline-flex items-center gap-3 group"
            >
              Start Your Journey - Get a Quote!
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
          
          {/* Location Badge */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.5 }}
            className="mt-12"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-dark-300 border border-white/10 rounded-full text-sm text-white/60">
              <span className="w-2 h-2 bg-gold-500 rounded-full animate-pulse" />
              Westchester County's Web Agency
            </span>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-3 bg-gold-500 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

// ============================================
// SERVICES DATA
// ============================================
const servicesData = [
  {
    icon: <Globe className="w-8 h-8" />,
    title: "Web Design",
    description: "We create stunning websites that engage your audience and drive conversions",
    link: "/website-in-westchester-county-ny"
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Social Media",
    description: "Our social media marketing service helps you reach your target audience and drive engagement.",
    link: "/social-media-manager-in-westchester-county-ny"
  },
  {
    icon: <Search className="w-8 h-8" />,
    title: "SEO",
    description: "Our SEO service drives traffic to your website and improves your online presence.",
    link: "/search-engine-optimization-seo-in-westchester-county-ny"
  },
  {
    icon: <Palette className="w-8 h-8" />,
    title: "Branding",
    description: "Our branding service creates a unique identity that resonates with your target audience.",
    link: "/logo-design-and-branding-in-westchester-county-ny"
  },
  {
    icon: <Mail className="w-8 h-8" />,
    title: "Email Marketing",
    description: "Strategic email campaigns that nurture leads, engage customers, and drive conversions.",
    link: "/email-marketing-in-westchester-county-ny"
  },
  {
    icon: <Code className="w-8 h-8" />,
    title: "Custom Software",
    description: "Tailored software solutions built to streamline your operations and scale your business.",
    link: "/custom-software-development-in-westchester-county-ny"
  }
];

// ============================================
// SERVICES SECTION (Homepage)
// ============================================
const ServicesSection = () => {
  return (
    <section id="services" className="py-24 md:py-32 relative">
      <div className="container-premium">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Cutting-Edge Digital Offerings in NY
          </h2>
          <p className="text-white/60 max-w-3xl mx-auto text-lg leading-relaxed">
            Empower your business with our state-of-the-art digital solutions, expertly designed to drive results and elevate your online presence. Harness the power of innovation and experience seamless growth through our diverse service offerings. Your journey to success starts here.
          </p>
        </AnimatedSection>
        
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {servicesData.map((service) => (
            <motion.div
              key={service.title}
              variants={fadeInUp}
            >
              <Link
                to={service.link}
                className="premium-card p-8 rounded-2xl group cursor-pointer block h-full"
              >
                <div className="w-16 h-16 bg-gold-500/10 rounded-xl flex items-center justify-center mb-6 text-gold-500 group-hover:bg-gold-500 group-hover:text-dark-500 transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-gold-500 transition-colors">
                  {service.title}
                </h3>
                <p className="text-white/50 leading-relaxed text-sm">
                  {service.description}
                </p>
                <div className="mt-6 flex items-center gap-2 text-gold-500 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-sm font-medium">Learn more</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Export components
export { Navigation, Footer, HeroSection, ServicesSection, AnimatedSection, fadeInUp, staggerContainer, scaleIn, LOGO_URL, API, servicesData };

// ============================================
// IMPORT PAGES
// ============================================
import { HelmetProvider } from 'react-helmet-async';
import HomePage from "./pages/HomePage";
import { ServicePage, ServicesListPage } from "./pages/ServicePages";
import { BlogListPage, BlogPostPage } from "./pages/BlogPages";
import PortfolioPage from "./pages/PortfolioPage";
import ContactPage from "./pages/ContactPage";
import BlogAdminPage from "./pages/BlogAdminPage";
import TermsPage from "./pages/TermsPage";
import { 
  ContractorsLandingPage, 
  RestaurantsLandingPage, 
  MedicalLandingPage, 
  LawyersLandingPage, 
  LocalBusinessesLandingPage, 
  EcommerceLandingPage 
} from "./pages/NicheLandingPages";

// ============================================
// APP
// ============================================
function App() {
  return (
    <HelmetProvider>
      <div className="App">
        <BrowserRouter>
          <Routes>
            {/* Homepage */}
            <Route path="/" element={<HomePage />} />
            
            {/* Services - Old URL structure for SEO */}
            <Route path="/services" element={<ServicesListPage />} />
            <Route path="/website-in-westchester-county-ny" element={<ServicePage serviceSlug="web-design" />} />
            <Route path="/search-engine-optimization-seo-in-westchester-county-ny" element={<ServicePage serviceSlug="seo" />} />
            <Route path="/social-media-manager-in-westchester-county-ny" element={<ServicePage serviceSlug="social-media" />} />
            <Route path="/logo-design-and-branding-in-westchester-county-ny" element={<ServicePage serviceSlug="branding" />} />
            <Route path="/email-marketing-in-westchester-county-ny" element={<ServicePage serviceSlug="email-marketing" />} />
            <Route path="/custom-software-development-in-westchester-county-ny" element={<ServicePage serviceSlug="custom-software" />} />
            
            {/* New URL structure (also supported) */}
            <Route path="/services/:serviceSlug" element={<ServicePage />} />
            
            {/* Other pages */}
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/blog" element={<BlogListPage />} />
            <Route path="/blog/:slug" element={<BlogPostPage />} />
            <Route path="/contact-the-good-lead" element={<ContactPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/admin/blog" element={<BlogAdminPage />} />
            
            {/* Legal */}
            <Route path="/terms" element={<TermsPage />} />
            
            {/* Niche Landing Pages */}
            <Route path="/websites-for-contractors-westchester-county-ny" element={<ContractorsLandingPage />} />
            <Route path="/websites-for-restaurants-westchester-county-ny" element={<RestaurantsLandingPage />} />
            <Route path="/websites-for-medical-practices-westchester-county-ny" element={<MedicalLandingPage />} />
            <Route path="/websites-for-lawyers-westchester-county-ny" element={<LawyersLandingPage />} />
            <Route path="/websites-for-local-businesses-westchester-county-ny" element={<LocalBusinessesLandingPage />} />
            <Route path="/websites-for-ecommerce-westchester-county-ny" element={<EcommerceLandingPage />} />
            
            {/* Fallback */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </BrowserRouter>
      </div>
    </HelmetProvider>
  );
}

export default App;
