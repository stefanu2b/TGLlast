import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, Phone, ChevronDown, CheckCircle, Clock, Shield, 
  Users, Star, MessageSquare, Calendar, ExternalLink, Send
} from "lucide-react";
import { Navigation, Footer, AnimatedSection, API, fadeInUp, staggerContainer, scaleIn } from "../App";
import SEO from "../components/SEO";
import axios from "axios";

// ============================================
// NICHE-SPECIFIC CONVERSION DATA (SHORT HEADLINES)
// ============================================
const nicheConversionData = {
  contractors: {
    outcome: "jobs",
    outcomePlural: "projects",
    // AUTHENTIC CONTRACTOR HERO
    heroHeadline: "Keep Your Crews Booked",
    heroLocation: "in Westchester County",
    heroSubline: "A website that brings in estimate requests so you can focus on the work, not chasing jobs.",
    // PRIMARY CTA (contractor language)
    ctaPrimary: "Get More Estimate Requests",
    ctaSecondary: "Call Us",
    // TRUST INDICATORS (contractor-specific)
    trustIndicators: ["No Tech Hassle", "Westchester Local", "We Get Contractors"],
    // SECTION HEADLINES (contractor-focused)
    painHeadline: "Sound Familiar?",
    solutionHeadline: "What Your Website Should Do",
    portfolioHeadline: "We Know Service Businesses",
    processHeadline: "Simple. No Runaround.",
    pricingHeadline: "Straight Talk on Pricing",
    whyUsHeadline: "We Understand Contractors",
    testimonialsHeadline: "From Contractors Like You",
    faqHeadline: "Questions We Get Asked",
    finalHeadline: "Ready to Book More Jobs?",
    // Context
    portfolioContext: "We've worked with septic companies, general contractors, and home service businesses across Westchester. We understand how your business runs.",
    formProjectTypes: ["Need a New Website", "Current Site Not Working", "Want More Jobs", "Just Exploring"]
  },
  restaurants: {
    outcome: "guests",
    outcomePlural: "reservations",
    // AUTHENTIC HOSPITALITY HERO
    heroHeadline: "Your Restaurant Deserves",
    heroLocation: "a Website That Matches",
    heroSubline: "A digital presence that reflects your atmosphere, makes reservations effortless, and brings the right guests through your door.",
    // PRIMARY CTA (hospitality language)
    ctaPrimary: "Let's Talk About Your Restaurant",
    ctaSecondary: "Call Us",
    // TRUST INDICATORS (hospitality-specific)
    trustIndicators: ["We Understand Hospitality", "Westchester Local", "Brand-Focused"],
    // SECTION HEADLINES (hospitality-focused)
    painHeadline: "Is Your Website Doing Your Restaurant Justice?",
    solutionHeadline: "What a Great Restaurant Website Does",
    portfolioHeadline: "We Understand Hospitality",
    processHeadline: "Simple and Respectful of Your Time",
    pricingHeadline: "Investment in Your Brand",
    whyUsHeadline: "Why Restaurants Work With Us",
    testimonialsHeadline: "From Restaurateurs Like You",
    faqHeadline: "Common Questions",
    finalHeadline: "Ready to Elevate Your Online Presence?",
    // Context
    portfolioContext: "We've worked with restaurants, cafés, and hospitality businesses who care about how they're perceived. We understand the difference between a website and a digital experience.",
    formProjectTypes: ["New Website", "Rebrand / Refresh", "Reservations & Ordering", "Just Exploring"]
  },
  medical: {
    outcome: "patients",
    outcomePlural: "appointments",
    // AUTHENTIC HEALTHCARE HERO
    heroHeadline: "A Website Patients Trust",
    heroLocation: "for Your Westchester Practice",
    heroSubline: "Your online presence should reflect the quality of care you provide. We build websites that inspire confidence and make scheduling easy.",
    // PRIMARY CTA (healthcare language)
    ctaPrimary: "Let's Discuss Your Practice",
    ctaSecondary: "Call Us",
    // TRUST INDICATORS (healthcare-specific)
    trustIndicators: ["Healthcare Experience", "Westchester Local", "HIPAA-Conscious"],
    // SECTION HEADLINES (healthcare-focused)
    painHeadline: "Does Your Website Reflect Your Standard of Care?",
    solutionHeadline: "What a Medical Website Should Do",
    portfolioHeadline: "We Understand Healthcare",
    processHeadline: "A Process That Respects Your Schedule",
    pricingHeadline: "Investment in Your Practice",
    whyUsHeadline: "Why Providers Work With Us",
    testimonialsHeadline: "From Providers Like You",
    faqHeadline: "Questions We're Often Asked",
    finalHeadline: "Ready to Represent Your Practice Better?",
    // Context
    portfolioContext: "We've worked with physicians, dentists, and specialists who understand that patient trust starts before they walk through your door. Your website matters.",
    formProjectTypes: ["New Website", "Practice Refresh", "Online Scheduling", "General Inquiry"]
  },
  lawyers: {
    outcome: "clients",
    outcomePlural: "cases",
    // AUTHENTIC LEGAL PROFESSIONAL HERO
    heroHeadline: "A Website That Builds",
    heroLocation: "Trust and Credibility",
    heroSubline: "Your website is often the first impression a potential client has of your firm. It should reflect your expertise and professionalism.",
    // PRIMARY CTA (legal professional language)
    ctaPrimary: "Discuss Your Firm's Website",
    ctaSecondary: "Call Us",
    // TRUST INDICATORS (legal-specific)
    trustIndicators: ["Professional Services Focus", "Westchester Local", "Confidential Consultation"],
    // SECTION HEADLINES (legal-focused)
    painHeadline: "Does Your Website Reflect Your Firm?",
    solutionHeadline: "What a Law Firm Website Must Do",
    portfolioHeadline: "We Understand Professional Services",
    processHeadline: "A Process That Respects Your Time",
    pricingHeadline: "Investment in Your Firm's Presence",
    whyUsHeadline: "Why Attorneys Work With Us",
    testimonialsHeadline: "From Attorneys Like You",
    faqHeadline: "Questions We're Often Asked",
    finalHeadline: "Ready to Elevate Your Firm's Presence?",
    // Context
    portfolioContext: "We've worked with attorneys and professional service firms who understand that credibility is everything. Your website should communicate authority before a client ever picks up the phone.",
    formProjectTypes: ["New Website", "Firm Rebrand", "Practice Area Expansion", "Confidential Inquiry"]
  },
  "local-businesses": {
    outcome: "calls",
    outcomePlural: "bookings",
    // AUTHENTIC LOCAL BUSINESS OWNER HERO
    heroHeadline: "Get Found by Local Customers",
    heroLocation: "in Westchester County",
    heroSubline: "A professional website that shows up when people search, makes calling easy, and reflects the business you've built.",
    // PRIMARY CTA (business owner language)
    ctaPrimary: "Let's Talk About Your Business",
    ctaSecondary: "Call Us",
    // TRUST INDICATORS (local business-specific)
    trustIndicators: ["Small Business Focus", "Westchester Local", "Affordable & Fair"],
    // SECTION HEADLINES (business owner-focused)
    painHeadline: "Sound Familiar?",
    solutionHeadline: "What Your Website Should Do",
    portfolioHeadline: "We Work With Local Businesses",
    processHeadline: "Simple and Straightforward",
    pricingHeadline: "Fair Pricing for Real Businesses",
    whyUsHeadline: "Why Local Owners Work With Us",
    testimonialsHeadline: "From Business Owners Like You",
    faqHeadline: "Questions We Get Asked",
    finalHeadline: "Ready to Get More Local Business?",
    // Context
    portfolioContext: "We've worked with shop owners, service providers, and local businesses across Westchester who needed a professional website without the agency runaround.",
    formProjectTypes: ["Need a Website", "Replace Old Site", "Get Found Online", "Just Have Questions"]
  },
  ecommerce: {
    outcome: "sales",
    outcomePlural: "revenue",
    // AUTHENTIC ECOMMERCE FOUNDER HERO
    heroHeadline: "A Store Built to Sell",
    heroLocation: "Not Just Look Good",
    heroSubline: "You're building a brand, not just a website. We create e-commerce stores that convert visitors into customers and support your growth.",
    // PRIMARY CTA (founder language)
    ctaPrimary: "Let's Talk About Your Store",
    ctaSecondary: "Call Us",
    // TRUST INDICATORS (ecommerce-specific)
    trustIndicators: ["E-commerce Focused", "Conversion-Driven", "Growth Mindset"],
    // SECTION HEADLINES (founder-focused)
    painHeadline: "Why Most Stores Underperform",
    solutionHeadline: "What a Successful Store Needs",
    portfolioHeadline: "We Understand E-commerce",
    processHeadline: "From Concept to Revenue",
    pricingHeadline: "Investment in Your Business",
    whyUsHeadline: "Why Founders Work With Us",
    testimonialsHeadline: "From Founders Like You",
    faqHeadline: "Questions We Get Asked",
    finalHeadline: "Ready to Build a Store That Sells?",
    // Context
    portfolioContext: "We've worked with e-commerce founders who understand that a store isn't just a website—it's the engine of their business. We build stores that actually convert.",
    formProjectTypes: ["Launch New Store", "Rebuild Existing Store", "Improve Conversions", "Scale & Grow"]
  }
};

// ============================================
// NICHE DATA CONFIGURATION
// ============================================
const nicheData = {
  contractors: {
    name: "Contractors",
    slug: "contractors",
    heroImage: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80",
    solutionImage: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1600&q=80",
    title: "Contractor Websites in Westchester County, NY",
    metaDescription: "Websites for contractors in Westchester County NY. Get more estimate requests and keep your crews busy. Built by people who understand service businesses.",
    problems: [
      { title: "Slow Months Hurt", desc: "When the phone stops ringing, you're scrambling to fill the schedule. Your website should be working for you even when you're on a job site." },
      { title: "Word of Mouth Only Goes So Far", desc: "Referrals are great, but homeowners are searching online first. If you're not showing up, they're calling someone else." },
      { title: "Your Site Looks Like 2010", desc: "You do quality work, but your website doesn't show it. Homeowners judge your business in 5 seconds." },
      { title: "Hard to Get Estimates", desc: "People shouldn't have to hunt for your phone number. If it's not easy to request an estimate, they move on." },
      { title: "Can't Show Your Work", desc: "You've got years of projects under your belt, but no good way to show homeowners what you can do." }
    ],
    solutions: [
      { title: "Easy Estimate Requests", desc: "A simple form on every page so homeowners can reach you anytime—even when you're on a job." },
      { title: "Show Your Best Work", desc: "Photo galleries of completed projects that let your craftsmanship speak for itself." },
      { title: "Service Area Pages", desc: "Pages for each town you serve—White Plains, Scarsdale, Yonkers—so locals find you first." },
      { title: "Click-to-Call on Mobile", desc: "One tap and they're on the phone with you. No hunting for numbers." },
      { title: "List All Your Services", desc: "Whether you do roofing, HVAC, plumbing, or general contracting—each service gets its own page." },
      { title: "Build Local Trust", desc: "Reviews, licenses, insurance info—everything a homeowner needs to feel confident hiring you." }
    ],
    process: [
      { num: "1", title: "Quick Call", desc: "15 minutes to learn about your business and what you need. No sales pitch." },
      { num: "2", title: "We Build It", desc: "We handle everything. You just review and give feedback when it's convenient." },
      { num: "3", title: "You Approve", desc: "We don't launch until you're happy with it. Simple as that." },
      { num: "4", title: "Jobs Come In", desc: "Your website starts working. Estimate requests come through while you're on the job." }
    ],
    whyUs: [
      { title: "We Know Service Businesses", desc: "We've worked with septic companies, HVAC crews, and general contractors. We understand how your business runs." },
      { title: "No Tech Jargon", desc: "We speak plain English. No confusing marketing talk—just straight answers about what your website will do." },
      { title: "Local to Westchester", desc: "We're right here. We know White Plains, Scarsdale, Yonkers. We understand your market." },
      { title: "We Respect Your Time", desc: "You're busy running jobs. We work around your schedule and don't waste your time with endless meetings." },
      { title: "Honest Pricing", desc: "We tell you upfront what it costs. No hidden fees, no surprises halfway through." },
      { title: "We're Here After Launch", desc: "Need to add a project photo? Have a question? We don't disappear once the site goes live." }
    ],
    pricing: "$3,500",
    pricingNote: "That's the starting point for most contractor sites. Includes design, mobile optimization, and pages for your services and service areas. We'll give you a clear quote upfront—no surprises.",
    faqs: [
      { q: "How soon will I start getting calls?", a: "Most contractors start seeing estimate requests within 30-60 days. It depends on your area and services, but we set you up to rank locally from day one." },
      { q: "I'm not tech-savvy. Is this going to be complicated?", a: "Not at all. We handle everything. You just need to answer a few questions about your business and approve the design. We make it easy." },
      { q: "Can I add new projects to my site later?", a: "Yes. We'll show you how to add photos yourself, or we can handle updates for you with a simple maintenance plan." },
      { q: "What if I only serve certain towns?", a: "We'll build pages specifically for the towns you work in—so when someone in Scarsdale searches for a contractor, you show up." },
      { q: "How long does this take? I'm busy.", a: "2-4 weeks typically. We work around your schedule. A couple of quick calls and you're done." }
    ],
    testimonials: [
      { name: "Mike R.", business: "Roofing Contractor, White Plains", quote: "I was getting maybe one or two calls a week from my old site. Now I'm booking estimates every few days. Wish I'd done this years ago." },
      { name: "Tony S.", business: "General Contractor, Scarsdale", quote: "These guys actually understand how contracting works. They didn't try to sell me on a bunch of stuff I didn't need. Just a solid website that brings in jobs." },
      { name: "Dave M.", business: "HVAC Services, Yonkers", quote: "I was skeptical at first—I've been burned by web guys before. But they delivered exactly what they promised. My schedule's been full since we launched." }
    ]
  },
  restaurants: {
    name: "Restaurants & Hospitality",
    slug: "restaurants",
    heroImage: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80",
    solutionImage: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80",
    title: "Restaurant & Hospitality Websites in Westchester County, NY",
    metaDescription: "Websites for restaurants, cafés, and boutique hospitality in Westchester County NY. Reflect your atmosphere online and make reservations effortless.",
    problems: [
      { title: "Your Website Doesn't Match Your Experience", desc: "You've created a beautiful atmosphere, but your website looks like it was built by your nephew in 2012. First impressions happen online now." },
      { title: "Guests Can't Find Your Menu", desc: "They're hungry, they're on their phone, and your PDF menu takes forever to load. They book somewhere else." },
      { title: "Reservations Are a Hassle", desc: "Guests want to book a table in 30 seconds. If it's not easy, they'll choose the restaurant that makes it easy." },
      { title: "You're Invisible to New Guests", desc: "When someone searches 'best Italian near me' or 'brunch in Scarsdale,' they find your competitors. Not you." },
      { title: "Your Brand Gets Lost Online", desc: "You've worked hard on your concept, your vibe, your story. But your website doesn't tell any of it." }
    ],
    solutions: [
      { title: "Capture Your Atmosphere", desc: "We translate the feeling of your space into a digital experience that makes people want to visit." },
      { title: "Menus That Make Sense", desc: "Beautiful, mobile-friendly menus that load instantly and make guests hungry." },
      { title: "Seamless Reservations", desc: "OpenTable, Resy, Yelp, or your own system—booking a table should be effortless." },
      { title: "Online Ordering That Works", desc: "Toast, Square, ChowNow, DoorDash integration—however your guests want to order." },
      { title: "Local Discovery", desc: "Show up when locals search for restaurants, cafés, or bars in Westchester County." },
      { title: "Tell Your Story", desc: "Your concept, your chef, your history—a website that shares what makes you special." }
    ],
    process: [
      { num: "1", title: "Conversation", desc: "We visit or call to understand your restaurant, your vibe, and what sets you apart." },
      { num: "2", title: "Design", desc: "We create a website that feels like an extension of your space, not a generic template." },
      { num: "3", title: "Integrate", desc: "Reservations, online ordering, menus—we connect everything seamlessly." },
      { num: "4", title: "Launch", desc: "Your new digital presence goes live. Guests start discovering you online." }
    ],
    whyUs: [
      { title: "We Understand Hospitality", desc: "We know the difference between a restaurant website and a digital experience. Your brand matters." },
      { title: "Westchester Food Scene", desc: "We're local. We know White Plains, Scarsdale, the brunch spots, the date night places. We understand your market." },
      { title: "Not a Marketing Agency", desc: "We're not going to sell you on 'leads' and 'conversions.' We care about your reputation and how guests perceive you." },
      { title: "Respect for Your Time", desc: "You're running a restaurant—you're busy. We handle everything and only need you for the important decisions." },
      { title: "Menus & Reservations Handled", desc: "We set up OpenTable, Resy, Toast, Square—whatever systems you use. It all just works." },
      { title: "Ongoing Partnership", desc: "Seasonal menu update? New private dining offering? We're here when you need us." }
    ],
    pricing: "$3,500",
    pricingNote: "That's the starting point for most restaurant and café websites. Includes design, mobile menus, and reservation/ordering setup. We'll give you a clear quote after we understand your needs.",
    faqs: [
      { q: "Can you work with our existing reservation system?", a: "Yes. OpenTable, Resy, Yelp, Tock, or direct booking—we integrate with whatever you're using or help you choose the right one." },
      { q: "What about online ordering?", a: "We connect with Toast, Square, ChowNow, and direct ordering systems. If you're paying too much in third-party fees, we can discuss direct ordering options." },
      { q: "How do you capture our atmosphere in a website?", a: "It starts with understanding your space. Photography matters—we'll work with what you have or recommend local photographers who specialize in hospitality." },
      { q: "Can we update menus ourselves?", a: "Absolutely. We set it up so seasonal changes and specials are easy to update—or we can handle it for you." },
      { q: "How long does this take?", a: "2-4 weeks typically. We work around your schedule—we know you're not sitting at a desk all day." }
    ],
    testimonials: [
      { name: "Maria L.", business: "Trattoria Owner, Scarsdale", quote: "Finally, a website that feels like our restaurant. Guests comment on it. They say it made them want to visit before they even saw the menu." },
      { name: "James K.", business: "Café & Wine Bar, White Plains", quote: "These guys actually came to visit. They understood what we were going for. The website captures our vibe perfectly." },
      { name: "Sofia R.", business: "Family Restaurant, Yonkers", quote: "We've been open 30 years and never had a website we were proud of. Now we do. And reservations are easier than ever." }
    ]
  },
  medical: {
    name: "Medical Practices",
    slug: "medical",
    heroImage: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1600&q=80",
    solutionImage: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1600&q=80",
    title: "Medical Practice Websites in Westchester County, NY",
    metaDescription: "Medical websites that build patient trust and make appointments easy. For physicians, dentists, and specialists in Westchester County NY.",
    problems: [
      { title: "Your Website Doesn't Match Your Care", desc: "You've invested years in your training, your practice, your patient relationships. But your website looks outdated or generic. Patients notice." },
      { title: "Patients Choose Other Practices", desc: "When someone searches for a provider in Westchester, they compare websites. If yours doesn't inspire confidence, they book elsewhere." },
      { title: "Scheduling Is Harder Than It Should Be", desc: "Patients expect to book appointments online, check availability, or at least find your phone number easily. Is your site making that simple?" },
      { title: "Your Providers Aren't Showcased", desc: "Patients want to know who will be caring for them. Credentials matter, but so does seeing the human side of your providers." },
      { title: "New Patients Can't Find You", desc: "When someone searches 'dentist near me' or 'pediatrician in White Plains,' your competitors appear. You should too." }
    ],
    solutions: [
      { title: "Build Patient Confidence", desc: "Design that immediately communicates professionalism, care quality, and trustworthiness." },
      { title: "Present Your Providers", desc: "Thoughtful profiles that go beyond credentials—helping patients feel comfortable before their first visit." },
      { title: "Simplify Scheduling", desc: "Online booking, appointment requests, or clear contact options—whatever works for your practice workflow." },
      { title: "Organize Services Clearly", desc: "Patients should quickly understand what you offer and whether you can help with their needs." },
      { title: "Be Found Locally", desc: "When patients search for care in Westchester County, your practice should appear prominently." },
      { title: "Respect Patient Privacy", desc: "HIPAA-conscious design choices and recommendations for compliant scheduling and forms." }
    ],
    process: [
      { num: "1", title: "Understand Your Practice", desc: "We learn about your specialty, your patients, and how you want to be perceived. No jargon, just conversation." },
      { num: "2", title: "Design With Care", desc: "We create a website that reflects your standard of care—professional, trustworthy, and patient-focused." },
      { num: "3", title: "Your Review", desc: "You review everything at your convenience. We refine until it meets your standards." },
      { num: "4", title: "Launch", desc: "Your new online presence goes live, representing your practice the way it deserves." }
    ],
    whyUs: [
      { title: "We Understand Healthcare", desc: "Medical practices aren't retail businesses. Patient trust, privacy, and professional presentation matter. We get that." },
      { title: "HIPAA Awareness", desc: "We build with patient privacy in mind and recommend compliant solutions for scheduling and contact forms." },
      { title: "Westchester Healthcare Community", desc: "We're local. We understand the Westchester medical landscape and patient expectations in this market." },
      { title: "Respect for Your Time", desc: "You're caring for patients, not sitting in design meetings. We handle the work and only need your input on key decisions." },
      { title: "All Specialties Welcome", desc: "Family medicine, dentistry, pediatrics, dermatology, orthopedics, mental health—we've worked across specialties." },
      { title: "Long-Term Partnership", desc: "New provider joining? New service offering? We're here as your practice evolves." }
    ],
    pricing: "$4,500",
    pricingNote: "That's the starting point for most medical practice websites. Includes professional design, provider profiles, and scheduling integration. We'll provide a clear quote after understanding your practice's specific needs.",
    faqs: [
      { q: "How do you handle HIPAA considerations?", a: "We build with patient privacy in mind—no patient data is stored on the website. For scheduling and contact forms, we recommend HIPAA-compliant solutions and can integrate with your existing systems." },
      { q: "Can you integrate with our scheduling system?", a: "Yes. We work with most practice management systems and can integrate online scheduling, appointment requests, or simply make contacting your office easy." },
      { q: "Do you understand medical specialties?", a: "We've worked with family medicine, dentistry, pediatrics, dermatology, and other specialties. We take time to understand your specific practice and patient needs." },
      { q: "How long does the process take?", a: "Typically 3-5 weeks. We work around your schedule—we know you're caring for patients, not sitting at a computer." },
      { q: "Can you help with provider bios and content?", a: "Yes. We can work with content you provide or help develop professional bios and service descriptions with your input." }
    ],
    testimonials: [
      { name: "Dr. Sarah M.", business: "Family Medicine, White Plains", quote: "Finally, a website that reflects our practice. Patients comment on it—they feel more comfortable before they even walk in. And new patient inquiries have increased noticeably." },
      { name: "Dr. Robert K.", business: "Dental Practice, Scarsdale", quote: "They understood that our website needed to build trust immediately. The result is professional, welcoming, and makes scheduling easy. Exactly what we needed." },
      { name: "Dr. Jennifer L.", business: "Pediatrics, Yonkers", quote: "Parents tell us the website made them feel confident about bringing their children to us. That's the highest compliment we could receive." }
    ]
  },
  lawyers: {
    name: "Law Firms",
    slug: "lawyers",
    heroImage: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1600&q=80",
    solutionImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1600&q=80",
    title: "Law Firm Websites in Westchester County, NY",
    metaDescription: "Law firm websites that build trust and credibility. Attract qualified client inquiries in Westchester County NY. Confidential consultation.",
    problems: [
      { title: "Your Website Doesn't Reflect Your Reputation", desc: "You've built your reputation over years of practice. But your website looks like every other attorney's template site. Potential clients judge credibility in seconds." },
      { title: "Qualified Inquiries Are Rare", desc: "You're getting contact form submissions, but they're not the right cases. Your website isn't communicating who you serve and what you do best." },
      { title: "Competitors Appear More Established", desc: "Other firms in Westchester have invested in their online presence. When a potential client compares, perception matters." },
      { title: "Your Expertise Isn't Clear", desc: "You have decades of experience, notable case results, bar admissions—but none of it comes through on your current website." },
      { title: "Making Contact Is Cumbersome", desc: "A potential client ready to schedule a consultation shouldn't have to hunt for your phone number or fill out a complicated form." }
    ],
    solutions: [
      { title: "Establish Authority Immediately", desc: "Design that communicates credibility and professionalism from the first moment a potential client visits." },
      { title: "Clear Practice Area Positioning", desc: "Dedicated pages for each practice area that explain your expertise and attract the right inquiries." },
      { title: "Attorney Profiles That Build Trust", desc: "Bios that go beyond credentials—conveying experience, approach, and the human side of your practice." },
      { title: "Case Results & Recognition", desc: "Showcase significant outcomes, publications, speaking engagements, and professional recognition appropriately." },
      { title: "Effortless Consultation Requests", desc: "Make it simple for qualified prospects to reach your firm—by phone, form, or scheduling directly." },
      { title: "Local Authority in Westchester", desc: "Position your firm to be found when potential clients search for legal help in your practice areas locally." }
    ],
    process: [
      { num: "1", title: "Confidential Consultation", desc: "We discuss your firm, your practice areas, and how you want to be positioned. Everything stays confidential." },
      { num: "2", title: "Strategic Design", desc: "We create a website that reflects your firm's caliber and communicates authority to potential clients." },
      { num: "3", title: "Your Review", desc: "You review everything. We refine until it meets your standards. You control the process." },
      { num: "4", title: "Launch", desc: "Your new digital presence goes live, representing your firm the way it deserves to be represented." }
    ],
    whyUs: [
      { title: "We Understand Professional Services", desc: "Law firms aren't retail businesses. Credibility, discretion, and reputation matter. We get that." },
      { title: "No Marketing Jargon", desc: "We won't talk to you about 'leads' and 'funnels.' We focus on how potential clients perceive your firm." },
      { title: "Westchester Legal Community", desc: "We're local. We understand the Westchester market, from White Plains to Scarsdale to the county courts." },
      { title: "Compliance Awareness", desc: "We're familiar with attorney advertising rules and build sites that are both effective and appropriate." },
      { title: "Respect for Your Time", desc: "You're practicing law, not sitting in design meetings. We handle the work and only need your input on key decisions." },
      { title: "Long-Term Partnership", desc: "New partner? Practice area expansion? Case result to add? We're here when your firm evolves." }
    ],
    pricing: "$4,500",
    pricingNote: "That's the starting point for most law firm websites. Includes professional design, practice area pages, and attorney profiles. We'll provide a clear scope and quote after understanding your firm's specific needs.",
    faqs: [
      { q: "Do you understand attorney advertising rules?", a: "Yes. We're familiar with the rules governing attorney advertising and build websites that are both effective and compliant." },
      { q: "How do you handle confidentiality?", a: "Everything we discuss about your firm stays confidential. We understand the discretion required in legal services." },
      { q: "Can you help with content for practice area pages?", a: "Yes. We can work with content you provide, or our writers can develop practice area descriptions and attorney bios with your input and approval." },
      { q: "How long does the process take?", a: "Typically 3-5 weeks, depending on the scope. We work efficiently while respecting that your time for reviews may be limited." },
      { q: "What about case results and testimonials?", a: "We'll discuss what's appropriate to include given advertising rules. Results can be presented properly, and client testimonials require appropriate disclaimers." }
    ],
    testimonials: [
      { name: "Michael B., Esq.", business: "Personal Injury Practice, White Plains", quote: "I was skeptical—I've seen too many attorney websites that look like billboards. This is different. It's professional, it builds trust, and I'm getting better inquiries." },
      { name: "Lisa T., Partner", business: "Family Law Firm, Scarsdale", quote: "They understood that our website needed to convey both competence and compassion. The result reflects exactly how we want clients to perceive our firm." },
      { name: "David R., Managing Partner", business: "Business & Commercial Law, Yonkers", quote: "Finally, a website that matches the caliber of work we do. Other firms have noticed. More importantly, so have potential clients." }
    ]
  },
  "local-businesses": {
    name: "Local Businesses",
    slug: "local-businesses",
    heroImage: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=1600&q=80",
    solutionImage: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1600&q=80",
    title: "Local Business Websites in Westchester County, NY",
    metaDescription: "Professional websites for local businesses in Westchester County NY. Get found online, get more calls. Affordable and fair pricing.",
    problems: [
      { title: "People Can't Find You Online", desc: "When locals search for what you do, your competitors show up. You don't. That's business walking out the door." },
      { title: "Your Current Site Is Embarrassing", desc: "You've been meaning to fix it for years. It doesn't reflect how good your business actually is." },
      { title: "You're Relying on Word of Mouth Alone", desc: "Referrals are great, but new customers are searching online first. If you're not there, they find someone else." },
      { title: "It's Hard for Customers to Reach You", desc: "Your hours, your phone number, your location—it should be obvious. For most businesses, it isn't." },
      { title: "You've Been Burned Before", desc: "You paid someone to build a website years ago. It didn't work. Now you're skeptical—and rightfully so." }
    ],
    solutions: [
      { title: "Show Up in Local Searches", desc: "When someone searches for your type of business in Westchester, you appear. Simple as that." },
      { title: "Make Calling Easy", desc: "One tap on a phone and they're talking to you. No hunting, no friction." },
      { title: "Look Professional", desc: "A website that reflects the quality of your business—not something that looks like a DIY project." },
      { title: "Hours, Location, Contact—Clear", desc: "Everything a customer needs to find you and reach you, front and center." },
      { title: "Works on Phones", desc: "Most people will find you on their phone. Your site needs to work perfectly there." },
      { title: "Build Local Reputation", desc: "Show your reviews, your history, your roots in the community." }
    ],
    process: [
      { num: "1", title: "We Talk", desc: "A quick conversation about your business. What you do, who your customers are, what you need." },
      { num: "2", title: "We Build", desc: "We create your website. You review it. We adjust until you're happy." },
      { num: "3", title: "You Launch", desc: "Your professional website goes live. Customers can finally find you online." },
      { num: "4", title: "Calls Come In", desc: "People find you, people call you, people come in. That's the goal." }
    ],
    whyUs: [
      { title: "We Work With Small Businesses", desc: "Not big corporations, not startups with investors. Real local businesses like yours." },
      { title: "Fair, Honest Pricing", desc: "We'll tell you what it costs upfront. No surprises, no hidden fees, no upsells." },
      { title: "Westchester Local", desc: "We're here. We understand White Plains, Scarsdale, Yonkers, and everywhere in between." },
      { title: "We Respect Your Time", desc: "You're running a business. We handle the website stuff so you don't have to." },
      { title: "No Tech Talk", desc: "We explain things in plain English. You'll understand exactly what you're getting." },
      { title: "We're Here When You Need Us", desc: "Change your hours? Add a service? We're a phone call away." }
    ],
    pricing: "$2,500",
    pricingNote: "That's where most local business websites start. Straightforward pricing—we'll tell you exactly what it costs after we understand what you need. Payment plans available.",
    faqs: [
      { q: "I'm a small business. Can I afford this?", a: "That's exactly who we work with. Starting at $2,500, and we offer payment plans. It's an investment that pays for itself." },
      { q: "How long does this take?", a: "2-3 weeks for most local business sites. We don't drag things out." },
      { q: "I got burned by a web guy before. Why should I trust you?", a: "We understand the skepticism. We'll show you work we've done, we'll give you references, and we won't ask for full payment upfront." },
      { q: "Will people actually find me on Google?", a: "Yes. We set up your site to be found locally and help with your Google Business Profile. Most clients see results within a couple months." },
      { q: "Can I update the website myself?", a: "If you want to, yes—we'll show you how. Or we can handle updates for you. Whatever works better for your business." }
    ],
    testimonials: [
      { name: "Jennifer M.", business: "Boutique Owner, Scarsdale", quote: "I put this off for years. Wish I'd done it sooner. Customers find me online now, and they tell me the website looks great. Worth every penny." },
      { name: "Carlos R.", business: "Auto Repair Shop, White Plains", quote: "I was skeptical—I'm not a computer guy. They made it easy. Now when people search for mechanics near them, I show up. Phone rings more." },
      { name: "Amanda S.", business: "Hair Salon, Yonkers", quote: "My old website was embarrassing. Now I'm proud to tell people to look us up. And the online booking actually works." }
    ]
  },
  ecommerce: {
    name: "E-commerce",
    slug: "ecommerce",
    heroImage: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1600&q=80",
    solutionImage: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1600&q=80",
    title: "E-commerce Websites That Actually Convert",
    metaDescription: "E-commerce stores built to convert visitors into customers. For founders who want revenue, not just a pretty website.",
    problems: [
      { title: "Traffic But No Sales", desc: "You're getting visitors, but they're not buying. Your conversion rate is stuck, and you know the store is the bottleneck." },
      { title: "Your Store Doesn't Build Trust", desc: "Customers hesitate at checkout. Your brand doesn't come across as credible enough to trust with their credit card." },
      { title: "The Customer Journey Is Broken", desc: "From landing page to checkout, there are friction points losing you sales. You can feel it, even if you can't pinpoint exactly where." },
      { title: "You've Outgrown Your Current Store", desc: "What worked when you started isn't working anymore. Your store feels held together with duct tape." },
      { title: "Your Brand Gets Lost", desc: "You have a real brand, a real story. But your store looks like every other Shopify template out there." }
    ],
    solutions: [
      { title: "Conversion-First Design", desc: "Every element—from product pages to checkout—is designed to turn browsers into buyers." },
      { title: "Build Brand Trust", desc: "Design that makes customers confident buying from you. Trust signals, social proof, professional presentation." },
      { title: "Optimize the Customer Journey", desc: "We map the path from first visit to purchase and eliminate the friction that kills conversions." },
      { title: "Scalable Foundation", desc: "Built to grow with you. Add products, expand categories, increase volume—your store can handle it." },
      { title: "Your Brand, Amplified", desc: "A custom design that reflects your brand identity, not a generic template with your logo slapped on." },
      { title: "Mobile-First Checkout", desc: "Over 70% of e-commerce traffic is mobile. Your checkout needs to be seamless on phones." }
    ],
    process: [
      { num: "1", title: "Strategy Call", desc: "We discuss your brand, your products, your customers, and where you want to go. Business first, design second." },
      { num: "2", title: "Build for Conversion", desc: "We create a store designed around the customer journey, optimized for sales at every step." },
      { num: "3", title: "Launch & Learn", desc: "Your store goes live. We watch the data together and identify opportunities." },
      { num: "4", title: "Grow", desc: "Your store is generating revenue. You scale. We're here when you need to evolve." }
    ],
    whyUs: [
      { title: "We Think Like Founders", desc: "We're not just designers. We understand e-commerce economics—CAC, LTV, conversion rates. Your store is a business, not an art project." },
      { title: "Conversion Obsessed", desc: "A beautiful store that doesn't sell is worthless. We focus on what actually drives revenue." },
      { title: "Platform Agnostic", desc: "Shopify, WooCommerce, custom—we recommend what's right for your business, not what's easiest for us." },
      { title: "Brand Matters", desc: "We build stores that reflect your brand and differentiate you from competitors. No cookie-cutter templates." },
      { title: "Growth Partnership", desc: "We're not just building a store and walking away. We're here as you scale and evolve." },
      { title: "No Agency Bloat", desc: "You work directly with people who do the work. No account managers, no layers, no BS." }
    ],
    pricing: "$6,000",
    pricingNote: "That's where most e-commerce builds start. The investment depends on your product catalog, custom features, and integrations. We'll give you a clear scope after understanding your business.",
    faqs: [
      { q: "Shopify or WooCommerce?", a: "Depends on your business. Shopify for simplicity and speed. WooCommerce for flexibility and ownership. We'll help you decide based on your specific situation." },
      { q: "Can you improve my existing store's conversion rate?", a: "Yes. We can audit your current store, identify conversion killers, and rebuild or optimize what's not working." },
      { q: "How long until the store is generating revenue?", a: "We build fast—4-6 weeks typically. But revenue depends on your traffic and product-market fit. We build the conversion engine; you bring the customers." },
      { q: "Do you handle product photography?", a: "We can recommend e-commerce photographers or work with what you have. Good product photos are crucial—we'll be honest about what you need." },
      { q: "What about after launch?", a: "We're here. Whether you need to add features, optimize conversions, or scale up—this is a partnership, not a transaction." }
    ],
    testimonials: [
      { name: "Rachel K.", business: "DTC Fashion Brand", quote: "They understood this wasn't just a website project—it was about building a real business. Conversion rate jumped 40% after the rebuild. Revenue followed." },
      { name: "Tom H.", business: "Specialty Food E-commerce", quote: "We went from a janky WooCommerce setup to a store that actually converts. They thought about the customer journey in ways we hadn't. Game changer." },
      { name: "Sarah M.", business: "Home Goods Brand", quote: "Finally, a team that speaks business, not just design. They asked about our margins, our customers, our growth goals. The store they built reflects that understanding." }
    ]
  }
};

// ============================================
// PORTFOLIO ITEMS
// ============================================
const portfolioItems = {
  local: [
    { title: "Corner Cottage Flowers", category: "Florist", url: "https://cornercottageflowers.com", desc: "Lead-gen with online ordering" },
    { title: "Westchester ProSeptic", category: "Septic Services", url: "https://westchesterproseptic.com/", desc: "Service site driving quotes" }
  ],
  other: [
    { title: "Best Deals Punta Cana", category: "Real Estate", url: "https://bestdealspuntacana.com/", desc: "Property listings + lead capture" },
    { title: "Sophie Perreimond", category: "Law Firm", url: "https://sophie-perreimond-avocat.fr/", desc: "Professional legal site" },
    { title: "Les Box de Bacchus", category: "E-commerce", url: "https://lesboxdebacchus.com/", desc: "Subscription wine store" }
  ]
};

// ============================================
// CTA BUTTON COMPONENT (Consistent styling)
// ============================================
const CTAButtons = ({ conversionData, className = "", size = "normal" }) => {
  const phoneNumber = "(917) 709-0781";
  const sizeClasses = size === "large" ? "px-10 py-5 text-lg" : "px-8 py-4";
  
  return (
    <div className={`flex flex-col sm:flex-row gap-4 justify-center ${className}`}>
      <Link
        to="/contact"
        className={`btn-premium ${sizeClasses} inline-flex items-center justify-center gap-3 group font-semibold`}
        data-testid="cta-primary"
      >
        {conversionData.ctaPrimary}
        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </Link>
      <a
        href={`tel:${phoneNumber.replace(/[^0-9]/g, '')}`}
        className={`${sizeClasses} border-2 border-gold-500/50 text-gold-500 rounded-full font-semibold hover:bg-gold-500 hover:text-dark-500 transition-all duration-300 inline-flex items-center justify-center gap-3`}
        data-testid="cta-secondary"
      >
        <Phone className="w-5 h-5" />
        {conversionData.ctaSecondary}
      </a>
    </div>
  );
};

// ============================================
// LEAD FORM COMPONENT
// ============================================
const LeadForm = ({ niche, conversionData }) => {
  const [formData, setFormData] = useState({ name: '', business: '', phone: '', email: '', projectType: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    try {
      await axios.post(`${API}/landing-lead`, {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        business: formData.business,
        project_type: formData.projectType,
        niche: niche.slug,
        page_url: window.location.pathname
      });
      setIsSubmitted(true);
      // Track conversion
      if (window.fbq) window.fbq('track', 'Lead');
      if (window.gtag) window.gtag('event', 'conversion', { send_to: 'AW-3165919023/lead_form' });
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        className="bg-dark-400/90 backdrop-blur-sm p-8 rounded-2xl border border-gold-500/30">
        <div className="text-center">
          <div className="w-16 h-16 bg-gold-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-dark-500" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
          <p className="text-white/70">We'll contact you within 24 hours.</p>
          <a href="tel:+19177090781" className="mt-4 inline-flex items-center gap-2 text-gold-500 font-medium">
            <Phone className="w-4 h-4" /> Or call: (917) 709-0781
          </a>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
      className="bg-dark-400/90 backdrop-blur-sm p-6 md:p-8 rounded-2xl border border-white/10" data-testid="lead-form">
      <h3 className="text-xl font-bold text-white mb-1">Get Your Free Quote</h3>
      <p className="text-white/60 text-sm mb-5">Response within 24 hours</p>
      
      <div className="space-y-3">
        <input type="text" placeholder="Your Name *" required value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          className="w-full px-4 py-3 bg-dark-500 border border-white/10 rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:border-gold-500" />
        <input type="text" placeholder="Business Name *" required value={formData.business}
          onChange={(e) => setFormData({...formData, business: e.target.value})}
          className="w-full px-4 py-3 bg-dark-500 border border-white/10 rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:border-gold-500" />
        <div className="grid grid-cols-2 gap-3">
          <input type="tel" placeholder="Phone *" required value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            className="w-full px-4 py-3 bg-dark-500 border border-white/10 rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:border-gold-500" />
          <input type="email" placeholder="Email *" required value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="w-full px-4 py-3 bg-dark-500 border border-white/10 rounded-lg text-white placeholder:text-white/40 focus:outline-none focus:border-gold-500" />
        </div>
        <select value={formData.projectType} onChange={(e) => setFormData({...formData, projectType: e.target.value})}
          className="w-full px-4 py-3 bg-dark-500 border border-white/10 rounded-lg text-white focus:outline-none focus:border-gold-500 appearance-none">
          <option value="">Project Type</option>
          {conversionData.formProjectTypes.map((type) => <option key={type} value={type}>{type}</option>)}
        </select>
        <button type="submit" disabled={isSubmitting}
          className="w-full btn-premium py-4 text-lg font-bold flex items-center justify-center gap-2 disabled:opacity-70">
          {isSubmitting ? "Sending..." : <>{conversionData.ctaPrimary} <Send className="w-5 h-5" /></>}
        </button>
        {error && <p className="text-red-400 text-sm text-center">{error}</p>}
      </div>
      <p className="text-white/40 text-xs text-center mt-3">Free • No obligation • 24hr response</p>
    </motion.form>
  );
};

// ============================================
// NICHE LANDING PAGE COMPONENT
// ============================================
const NicheLandingPage = ({ nicheSlug }) => {
  const [openFaq, setOpenFaq] = useState(null);
  const niche = nicheData[nicheSlug];
  const conv = nicheConversionData[nicheSlug];
  
  if (!niche || !conv) return <div>Niche not found</div>;

  const phoneNumber = "(917) 709-0781";
  const bookingUrl = "https://outlook.office.com/book/TheGoodLeadNY@numericu.com/?ismsaljsauthenabled=true";

  return (
    <div className="bg-dark-500">
      <SEO title={`${niche.name} Websites Westchester County NY | The Good Lead`} description={niche.metaDescription} url={`/websites-for-${niche.slug}-westchester-county-ny`} />
      <Navigation />
      
      {/* ========== HERO ========== */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src={niche.heroImage} alt={niche.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-dark-500 via-dark-500/95 to-dark-500/80" />
        </div>
        
        <div className="container-premium relative z-10 py-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" animate="visible" variants={staggerContainer}>
              <motion.span variants={fadeInUp} className="inline-block px-4 py-2 bg-gold-500/20 text-gold-500 rounded-full text-sm font-medium mb-6">
                {niche.name} • Westchester County, NY
              </motion.span>
              
              {/* SHORT HEADLINE */}
              <motion.h1 variants={fadeInUp} className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-2 leading-none">
                {conv.heroHeadline}
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-2xl md:text-3xl text-gold-500 font-semibold mb-6">
                {conv.heroLocation}
              </motion.p>
              
              <motion.p variants={fadeInUp} className="text-lg text-white/70 mb-8 max-w-lg">
                {conv.heroSubline}
              </motion.p>
              
              <motion.div variants={fadeInUp} className="mb-8">
                <a href={`tel:${phoneNumber.replace(/[^0-9]/g, '')}`}
                  className="px-8 py-4 border-2 border-gold-500 text-gold-500 rounded-full font-semibold hover:bg-gold-500 hover:text-dark-500 transition-all inline-flex items-center gap-3">
                  <Phone className="w-5 h-5" /> Call Now: {phoneNumber}
                </a>
              </motion.div>
              
              <motion.div variants={fadeInUp} className="flex flex-wrap gap-6 text-sm text-white/50">
                {conv.trustIndicators.map((indicator, i) => (
                  <span key={i} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-gold-500" /> {indicator}
                  </span>
                ))}
              </motion.div>
            </motion.div>
            
            <div className="lg:pl-8">
              <LeadForm niche={niche} conversionData={conv} />
            </div>
          </div>
        </div>
      </section>

      {/* ========== PAIN SECTION + CTA ========== */}
      <section className="py-20 md:py-28 bg-dark-400">
        <div className="container-premium">
          <AnimatedSection className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-red-500/10 text-red-400 rounded-full text-sm font-medium mb-4">Sound Familiar?</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">{conv.painHeadline}</h2>
          </AnimatedSection>
          
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {niche.problems.map((p, i) => (
              <motion.div key={i} variants={fadeInUp} className="premium-card p-6 rounded-2xl border-l-4 border-red-500/50">
                <h3 className="text-lg font-semibold text-white mb-2">{p.title}</h3>
                <p className="text-white/50 text-sm">{p.desc}</p>
              </motion.div>
            ))}
          </motion.div>
          
          <CTAButtons conversionData={conv} />
        </div>
      </section>

      {/* ========== SOLUTION SECTION + CTA ========== */}
      <section className="relative">
        <div className="relative h-[40vh] overflow-hidden">
          <img src={niche.solutionImage} alt={`Solutions for ${niche.name}`} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-300 via-dark-500/50 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
            <div className="container-premium">
              <AnimatedSection>
                <span className="inline-block px-4 py-2 bg-gold-500/20 text-gold-500 rounded-full text-sm font-medium mb-3">The Solution</span>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">{conv.solutionHeadline}</h2>
              </AnimatedSection>
            </div>
          </div>
        </div>
        
        <div className="py-20 bg-dark-300">
          <div className="container-premium">
            <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
              {niche.solutions.map((s, i) => (
                <motion.div key={i} variants={fadeInUp} className="premium-card p-6 rounded-2xl">
                  <div className="w-10 h-10 bg-gold-500/10 rounded-lg flex items-center justify-center text-gold-500 mb-4">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{s.title}</h3>
                  <p className="text-white/50 text-sm">{s.desc}</p>
                </motion.div>
              ))}
            </motion.div>
            
            <CTAButtons conversionData={conv} />
          </div>
        </div>
      </section>

      {/* ========== PORTFOLIO SECTION + CTA ========== */}
      <section className="py-20 md:py-28 bg-dark-500">
        <div className="container-premium">
          <AnimatedSection className="text-center mb-8">
            <span className="inline-block px-4 py-2 bg-gold-500/10 text-gold-500 rounded-full text-sm font-medium mb-4">Our Work</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3">Our Latest Websites</h2>
            <p className="text-white/60 max-w-2xl mx-auto">Here are some of the websites we've recently built for businesses like yours. Each one is designed to convert visitors into customers.</p>
          </AnimatedSection>
          
          <AnimatedSection className="mb-12">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...portfolioItems.local, ...portfolioItems.other].map((item, i) => (
                <a key={i} href={item.url} target="_blank" rel="noopener noreferrer"
                  className="premium-card p-5 rounded-xl flex items-center justify-between group hover:border-gold-500/50 transition-all">
                  <div>
                    <span className="text-gold-500 text-xs font-medium">{item.category}</span>
                    <h4 className="text-white font-semibold group-hover:text-gold-500 transition-colors">{item.title}</h4>
                    <p className="text-white/50 text-sm">{item.desc}</p>
                  </div>
                  <ExternalLink className="w-5 h-5 text-white/30 group-hover:text-gold-500 flex-shrink-0" />
                </a>
              ))}
            </div>
          </AnimatedSection>
          
          <CTAButtons conversionData={conv} />
        </div>
      </section>

      {/* ========== PROCESS SECTION + CTA ========== */}
      <section className="py-20 md:py-28 bg-dark-400">
        <div className="container-premium">
          <AnimatedSection className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-gold-500/10 text-gold-500 rounded-full text-sm font-medium mb-4">Process</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">{conv.processHeadline}</h2>
          </AnimatedSection>
          
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-4 gap-5 mb-12">
            {(niche.process || [
              { num: "1", title: "Discovery", desc: "Quick call to understand your goals" },
              { num: "2", title: "Design", desc: "Custom website built for your business" },
              { num: "3", title: "Launch", desc: "Go live with everything set up" },
              { num: "4", title: "Results", desc: `Start getting ${conv.outcome}` }
            ]).map((step, i) => (
              <motion.div key={i} variants={fadeInUp} className="premium-card p-5 rounded-2xl text-center">
                <div className="w-14 h-14 bg-gold-500 rounded-xl flex items-center justify-center mx-auto mb-4 text-dark-500 font-bold text-xl">{step.num}</div>
                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-white/50 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>
          
          <CTAButtons conversionData={conv} />
        </div>
      </section>

      {/* ========== PRICING SECTION + CTA ========== */}
      <section className="py-20 md:py-28 bg-dark-300">
        <div className="container-premium">
          <AnimatedSection className="max-w-3xl mx-auto premium-card p-8 md:p-12 rounded-3xl text-center">
            <span className="inline-block px-4 py-2 bg-gold-500/10 text-gold-500 rounded-full text-sm font-medium mb-4">Pricing</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">{conv.pricingHeadline}</h2>
            <div className="text-5xl md:text-6xl font-bold text-gold-500 mb-3">Starting at {niche.pricing}</div>
            <p className="text-white/60 mb-8">{niche.pricingNote}</p>
            <CTAButtons conversionData={conv} />
          </AnimatedSection>
        </div>
      </section>

      {/* ========== WHY US SECTION + CTA ========== */}
      <section className="py-20 md:py-28 bg-dark-500">
        <div className="container-premium">
          <AnimatedSection className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-gold-500/10 text-gold-500 rounded-full text-sm font-medium mb-4">Why Us</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">{conv.whyUsHeadline}</h2>
          </AnimatedSection>
          
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {(niche.whyUs || [
              { title: "Local Westchester Team", desc: "We're here and understand your market" },
              { title: `${niche.name} Experience`, desc: "We've built successful sites for your industry" },
              { title: "Results Focus", desc: `Every element designed to get you ${conv.outcome}` },
              { title: "Direct Access", desc: "Work directly with us—no runaround" },
              { title: "Fast Turnaround", desc: "Most sites launch in 2-4 weeks" },
              { title: "Ongoing Support", desc: "We're here after launch to help you succeed" }
            ]).map((item, i) => (
              <motion.div key={i} variants={fadeInUp} className="premium-card p-6 rounded-2xl">
                <div className="w-10 h-10 bg-gold-500/10 rounded-lg flex items-center justify-center text-gold-500 mb-4">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-white/50 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
          
          <CTAButtons conversionData={conv} />
        </div>
      </section>

      {/* ========== TESTIMONIALS + CTA ========== */}
      <section className="py-20 md:py-28 bg-dark-400">
        <div className="container-premium">
          <AnimatedSection className="text-center mb-12">
            <span className="inline-block px-4 py-2 bg-gold-500/10 text-gold-500 rounded-full text-sm font-medium mb-4">Results</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">{conv.testimonialsHeadline}</h2>
          </AnimatedSection>
          
          <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-3 gap-5 mb-12">
            {niche.testimonials.map((t, i) => (
              <motion.div key={i} variants={fadeInUp} className="premium-card p-6 rounded-2xl">
                <div className="flex gap-1 text-gold-500 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-white/70 mb-4 italic">"{t.quote}"</p>
                <div>
                  <div className="font-semibold text-white">{t.name}</div>
                  <div className="text-white/50 text-sm">{t.business}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          <CTAButtons conversionData={conv} />
        </div>
      </section>

      {/* ========== FAQ + CTA ========== */}
      <section className="py-20 md:py-28 bg-dark-300">
        <div className="container-premium">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <AnimatedSection>
              <span className="inline-block px-4 py-2 bg-gold-500/10 text-gold-500 rounded-full text-sm font-medium mb-4">FAQs</span>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{conv.faqHeadline}</h2>
              <p className="text-white/60 mb-6">Quick answers for {niche.name.toLowerCase()} in Westchester County.</p>
              <a href={`tel:${phoneNumber.replace(/[^0-9]/g, '')}`} className="inline-flex items-center gap-2 text-gold-500 font-medium">
                <Phone className="w-5 h-5" /> {phoneNumber}
              </a>
            </AnimatedSection>
            
            <div className="space-y-3">
              {niche.faqs.map((faq, i) => (
                <div key={i} className="premium-card rounded-xl overflow-hidden">
                  <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full p-5 text-left flex items-center justify-between gap-4">
                    <h3 className="text-white font-medium">{faq.q}</h3>
                    <motion.div animate={{ rotate: openFaq === i ? 180 : 0 }} className="w-8 h-8 bg-gold-500/10 rounded-full flex items-center justify-center text-gold-500">
                      <ChevronDown className="w-5 h-5" />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {openFaq === i && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                        <div className="px-5 pb-5 text-white/60">{faq.a}</div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-12">
            <CTAButtons conversionData={conv} />
          </div>
        </div>
      </section>

      {/* ========== FINAL CTA ========== */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gold-500/10 via-dark-500 to-gold-500/10" />
        <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }} transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold-500/20 rounded-full blur-3xl" />
        
        <div className="container-premium relative z-10">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">{conv.finalHeadline}</h2>
            <p className="text-white/60 text-lg mb-8">Ready to grow? Let's build a website that works for you.</p>
            <CTAButtons conversionData={conv} size="large" />
          </AnimatedSection>
        </div>
      </section>

      {/* ========== SERVICE AREAS ========== */}
      <section className="py-16 md:py-20 bg-dark-400 border-t border-white/5">
        <div className="container-premium">
          <AnimatedSection className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Serving {niche.name} Across Westchester County
            </h2>
            <div className="flex flex-wrap justify-center gap-x-2 gap-y-1 text-white/50 text-sm md:text-base">
              {["Yonkers", "New Rochelle", "Mount Vernon", "White Plains", "Scarsdale", "Mamaroneck", "Port Chester", "Tarrytown", "Ossining", "Peekskill", "Rye", "Harrison", "Pelham", "Eastchester", "Greenburgh", "Yorktown", "Cortlandt", "Mount Pleasant", "New Castle", "Somers"].map((city, i, arr) => (
                <span key={city}>
                  {city}{i < arr.length - 1 && <span className="text-gold-500 mx-1">&middot;</span>}
                </span>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

// Export individual niche pages
export const ContractorsLandingPage = () => <NicheLandingPage nicheSlug="contractors" />;
export const RestaurantsLandingPage = () => <NicheLandingPage nicheSlug="restaurants" />;
export const MedicalLandingPage = () => <NicheLandingPage nicheSlug="medical" />;
export const LawyersLandingPage = () => <NicheLandingPage nicheSlug="lawyers" />;
export const LocalBusinessesLandingPage = () => <NicheLandingPage nicheSlug="local-businesses" />;
export const EcommerceLandingPage = () => <NicheLandingPage nicheSlug="ecommerce" />;

export default NicheLandingPage;
