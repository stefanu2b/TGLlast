import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, ChevronDown, Sparkles, Target, Zap,
  Calendar
} from "lucide-react";
import { 
  Navigation, Footer, HeroSection, ServicesSection, AnimatedSection, 
  fadeInUp, staggerContainer, scaleIn
} from "../App";
import SEO from "../components/SEO";

// ============================================
// ABOUT SECTION
// ============================================
const AboutSection = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-dark-300 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold-500/5 to-transparent" />
      
      <div className="container-premium relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <span className="inline-block px-4 py-2 bg-gold-500/10 text-gold-500 rounded-full text-sm font-medium mb-6">
              About Us
            </span>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
              We love innovating and pushing boundaries every day.
            </h2>
            
            <h3 className="text-2xl md:text-3xl font-semibold text-gold-500 mb-6">
              Web Design in Westchester County
            </h3>
            
            <div className="space-y-6 text-white/60 leading-relaxed">
              <p>
                We are a Westchester County, NY-based Web Design agency with a passion for creating beautiful and user-friendly websites that captivate audiences. Our team of expert designers and developers use the latest technology and design trends to create websites that deliver exceptional user experiences.
              </p>
              <p>
                From responsive design to e-commerce websites, we provide comprehensive Web Design services that help businesses establish a strong online presence. You have unique needs, which is why we offer custom Web Design solutions tailored to your specific requirements. Let us help!
              </p>
            </div>
            
            <Link
              to="/contact"
              className="btn-premium inline-flex items-center gap-2 mt-8"
            >
              Get a Custom Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
          
          <AnimatedSection delay={0.2}>
            <div className="space-y-6">
              <motion.div variants={scaleIn} className="premium-card p-8 rounded-2xl">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gold-500/10 rounded-xl flex items-center justify-center text-gold-500 flex-shrink-0">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-3">Our Vision</h3>
                    <p className="text-white/50 leading-relaxed">
                      We strive to revolutionize the industry with forward-thinking solutions that exceed our clients' expectations.
                    </p>
                  </div>
                </div>
              </motion.div>
              
              <motion.div variants={scaleIn} className="premium-card p-8 rounded-2xl">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gold-500/10 rounded-xl flex items-center justify-center text-gold-500 flex-shrink-0">
                    <Target className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-3">Our Mission</h3>
                    <p className="text-white/50 leading-relaxed">
                      We are committed to providing exceptional service and value to help our clients achieve their goals.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

// ============================================
// TECH PARTNERS SECTION
// ============================================
const TechPartnersSection = () => {
  const partners = [
    { name: "OpenAI", logo: "https://static.prod-images.emergentagent.com/jobs/eba901bf-3a01-4322-bbc2-b83b5f6b2a06/images/d653ae6538336178013a55bd8288987ad941b056ab6811d0409f7055c2825fbd.png" },
    { name: "Meta", logo: "https://static.prod-images.emergentagent.com/jobs/eba901bf-3a01-4322-bbc2-b83b5f6b2a06/images/7ab52b28d0cc09c882d550da2bf2b2acf778896f555f2503ae673652a8c2afd3.png" },
    { name: "Apple", logo: "https://static.prod-images.emergentagent.com/jobs/eba901bf-3a01-4322-bbc2-b83b5f6b2a06/images/00a6089a8548a9df31cd671c5f3fc86cac0aca9a0998244b381787851711cefd.png" },
    { name: "Google Partner", logo: "https://static.prod-images.emergentagent.com/jobs/eba901bf-3a01-4322-bbc2-b83b5f6b2a06/images/08460887abc3bd52f73f02f971f743bbef5ff8ae2c47bdc7c2cdec59ae855e93.png" },
  ];

  return (
    <section className="py-20 border-y border-white/5">
      <div className="container-premium">
        <AnimatedSection className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            With The Good Lead, You'll have Tech Titans by Your Side
          </h2>
        </AnimatedSection>
        
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-wrap justify-center items-center gap-12 md:gap-20"
        >
          {partners.map((partner) => (
            <motion.div key={partner.name} variants={scaleIn} className="partner-logo">
              <img
                src={partner.logo}
                alt={partner.name}
                className="h-12 md:h-16 w-auto object-contain opacity-60 hover:opacity-100 transition-opacity duration-300"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// ============================================
// WHY CHOOSE US SECTION
// ============================================
const WhyChooseUsSection = () => {
  return (
    <>
      {/* Full-width image banner */}
      <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80" 
          alt="Our Team"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-500 via-dark-500/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
          <div className="container-premium">
            <AnimatedSection>
              <span className="inline-block px-4 py-2 bg-gold-500/20 text-gold-500 rounded-full text-sm font-medium mb-4">
                WHY CHOOSE US
              </span>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white">
                Growth. Innovation. Results.
              </h2>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* Two-column content */}
      <section className="py-24 md:py-32 bg-dark-300">
        <div className="container-premium">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <h3 className="text-2xl md:text-4xl font-bold text-white mb-6">
                Partner with a high-tech digital marketing agency that delivers growth and innovation
              </h3>
              
              <p className="text-white/60 leading-relaxed mb-8 text-lg">
                At The Good Lead, we are more than just a digital marketing agency - we are a growth partner. Our team of experts uses cutting-edge technology and innovative strategies to create tailored solutions that drive results.
              </p>
              
              <p className="text-white/60 leading-relaxed mb-8">
                From SEO to social media marketing, we specialize in helping businesses achieve their goals and unlock their full potential. With a focus on collaboration, transparency, and accountability, we work closely with our clients to develop long-term relationships that foster success.
              </p>
              
              <Link to="/contact" className="btn-premium inline-flex items-center gap-2">
                Request Custom Proposal
                <ArrowRight className="w-4 h-4" />
              </Link>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2}>
              <div className="grid grid-cols-2 gap-6">
                <motion.div variants={scaleIn} className="premium-card p-8 rounded-2xl text-center">
                  <div className="text-5xl md:text-6xl font-bold text-gold-500 mb-2">100+</div>
                  <div className="text-white/50">Projects Completed</div>
                </motion.div>
                <motion.div variants={scaleIn} className="premium-card p-8 rounded-2xl text-center">
                  <div className="text-5xl md:text-6xl font-bold text-gold-500 mb-2">50+</div>
                  <div className="text-white/50">Happy Clients</div>
                </motion.div>
                <motion.div variants={scaleIn} className="premium-card p-8 rounded-2xl text-center">
                  <div className="text-5xl md:text-6xl font-bold text-gold-500 mb-2">5+</div>
                  <div className="text-white/50">Years Experience</div>
                </motion.div>
                <motion.div variants={scaleIn} className="premium-card p-8 rounded-2xl text-center">
                  <div className="text-5xl md:text-6xl font-bold text-gold-500 mb-2">24/7</div>
                  <div className="text-white/50">Support Available</div>
                </motion.div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
};

// ============================================
// PROCESS SECTION
// ============================================
const ProcessSection = () => {
  const steps = [
    { number: "1", title: "Audit & Goal Definition", description: "Understand business needs and goals, define project goals, and gather requirements." },
    { number: "2", title: "Design & Development", description: "Create graphical mockup, develop structure and functionality, and integrate content." },
    { number: "3", title: "Launch and Optimization", description: "Host and deploy website, optimize for search engines and performance, and track performance." },
    { number: "4", title: "Growth and Evolution", description: "Analyze data and adjust strategies, implement new features, and evolve content and marketing efforts." }
  ];

  return (
    <section className="py-24 md:py-32 bg-dark-300 relative overflow-hidden">
      <div className="container-premium">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">From Concept to Completion:</h2>
          <h3 className="text-xl md:text-2xl text-gold-500 font-semibold mb-6">The Tech-Savvy Journey of Building Your Digital Project</h3>
          <p className="text-white/60 max-w-4xl mx-auto leading-relaxed">
            Building a web and digital marketing project can be a complex process, but our team of experts is here to guide you through every step. We use the latest tools and strategies to create stunning websites and optimize your online presence. In this section, we will explore the four stages of project development: Audit, Goal Definition, and Requirements Gathering; Design and Development; Launch and Optimization; and Growth and Evolution. By following these stages, we can ensure that your project meets your business needs and achieves your goals. So let's get started on this journey together.
          </p>
        </AnimatedSection>
        
        <AnimatedSection className="flex justify-center gap-16 mb-16">
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-gold-500">1.0K+</div>
            <div className="text-white/50 mt-2">Project Done</div>
          </div>
          <div className="text-center">
            <div className="text-4xl md:text-5xl font-bold text-gold-500">10K+</div>
            <div className="text-white/50 mt-2">Cups of Coffee</div>
          </div>
        </AnimatedSection>
        
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {steps.map((step, index) => (
            <motion.div key={step.number} variants={fadeInUp} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-gold-500/50 to-transparent z-0" />
              )}
              <div className="premium-card p-6 rounded-2xl relative z-10 h-full">
                <div className="w-16 h-16 bg-gold-500 rounded-2xl flex items-center justify-center mb-6 text-dark-500 font-bold text-2xl">
                  {step.number}
                </div>
                <h5 className="text-lg font-semibold text-white mb-3">{step.title}</h5>
                <p className="text-white/50 text-sm leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// ============================================
// INNOVATION SECTION
// ============================================
const InnovationSection = () => {
  return (
    <>
      {/* Full-width image banner */}
      <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1600&q=80" 
          alt="Modern Office"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-500 via-dark-500/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
          <div className="container-premium">
            <AnimatedSection>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-2">
                Innovative Web Design
              </h2>
              <p className="text-xl md:text-2xl text-gold-500 font-medium">
                Elevate Your Online Presence
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* Content section */}
      <section className="py-24 md:py-32 bg-dark-500">
        <div className="container-premium">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <h3 className="text-2xl md:text-4xl font-bold text-white mb-6">
                The Good Lead: Innovative Web Design in Westchester County
              </h3>
              
              <div className="space-y-6 text-white/60 leading-relaxed">
                <p>
                  At The Good Lead, we are a team of passionate and creative professionals who are dedicated to delivering innovative web design solutions. We use the latest technologies and modern strategies to ensure your online presence is both visually appealing and highly effective.
                </p>
                
                <p>
                  Our websites are SEO-optimized, making your business easily discoverable by potential customers. Besides exceptional web design, we offer comprehensive website maintenance and support services to keep your site updated and running smoothly.
                </p>
              </div>
              
              <div className="mt-8 flex flex-col sm:flex-row items-start gap-4">
                <Link
                  to="/contact"
                  className="btn-premium inline-flex items-center gap-2"
                >
                  Get Your Free Consultation
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </AnimatedSection>
            
            <AnimatedSection delay={0.2}>
              <div className="premium-card p-8 md:p-12 rounded-3xl bg-gradient-to-br from-dark-300 to-dark-400">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gold-500/10 rounded-xl flex items-center justify-center text-gold-500 flex-shrink-0">
                      <Zap className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">Fast Delivery</h4>
                      <p className="text-white/50">We deliver projects on time, every time.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gold-500/10 rounded-xl flex items-center justify-center text-gold-500 flex-shrink-0">
                      <Target className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">Results-Driven</h4>
                      <p className="text-white/50">Every design decision is backed by strategy.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gold-500/10 rounded-xl flex items-center justify-center text-gold-500 flex-shrink-0">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-2">Premium Quality</h4>
                      <p className="text-white/50">Exceptional craftsmanship in every pixel.</p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
};

// ============================================
// PORTFOLIO PREVIEW SECTION
// ============================================
const PortfolioPreviewSection = () => {
  const portfolioItems = [
    { 
      title: "Westchester ProSeptic", 
      category: "Septic Services", 
      image: "https://customer-assets.emergentagent.com/job_premium-site-revamp/artifacts/gs9huqm3_Screenshot%202025-12-24%20at%2004.44.16.png",
      url: "https://westchesterproseptic.com"
    },
    { 
      title: "Corner Cottage Flowers", 
      category: "Flowers & Plants", 
      image: "https://customer-assets.emergentagent.com/job_premium-site-revamp/artifacts/1xs8q8qj_Screenshot%202025-12-24%20at%2004.44.39.png",
      url: "https://cornercottageflowers.com"
    },
    { 
      title: "Best Deals Punta Cana", 
      category: "Real Estate", 
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      url: "https://bestdealspuntacana.com"
    },
    { 
      title: "Casa de Marcel Dominican Republic", 
      category: "Excursions Booking System", 
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
      url: null
    },
    { 
      title: "Team Car Wash", 
      category: "Bodywork & Washing", 
      image: "https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?w=800&q=80",
      url: null
    },
    { 
      title: "Green Grass Real Estate NY", 
      category: "Branding & Graphic Design", 
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&q=80",
      url: null
    }
  ];

  return (
    <section id="portfolio" className="py-24 md:py-32 bg-dark-300">
      <div className="container-premium">
        <AnimatedSection className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">OUR PORTFOLIO</h2>
            <h3 className="text-xl text-gold-500">Our most-recent works</h3>
          </div>
          <Link to="/portfolio" className="btn-premium inline-flex items-center gap-2">
            View All Projects
            <ArrowRight className="w-4 h-4" />
          </Link>
        </AnimatedSection>
        
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {portfolioItems.map((item) => (
            <motion.div key={item.title} variants={fadeInUp} className="group cursor-pointer">
              {item.url ? (
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  <div className="premium-card rounded-2xl overflow-hidden">
                    <div className="relative overflow-hidden aspect-[4/3]">
                      <img
                        src={item.image}
                        alt={`${item.title} - Portfolio project by The Good Lead`}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-500/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute inset-0 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div>
                          <span className="text-gold-500 text-sm font-medium">{item.category}</span>
                          <h4 className="text-white text-xl font-semibold mt-1">{item.title}</h4>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              ) : (
                <div className="premium-card rounded-2xl overflow-hidden">
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img
                      src={item.image}
                      alt={`${item.title} - Portfolio project by The Good Lead`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-500/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute inset-0 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div>
                        <span className="text-gold-500 text-sm font-medium">{item.category}</span>
                        <h4 className="text-white text-xl font-semibold mt-1">{item.title}</h4>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// ============================================
// CTA SECTION
// ============================================
const CTASection = () => {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-gold-500/10 via-dark-500 to-gold-500/10" />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold-500/20 rounded-full blur-3xl"
      />
      
      <div className="container-premium relative z-10">
        <AnimatedSection className="text-center max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-8">
            Let's Do Something <span className="text-gradient">Amazing Together.</span>
          </h2>
          <Link to="/contact" className="btn-premium text-lg px-10 py-5 inline-flex items-center gap-3 group">
            Get Your Free Consultation
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
};

// ============================================
// BLOG PREVIEW SECTION
// ============================================
const BlogPreviewSection = () => {
  const blogPosts = [
    {
      title: "6 Key Strategies to Optimize Your E-commerce Strategy in 2024 with The Good Lead",
      excerpt: "Dive into the top e-commerce trends of 2024, tailored to highlight the expertise of The Good Lead.",
      date: "12/22/2023",
      category: "Web Site",
      image: "https://thegoodlead.us/wp-content/uploads/2023/12/ecommerce.jpg.webp",
      slug: "6-key-strategies-to-optimize-your-e-commerce-strategy-in-2024-with-the-good-lead"
    },
    {
      title: "What's the Best Time to Post on Instagram ?",
      excerpt: "The quick answer to whether posting time on Instagram matters is a resounding yes.",
      date: "02/16/2024",
      category: "Social Media",
      image: "https://thegoodlead.us/wp-content/uploads/2024/02/happy-caucasian-woman-using-technology-at-home-lifestyle-blogger-communicating-with-followers.jpg.webp",
      slug: "whats-the-best-time-to-post-on-instagram"
    },
    {
      title: "How SEO Can Elevate Your Online Presence: The Ultimate Guide by The Good Lead",
      excerpt: "In an era where digital landscapes are continually evolving, simply having a website is no longer enough.",
      date: "03/27/2024",
      category: "SEO",
      image: "https://thegoodlead.us/wp-content/uploads/2024/03/AdobeStock_175636988-scaled.jpeg.webp",
      slug: "how-seo-can-elevate-your-online-presence-the-ultimate-guide-by-the-good-lead"
    }
  ];

  return (
    <section id="blog" className="py-24 md:py-32 bg-dark-300">
      <div className="container-premium">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Expert Insights: The Good Lead's Blog
          </h2>
        </AnimatedSection>
        
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {blogPosts.map((post) => (
            <motion.article key={post.title} variants={fadeInUp}>
              <Link
                to={`/blog/${post.slug}`}
                className="blog-card premium-card rounded-2xl overflow-hidden group block"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="blog-image w-full h-full object-cover transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 mb-4 text-sm">
                    <span className="flex items-center gap-1.5 text-white/40">
                      <Calendar className="w-4 h-4" />
                      {post.date}
                    </span>
                    <span className="px-3 py-1 bg-gold-500/10 text-gold-500 rounded-full text-xs font-medium">
                      {post.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-3 group-hover:text-gold-500 transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-white/50 text-sm leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-gold-500 text-sm font-medium">
                    Read More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </motion.div>
        
        <AnimatedSection className="text-center mt-12">
          <Link to="/blog" className="btn-premium inline-flex items-center gap-2">
            View All Articles
            <ArrowRight className="w-4 h-4" />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
};

// ============================================
// FAQ SECTION
// ============================================
const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);
  
  const faqs = [
    { question: "What sets The Good Lead apart for web design in Westchester County?", answer: "Discover how our innovative approach to web design in Westchester County, combined with cutting-edge technology, ensures visually stunning and highly effective websites that help your business stand out in today's competitive digital landscape." },
    { question: "How does The Good Lead optimize web design in Westchester County for SEO?", answer: "Learn about our expert techniques and strategies for SEO-optimized web design in Westchester County, ensuring your business is easily discoverable and ranks higher in search engine results to attract more potential customers." },
    { question: "What additional services does The Good Lead offer for web design in Westchester County?", answer: "Explore our comprehensive range of services for web design in Westchester County, including website maintenance, support, and digital marketing solutions, to help your business thrive." },
    { question: "Why choose The Good Lead for e-commerce web design in Westchester County?", answer: "Find out how our tailored e-commerce web design solutions in Westchester County, utilizing the latest technology and modern strategies, can create seamless shopping experiences that boost sales and customer satisfaction for your online business." }
  ];

  return (
    <section id="faq" className="py-24 md:py-32 relative overflow-hidden">
      <div className="container-premium">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <AnimatedSection>
            <span className="inline-block px-4 py-2 bg-gold-500/10 text-gold-500 rounded-full text-sm font-medium mb-6">FAQS</span>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Frequently Asked Questions</h2>
            <p className="text-white/60 leading-relaxed">
              Dive into our comprehensive FAQ section, where we answer your most pressing questions and provide valuable insights about our web design services in Westchester County.
            </p>
          </AnimatedSection>
          
          <AnimatedSection delay={0.2}>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div key={index} variants={fadeInUp} className="premium-card rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                    className="w-full p-6 text-left flex items-start justify-between gap-4"
                  >
                    <h3 className="text-white font-medium leading-snug pr-4">{faq.question}</h3>
                    <motion.div
                      animate={{ rotate: openIndex === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0 w-8 h-8 bg-gold-500/10 rounded-full flex items-center justify-center text-gold-500"
                    >
                      <ChevronDown className="w-5 h-5" />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-white/60 leading-relaxed">{faq.answer}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

// ============================================
// HOME PAGE
// ============================================
const HomePage = () => {
  return (
    <div className="bg-dark-500">
      <SEO 
        title="Digital Agency in Westchester County NY | The Good Lead"
        description="The Good Lead - Premier digital agency in Westchester County NY. Expert web design, SEO, social media, branding & custom software solutions."
        url="/"
      />
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <TechPartnersSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <InnovationSection />
      <PortfolioPreviewSection />
      <CTASection />
      <BlogPreviewSection />
      <FAQSection />
      <Footer />
    </div>
  );
};

export default HomePage;
