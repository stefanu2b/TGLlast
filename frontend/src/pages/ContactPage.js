import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { ArrowRight, Phone, Mail, MapPin, Send, Check, Loader2, Calendar, Clock, Video, ExternalLink } from "lucide-react";
import { Navigation, Footer, AnimatedSection, API, fadeInUp } from "../App";
import SEO from "../components/SEO";

// ============================================
// CONTACT PAGE
// ============================================
const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    
    try {
      await axios.post(`${API}/contact`, formData);
      setSuccess(true);
      // Track conversion
      if (window.fbq) window.fbq('track', 'Lead');
      if (window.gtag) window.gtag('event', 'conversion', { send_to: 'AW-3165919023/lead_form' });
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        service: "",
        message: ""
      });
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const services = [
    "Web Design",
    "Social Media Management",
    "SEO Services",
    "Logo & Branding",
    "Email Marketing",
    "Custom Software Development",
    "Other"
  ];

  return (
    <div className="bg-dark-500 min-h-screen">
      <SEO 
        title="Contact The Good Lead | Digital Agency Westchester NY"
        description="Contact The Good Lead for web design, SEO, social media & digital marketing services in Westchester County NY. Free consultation available!"
        url="/contact-the-good-lead"
      />
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="container-premium relative z-10">
          <AnimatedSection className="text-center max-w-4xl mx-auto">
            <span className="inline-block px-4 py-2 bg-gold-500/10 text-gold-500 rounded-full text-sm font-medium mb-6">
              GET IN TOUCH
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Let's Start Your Project
            </h1>
            <p className="text-xl text-white/60 leading-relaxed">
              Ready to elevate your digital presence? Contact us for a free consultation and custom proposal tailored to your business needs.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Book a Call Section - Premium Design */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gold-500/10 via-transparent to-gold-500/10" />
        <div className="container-premium relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left - Text Content */}
            <AnimatedSection>
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-gold-500/20 rounded-full">
                  <Calendar className="w-5 h-5 text-gold-500" />
                  <span className="text-gold-500 font-medium text-sm">FREE CONSULTATION</span>
                </div>
                
                <h2 className="text-3xl md:text-5xl font-bold text-white">
                  Book a Free 30-Minute <span className="text-gold-500">Discovery Call</span>
                </h2>
                
                <p className="text-lg text-white/60 leading-relaxed">
                  Let's discuss your project, understand your goals, and explore how we can help your business grow. No commitment, no pressure—just a friendly conversation about your digital needs.
                </p>
                
                <div className="space-y-4 pt-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gold-500/10 rounded-lg flex items-center justify-center">
                      <Clock className="w-5 h-5 text-gold-500" />
                    </div>
                    <div>
                      <p className="text-white font-medium">30 Minutes</p>
                      <p className="text-white/50 text-sm">Quick & focused session</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gold-500/10 rounded-lg flex items-center justify-center">
                      <Video className="w-5 h-5 text-gold-500" />
                    </div>
                    <div>
                      <p className="text-white font-medium">Video or Phone Call</p>
                      <p className="text-white/50 text-sm">Your choice of format</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-gold-500/10 rounded-lg flex items-center justify-center">
                      <Check className="w-5 h-5 text-gold-500" />
                    </div>
                    <div>
                      <p className="text-white font-medium">100% Free</p>
                      <p className="text-white/50 text-sm">No obligation whatsoever</p>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
            
            {/* Right - CTA Card */}
            <AnimatedSection delay={0.2}>
              <div className="premium-card p-8 md:p-12 rounded-3xl border border-gold-500/20 bg-gradient-to-br from-dark-400 to-dark-500 relative overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-gold-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-gold-500/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
                
                <div className="relative z-10 text-center">
                  <div className="w-20 h-20 bg-gold-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <Calendar className="w-10 h-10 text-gold-500" />
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    Schedule Your Call
                  </h3>
                  
                  <p className="text-white/60 mb-8">
                    Choose a time that works best for you. We'll send you a confirmation with all the details.
                  </p>
                  
                  <a
                    href="https://outlook.office.com/book/TheGoodLeadNY@numericu.com/?ismsaljsauthenabled=true"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-premium w-full flex items-center justify-center gap-3 text-lg py-4"
                  >
                    <Calendar className="w-5 h-5" />
                    Book Your Free Call
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  
                  <p className="text-white/40 text-sm mt-4">
                    Opens Microsoft Bookings
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Map Section - Full Width */}
      <section className="relative h-[50vh] overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1600&q=80" 
          alt="Westchester County NY - Aerial view of the region we serve"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-500 via-dark-500/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
          <div className="container-premium">
            <AnimatedSection>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-2">
                Proudly Serving Westchester County
              </h2>
              <p className="text-xl text-gold-500">
                New York's Premier Digital Agency
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* Contact Form & Info */}
      <section className="py-20">
        <div className="container-premium">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <AnimatedSection className="lg:col-span-1">
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-6">Contact Information</h2>
                  <p className="text-white/60 leading-relaxed">
                    We're here to help you succeed. Reach out to us through any of the following channels or fill out the form.
                  </p>
                </div>
                
                <div className="space-y-6">
                  <a 
                    href="tel:+19142180747"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 bg-gold-500/10 rounded-xl flex items-center justify-center text-gold-500 flex-shrink-0 group-hover:bg-gold-500 group-hover:text-dark-500 transition-all">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-white font-medium mb-1">Phone</h3>
                      <p className="text-gold-500 text-lg font-semibold">(914) 218-0747</p>
                    </div>
                  </a>
                  
                  <a 
                    href="mailto:contact@thegoodlead.us"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 bg-gold-500/10 rounded-xl flex items-center justify-center text-gold-500 flex-shrink-0 group-hover:bg-gold-500 group-hover:text-dark-500 transition-all">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-white font-medium mb-1">Email</h3>
                      <p className="text-gold-500 text-lg font-semibold">contact@thegoodlead.us</p>
                    </div>
                  </a>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gold-500/10 rounded-xl flex items-center justify-center text-gold-500 flex-shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-white font-medium mb-1">Location</h3>
                      <p className="text-white/60">Westchester County, NY</p>
                      <p className="text-white/40 text-sm">Serving all of New York</p>
                    </div>
                  </div>
                </div>
                
                {/* Office Hours */}
                <div className="pt-8 border-t border-white/10">
                  <h3 className="text-white font-medium mb-4">Office Hours</h3>
                  <div className="space-y-2 text-white/60">
                    <div className="flex justify-between">
                      <span>Monday - Friday</span>
                      <span className="text-white">9:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span className="text-white">By Appointment</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span className="text-white/40">Closed</span>
                    </div>
                  </div>
                </div>
                
                {/* Quick Action */}
                <div className="pt-6">
                  <a 
                    href="https://outlook.office.com/book/TheGoodLeadNY@numericu.com/?ismsaljsauthenabled=true" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-3 px-6 py-4 bg-gold-500/10 border border-gold-500/30 rounded-xl text-gold-500 hover:bg-gold-500 hover:text-dark-500 transition-all group"
                  >
                    <Calendar className="w-5 h-5" />
                    <span className="font-medium">Book a Free Call</span>
                    <ArrowRight className="w-4 h-4 ml-auto group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </AnimatedSection>
            
            {/* Contact Form */}
            <AnimatedSection delay={0.1} className="lg:col-span-2">
              <div className="premium-card p-8 md:p-10 rounded-2xl">
                <h2 className="text-2xl font-bold text-white mb-2">Request a Quote</h2>
                <p className="text-white/60 mb-8">Fill out the form below and we'll get back to you within 24 hours.</p>
                
                {success ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Check className="w-8 h-8 text-green-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                    <p className="text-white/60 mb-6">Thank you for reaching out. We'll be in touch soon.</p>
                    <button
                      onClick={() => setSuccess(false)}
                      className="btn-premium"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-white/80 text-sm font-medium mb-2">Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-dark-300 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-gold-500 focus:outline-none transition-colors"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-white/80 text-sm font-medium mb-2">Email *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 bg-dark-300 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-gold-500 focus:outline-none transition-colors"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-white/80 text-sm font-medium mb-2">Phone</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-dark-300 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-gold-500 focus:outline-none transition-colors"
                          placeholder="(123) 456-7890"
                        />
                      </div>
                      <div>
                        <label className="block text-white/80 text-sm font-medium mb-2">Company</label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-dark-300 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-gold-500 focus:outline-none transition-colors"
                          placeholder="Your company"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Service Interested In</label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-dark-300 border border-white/10 rounded-xl text-white focus:border-gold-500 focus:outline-none transition-colors"
                      >
                        <option value="">Select a service</option>
                        {services.map((service) => (
                          <option key={service} value={service}>{service}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Message *</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="w-full px-4 py-3 bg-dark-300 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-gold-500 focus:outline-none transition-colors resize-none"
                        placeholder="Tell us about your project..."
                      />
                    </div>
                    
                    {error && (
                      <p className="text-red-500 text-sm">{error}</p>
                    )}
                    
                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-premium w-full flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default ContactPage;
