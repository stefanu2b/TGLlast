import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Globe, Users, Search, Palette, Mail, Code, Check, ExternalLink } from "lucide-react";
import { Navigation, Footer, AnimatedSection, fadeInUp, staggerContainer } from "../App";
import SEO from "../components/SEO";

// ============================================
// ALL SERVICES FOR NAVIGATION
// ============================================
const allServices = [
  { slug: "web-design", title: "Web Design", icon: <Globe className="w-5 h-5" />, url: "/website-in-westchester-county-ny" },
  { slug: "seo", title: "SEO & GEO", icon: <Search className="w-5 h-5" />, url: "/search-engine-optimization-seo-in-westchester-county-ny" },
  { slug: "social-media", title: "Social Media", icon: <Users className="w-5 h-5" />, url: "/social-media-manager-in-westchester-county-ny" },
  { slug: "branding", title: "Branding", icon: <Palette className="w-5 h-5" />, url: "/logo-design-and-branding-in-westchester-county-ny" },
  { slug: "email-marketing", title: "Email Marketing", icon: <Mail className="w-5 h-5" />, url: "/email-marketing-in-westchester-county-ny" },
  { slug: "custom-software", title: "Custom Software", icon: <Code className="w-5 h-5" />, url: "/custom-software-development-in-westchester-county-ny" },
];

// ============================================
// SERVICE NAVIGATION COMPONENT
// ============================================
const ServiceNavigation = ({ currentSlug }) => {
  const currentIndex = allServices.findIndex(s => s.slug === currentSlug);
  const prevService = currentIndex > 0 ? allServices[currentIndex - 1] : allServices[allServices.length - 1];
  const nextService = currentIndex < allServices.length - 1 ? allServices[currentIndex + 1] : allServices[0];

  return (
    <div className="border-t border-b border-white/10 py-4 mb-12">
      <div className="container-premium">
        <div className="flex items-center justify-between">
          <Link 
            to={prevService.url}
            className="flex items-center gap-2 text-white/50 hover:text-gold-500 transition-colors group"
          >
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="hidden sm:inline">{prevService.title}</span>
          </Link>
          
          <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar">
            {allServices.map((service) => (
              <Link
                key={service.slug}
                to={service.url}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                  service.slug === currentSlug
                    ? 'bg-gold-500 text-dark-500'
                    : 'bg-dark-300 text-white/60 hover:text-white hover:bg-dark-100'
                }`}
              >
                {service.title}
              </Link>
            ))}
          </div>
          
          <Link 
            to={nextService.url}
            className="flex items-center gap-2 text-white/50 hover:text-gold-500 transition-colors group"
          >
            <span className="hidden sm:inline">{nextService.title}</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
};

// ============================================
// SERVICE PAGE DATA - COMPREHENSIVE CONTENT
// ============================================
const servicePageData = {
  "web-design": {
    title: "Web Design & Development",
    subtitle: "Websites That Work as Hard as You Do",
    description: "Every business is unique. That's why we don't believe in one-size-fits-all templates. Whether you need a simple showcase site to establish your online presence, a full-featured e-commerce platform to sell your products worldwide, or a custom booking system to manage appointments—we build it from scratch, tailored to your exact needs.",
    icon: <Globe className="w-12 h-12" />,
    heroImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
    sections: [
      {
        title: "Showcase & Corporate Websites",
        subtitle: "Your Digital Storefront",
        description: "A showcase website is often the first impression potential customers have of your business. We create professional, compelling websites that tell your story and convert visitors into leads.",
        image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1600&q=80",
        content: [
          {
            heading: "Professional Services",
            text: "Law firms, accounting practices, consulting agencies, medical offices, dental clinics, real estate agents, insurance brokers, financial advisors, architects, engineers—we understand the unique needs of professional services. Your website needs to convey trust, expertise, and credibility while making it easy for potential clients to contact you or schedule consultations."
          },
          {
            heading: "Local Businesses",
            text: "Restaurants, cafés, bakeries, salons, spas, gyms, auto repair shops, plumbers, electricians, landscapers, cleaning services—local businesses need websites that show up in local searches and make it dead simple for customers to find your hours, location, services, and contact information. We optimize for Google Maps and local SEO from day one."
          },
          {
            heading: "Creative & Personal Brands",
            text: "Photographers, artists, musicians, writers, coaches, consultants, speakers, influencers—your portfolio and personal brand need a website that showcases your work beautifully while reflecting your unique personality. We build stunning galleries, integrate social feeds, and create experiences that help you stand out."
          },
          {
            heading: "Non-Profits & Organizations",
            text: "Charities, foundations, associations, clubs, churches, schools—non-profit organizations need websites that communicate their mission, engage donors, recruit volunteers, and keep members informed. We build sites with donation integrations, event calendars, member portals, and newsletter signups."
          }
        ]
      },
      {
        title: "E-Commerce Solutions",
        subtitle: "Sell Online, 24/7",
        description: "From boutique shops to large-scale retailers, we build online stores that look great and actually convert. Every e-commerce site we build is optimized for user experience, mobile shopping, and search engines.",
        image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
        content: [
          {
            heading: "Retail & Fashion",
            text: "Clothing boutiques, jewelry stores, shoe shops, accessories brands—fashion e-commerce requires beautiful product photography, intuitive size guides, easy returns information, and a seamless checkout. We build stores on Shopify, WooCommerce, or custom platforms depending on your needs and budget."
          },
          {
            heading: "Food & Beverage",
            text: "Specialty food shops, wineries, breweries, coffee roasters, bakeries offering shipping—food e-commerce has unique requirements: freshness guarantees, shipping restrictions, subscription options, gift packaging. We handle the complexity so you can focus on your products."
          },
          {
            heading: "Health & Beauty",
            text: "Skincare brands, cosmetics, supplements, wellness products—this category requires detailed ingredient lists, usage instructions, customer reviews, and often subscription/auto-ship options. We build stores that educate customers and build trust."
          },
          {
            heading: "Home & Lifestyle",
            text: "Furniture, home décor, kitchenware, garden supplies, pet products—large catalogs need smart filtering, room visualizers, and clear shipping/assembly information. We create experiences that help customers find exactly what they need."
          },
          {
            heading: "B2B & Wholesale",
            text: "Manufacturers, distributors, wholesalers—B2B e-commerce requires customer-specific pricing, bulk ordering, account management, quote requests, and often integration with ERP systems. We build platforms that streamline your sales process."
          }
        ]
      },
      {
        title: "Booking & Reservation Systems",
        subtitle: "Fill Your Calendar Automatically",
        description: "If your business runs on appointments, reservations, or bookings, you need a website that lets customers self-serve. We build custom booking systems that integrate with your calendar and reduce no-shows.",
        image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1600&q=80",
        content: [
          {
            heading: "Hospitality & Travel",
            text: "Hotels, B&Bs, vacation rentals, tour operators, travel agencies—hospitality businesses need real-time availability, dynamic pricing, package deals, and integration with channel managers. We build booking engines that compete with the big platforms while keeping your margins intact."
          },
          {
            heading: "Health & Wellness",
            text: "Medical practices, dental offices, therapists, chiropractors, spas, massage therapists, personal trainers, yoga studios—appointment-based businesses need online scheduling that syncs with staff calendars, sends reminders, handles cancellations, and collects intake forms."
          },
          {
            heading: "Services & Consultations",
            text: "Consultants, coaches, tutors, photographers, videographers, home services—service providers need to show availability, collect project details, accept deposits, and manage their schedule efficiently. We build booking flows that qualify leads and reduce back-and-forth."
          },
          {
            heading: "Events & Entertainment",
            text: "Event venues, theaters, cinemas, escape rooms, activity centers, classes and workshops—ticketing and reservation systems with seat selection, capacity management, group bookings, and promotional codes. We handle the complexity of event management."
          }
        ]
      },
      {
        title: "Web Applications & Portals",
        subtitle: "Beyond Traditional Websites",
        description: "Sometimes you need more than a website—you need a web application. Client portals, member areas, dashboards, internal tools. We build custom web apps that solve specific business problems.",
        content: [
          {
            heading: "Client Portals",
            text: "Give your clients a secure space to view project status, access documents, approve work, make payments, and communicate with your team. Law firms, agencies, contractors, and professional services firms use client portals to improve communication and reduce support requests."
          },
          {
            heading: "Member Areas",
            text: "Associations, clubs, subscription businesses, online courses—member-only content, community forums, resource libraries, certification tracking, and member directories. We build engaged communities that retain members long-term."
          },
          {
            heading: "Internal Tools & Dashboards",
            text: "Custom dashboards to track KPIs, internal tools to manage operations, reporting systems that pull data from multiple sources. When off-the-shelf software doesn't fit, we build exactly what you need."
          }
        ]
      }
    ],
    faqs: [
      { question: "How much does a website cost?", answer: "It depends entirely on what you need. A simple 5-page showcase site might run $3,000-$8,000. A custom e-commerce store with inventory management could be $10,000-$30,000. Complex web applications start around $25,000 and go up from there. We'll give you an honest quote after understanding your requirements." },
      { question: "How long does it take to build a website?", answer: "A straightforward showcase site typically takes 4-8 weeks from kickoff to launch. E-commerce sites usually run 8-12 weeks. Custom web applications can take 3-6 months depending on complexity. We'll provide a realistic timeline during our initial consultation." },
      { question: "Will I be able to update the website myself?", answer: "Absolutely. We build every site with a user-friendly content management system (CMS) and provide training so you can update text, images, blog posts, and products without needing a developer. For more complex changes, we offer ongoing support packages." },
      { question: "Do you provide hosting and maintenance?", answer: "Yes. We offer managed hosting packages that include security updates, daily backups, uptime monitoring, and technical support. You can also choose to host elsewhere if you prefer—we'll set everything up and hand it over." },
      { question: "What if I already have a website that needs work?", answer: "We can help with that too. Whether you need a complete redesign, performance optimization, new features, or just ongoing maintenance, we're happy to work with existing sites. We'll audit what you have and recommend the best path forward." }
    ],
    technologies: ["WordPress", "Shopify", "WooCommerce", "Webflow", "React", "Next.js", "Custom PHP", "Node.js"]
  },

  "seo": {
    title: "SEO & GEO Services",
    subtitle: "Get Found Where Your Customers Are Looking",
    description: "Search is evolving. Google is still essential, but now your customers are also asking ChatGPT, searching on Perplexity, and getting answers from AI assistants. We optimize your presence across traditional search engines AND the new wave of AI-powered search tools—a discipline we call GEO (Generative Engine Optimization).",
    icon: <Search className="w-12 h-12" />,
    heroImage: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=1200&q=80",
    sections: [
      {
        title: "Traditional Search Engine Optimization",
        subtitle: "The Foundation of Online Visibility",
        description: "SEO isn't dead—it's more important than ever. We help businesses rank higher on Google, Bing, and other search engines through proven, white-hat techniques that stand the test of time.",
        image: "https://images.unsplash.com/photo-1571721795195-a2ca2d3370a9?w=1600&q=80",
        content: [
          {
            heading: "Technical SEO Audit & Fixes",
            text: "Before we optimize content, we fix what's broken. Site speed issues, mobile usability problems, crawl errors, duplicate content, broken links, missing meta tags, improper redirects, schema markup—we audit your entire site and fix the technical issues holding you back. Think of it as tuning up your engine before a race."
          },
          {
            heading: "Keyword Research & Content Strategy",
            text: "What are your customers actually searching for? We dig deep into search data to find the keywords that matter—not just high-volume terms, but the specific phrases that indicate purchase intent. Then we develop content strategies that build topical authority and capture traffic at every stage of the buyer journey."
          },
          {
            heading: "On-Page Optimization",
            text: "Title tags, meta descriptions, header structure, internal linking, image optimization, content quality—we optimize every page on your site to clearly communicate what it's about to both search engines and human visitors. No keyword stuffing, just clear, helpful content that ranks."
          },
          {
            heading: "Link Building & Digital PR",
            text: "Backlinks remain one of Google's top ranking factors. We earn high-quality links through genuine outreach: guest posting on relevant industry sites, digital PR campaigns that get you featured in publications, creating linkable assets that naturally attract references. No spammy tactics, just legitimate authority building."
          }
        ]
      },
      {
        title: "Local SEO",
        subtitle: "Dominate Your Geographic Market",
        description: "For businesses serving specific geographic areas, local SEO is essential. We help you show up in the Google Map Pack, attract nearby customers, and outrank local competitors.",
        content: [
          {
            heading: "Google Business Profile Optimization",
            text: "Your Google Business Profile is often the first thing potential customers see. We optimize every element: accurate business information, compelling descriptions, high-quality photos, regular posts, Q&A management, and review response strategies. A well-optimized GBP can drive significant traffic before anyone even visits your website."
          },
          {
            heading: "Local Citations & Directory Management",
            text: "Consistent business information across the web builds trust with Google. We audit and correct your listings on Yelp, Yellow Pages, industry directories, and hundreds of other citation sources. We also identify opportunities to get listed in local business associations and chambers of commerce."
          },
          {
            heading: "Review Generation & Reputation Management",
            text: "Reviews directly impact local rankings and customer decisions. We implement ethical review generation strategies that encourage satisfied customers to share their experiences. We also help you respond to reviews—both positive and negative—in ways that demonstrate your commitment to customer service."
          },
          {
            heading: "Local Content & Landing Pages",
            text: "If you serve multiple locations, you need dedicated landing pages for each area. We create locally-relevant content that targets geographic keywords while avoiding duplicate content issues. Neighborhood guides, local event coverage, community involvement—content that resonates with local audiences."
          }
        ]
      },
      {
        title: "GEO: Generative Engine Optimization",
        subtitle: "The Future of Search is AI",
        description: "When someone asks ChatGPT, Perplexity, Claude, or Google's AI Overview for a recommendation, will your business be mentioned? GEO is the emerging discipline of optimizing your online presence to be cited by AI-powered search and assistant tools.",
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1600&q=80",
        content: [
          {
            heading: "Understanding AI Search",
            text: "AI assistants don't just return links—they synthesize information and provide direct answers. They cite sources they consider authoritative. Getting cited by AI tools requires a different approach than traditional SEO: you need to be seen as a definitive, trustworthy source of information in your field."
          },
          {
            heading: "Authority & E-E-A-T Signals",
            text: "Experience, Expertise, Authoritativeness, and Trustworthiness—these signals matter even more for AI citation. We help you build author profiles, earn brand mentions, secure industry recognition, and create the kind of comprehensive, factual content that AI systems trust and cite."
          },
          {
            heading: "Structured Content for AI",
            text: "AI systems prefer well-structured content with clear headings, direct answers to common questions, factual accuracy, and proper citations. We optimize your content structure to be easily understood and cited by AI—think FAQ sections, clear definitions, step-by-step guides, and data-backed claims."
          },
          {
            heading: "Multi-Platform Presence",
            text: "AI systems pull from various sources: Wikipedia, Reddit, industry publications, review sites, social media, podcasts. We help you build presence across the platforms that AI systems reference, ensuring your brand is part of the conversation wherever it's happening."
          }
        ]
      },
      {
        title: "Ongoing SEO Management",
        subtitle: "SEO is a Marathon, Not a Sprint",
        description: "Search engines constantly evolve, competitors don't stand still, and your business needs change. We provide ongoing SEO management to maintain and improve your rankings over time.",
        content: [
          {
            heading: "Monthly Reporting & Analysis",
            text: "We track rankings, organic traffic, conversions, and other key metrics. Monthly reports show what's working, what's not, and where we're focusing our efforts. No vanity metrics—just the numbers that matter to your business."
          },
          {
            heading: "Continuous Optimization",
            text: "SEO isn't a set-it-and-forget-it service. We continuously optimize existing content, create new content targeting emerging opportunities, build links, and adapt to algorithm changes. Our goal is steady, sustainable growth in organic traffic and leads."
          },
          {
            heading: "Competitive Monitoring",
            text: "We keep an eye on what your competitors are doing—their content strategies, link building efforts, and ranking changes. When opportunities arise or threats emerge, we adapt your strategy accordingly."
          }
        ]
      },
      {
        title: "Multilingual & International SEO",
        subtitle: "Expand Your Global Reach",
        description: "Ready to reach customers in other countries or serve multilingual communities? International SEO requires specialized expertise—from technical hreflang implementation to culturally-adapted content strategies.",
        image: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=800&q=80",
        content: [
          {
            heading: "Hreflang & Technical Setup",
            text: "International SEO starts with proper technical foundations. We implement hreflang tags correctly, set up country-specific domains or subdirectories, configure Google Search Console for multiple regions, and ensure search engines understand which content to show to which audience. Getting this wrong can cause duplicate content issues and confused rankings."
          },
          {
            heading: "Multilingual Keyword Research",
            text: "Direct translation doesn't work for keywords. We conduct native-speaker keyword research in each target language, understanding that search behavior varies dramatically across cultures. What Americans search for isn't just translated by Europeans or Latin Americans—they search differently. We find the terms your actual target audience uses."
          },
          {
            heading: "Localized Content Strategy",
            text: "Effective international content goes beyond translation. We help you adapt messaging for cultural relevance, address market-specific concerns, and create content that resonates with local audiences. This includes adapting examples, references, currencies, measurements, and even imagery to feel native to each market."
          },
          {
            heading: "Regional Link Building",
            text: "Authority in one country doesn't automatically transfer to another. We build region-specific backlink profiles through outreach to local publications, industry sites, and relevant directories in each target market. Local links signal relevance to search engines and build trust with regional audiences."
          }
        ]
      }
    ],
    faqs: [
      { question: "How long does SEO take to show results?", answer: "Honest answer: it depends on your starting point and competition. Some sites see improvements within 2-3 months, but significant results typically take 6-12 months. SEO is a long-term investment, but unlike paid ads, the results compound over time and don't disappear when you stop paying." },
      { question: "Can you guarantee first page rankings?", answer: "No—and you should run from anyone who makes that promise. We can guarantee our best effort, ethical practices, and transparent reporting. Our track record speaks for itself, but search algorithms aren't something any agency can control." },
      { question: "What's the difference between SEO and GEO?", answer: "SEO focuses on ranking in traditional search engine results (Google, Bing). GEO focuses on getting your business cited and mentioned by AI-powered tools like ChatGPT, Perplexity, and Google's AI features. Both are increasingly important as search behavior evolves." },
      { question: "Do you do paid search (PPC) too?", answer: "We focus on organic strategies—SEO and GEO. For paid search advertising, we can recommend trusted partners or work alongside your existing PPC team to ensure organic and paid efforts complement each other." },
      { question: "How do you measure success?", answer: "We track organic traffic, keyword rankings, click-through rates, and most importantly, conversions and revenue attributed to organic search. We set up proper tracking so you can see exactly what SEO is contributing to your bottom line." },
      { question: "Do you offer multilingual SEO services?", answer: "Yes. We help businesses expand internationally with proper hreflang implementation, native-speaker keyword research, localized content strategies, and regional link building. International SEO is complex, but essential for businesses targeting multiple countries or language groups." }
    ]
  },

  "social-media": {
    title: "Social Media Management",
    subtitle: "Build a Community, Not Just a Following",
    description: "Social media isn't about posting pretty pictures and hoping for likes. It's about building genuine connections with your audience, providing value, and turning followers into customers. We manage your social presence so you can focus on running your business.",
    icon: <Users className="w-12 h-12" />,
    heroImage: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&q=80",
    sections: [
      {
        title: "Content Creation & Strategy",
        subtitle: "Content That Connects",
        description: "Great social media starts with great content. We develop content strategies tailored to your brand, audience, and business goals—then execute consistently, month after month.",
        image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=1600&q=80",
        content: [
          {
            heading: "Content Calendar Development",
            text: "Random posting doesn't work. We create comprehensive content calendars that align with your business goals, seasonal trends, industry events, and audience interests. Every post has a purpose—whether it's building awareness, driving engagement, or generating leads."
          },
          {
            heading: "Visual Content Creation",
            text: "Graphics, photos, carousels, infographics—we create scroll-stopping visual content that reflects your brand. Our designers work within your brand guidelines to produce professional, consistent visuals that stand out in crowded feeds."
          },
          {
            heading: "Video & Reels Production",
            text: "Video content consistently outperforms static posts. We create short-form videos, Reels, TikToks, and Stories that capture attention and drive engagement. From concept to editing, we handle production so you don't have to become a video creator yourself."
          },
          {
            heading: "Copywriting & Captions",
            text: "The right words make all the difference. We write captions that hook readers, tell stories, spark conversations, and include clear calls-to-action. Every piece of copy is written in your brand voice and optimized for each platform."
          }
        ]
      },
      {
        title: "Platform Management",
        subtitle: "Where Your Audience Lives",
        description: "Different platforms serve different purposes. We help you identify where your audience actually spends time and build strong presences on the platforms that matter for your business.",
        content: [
          {
            heading: "Instagram & Facebook",
            text: "Still the core platforms for most businesses. We manage your profiles, create platform-optimized content, engage with your community, and leverage features like Stories, Reels, and Shopping to drive results. Regular posting, community management, and performance optimization."
          },
          {
            heading: "LinkedIn",
            text: "Essential for B2B businesses and professional services. We develop thought leadership content, engage with industry conversations, build your network, and generate leads through strategic content and outreach. Company pages and personal brand building."
          },
          {
            heading: "TikTok",
            text: "Not just for kids anymore. If your audience includes anyone under 40, TikTok deserves serious consideration. We create authentic, trend-aware content that resonates with TikTok's unique culture while still serving your business objectives."
          },
          {
            heading: "YouTube",
            text: "The second-largest search engine. For businesses ready to invest in video, YouTube offers incredible reach and longevity. We handle channel setup, content strategy, video optimization, and community management."
          }
        ]
      },
      {
        title: "Community Management",
        subtitle: "Engagement That Builds Relationships",
        description: "Social media is a conversation, not a broadcast. We actively manage your community—responding to comments, answering questions, and building relationships that turn followers into advocates.",
        content: [
          {
            heading: "Daily Monitoring & Response",
            text: "We monitor your accounts daily, responding to comments and messages promptly. Quick, helpful responses show your audience that there's a real human behind the brand who cares about their questions and concerns."
          },
          {
            heading: "Proactive Engagement",
            text: "Great community management isn't just reactive. We proactively engage with your audience—commenting on their posts, participating in relevant conversations, and building genuine connections that extend your reach organically."
          },
          {
            heading: "Review & Reputation Management",
            text: "Reviews on Facebook and Google impact your business. We help you respond to reviews professionally—thanking happy customers and addressing concerns from unhappy ones in ways that demonstrate your commitment to service."
          },
          {
            heading: "Crisis Management",
            text: "Sometimes things go wrong. Negative comments, PR issues, customer complaints that blow up. We have protocols in place to handle social media crises quickly and professionally, protecting your brand reputation."
          }
        ]
      },
      {
        title: "Analytics & Optimization",
        subtitle: "Data-Driven Decisions",
        description: "We don't just post and hope. We track performance, analyze what's working, and continuously optimize your social strategy based on real data.",
        content: [
          {
            heading: "Monthly Performance Reports",
            text: "Clear, actionable reports showing follower growth, engagement rates, reach, and content performance. We highlight what's working, what's not, and what we're doing about it. No jargon, just insights you can understand."
          },
          {
            heading: "A/B Testing & Optimization",
            text: "We continuously test different content types, posting times, hashtag strategies, and messaging approaches. Data tells us what resonates with your specific audience, and we adapt accordingly."
          },
          {
            heading: "Competitive Analysis",
            text: "We keep an eye on what your competitors are doing on social—what's working for them, where they're falling short, and opportunities you can capitalize on. Staying informed helps us keep you ahead."
          }
        ]
      }
    ],
    faqs: [
      { question: "Which social platforms should my business be on?", answer: "It depends on your audience and business type. We'll analyze where your target customers spend time and recommend focusing on 2-3 platforms where you can build a strong presence, rather than spreading thin across everything." },
      { question: "How often will you post?", answer: "Posting frequency depends on the platform and your package. Typically, we post 3-5 times per week on primary platforms. Quality matters more than quantity—we'd rather post less great content than more mediocre content." },
      { question: "Do you create all the content?", answer: "Yes. Our team handles strategy, copywriting, graphic design, and video editing. We'll occasionally ask you for raw materials (photos, behind-the-scenes footage) or information, but the creative heavy lifting is on us." },
      { question: "How quickly will I see results?", answer: "Social media growth is gradual. You'll typically see engagement improvements within the first month, meaningful follower growth within 2-3 months, and business results (leads, sales) building over 3-6 months of consistent effort." },
      { question: "Can you run paid social ads too?", answer: "We focus on organic social management. For paid social advertising, we partner with specialized media buyers who can maximize your ad spend while our organic efforts complement and reinforce paid campaigns." }
    ]
  },

  "branding": {
    title: "Logo & Brand Identity",
    subtitle: "Make a Lasting Impression",
    description: "Your brand is more than a logo—it's the complete experience people have with your business. But the logo is where it starts. We create distinctive visual identities that capture your essence, differentiate you from competitors, and make a memorable impression every time someone encounters your brand.",
    icon: <Palette className="w-12 h-12" />,
    heroImage: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&q=80",
    sections: [
      {
        title: "Logo Design",
        subtitle: "The Face of Your Brand",
        description: "A great logo is simple, memorable, versatile, and timeless. We work through a thorough creative process to develop logos that represent your business perfectly.",
        image: "https://images.unsplash.com/photo-1626785774625-0b1c2c4eab67?w=1600&q=80",
        content: [
          {
            heading: "Discovery & Research",
            text: "Before we sketch anything, we need to understand your business, your audience, your competitors, and your aspirations. We dive deep into who you are and what makes you unique. This foundation ensures the creative work is strategically sound, not just aesthetically pleasing."
          },
          {
            heading: "Concept Development",
            text: "We explore multiple creative directions, presenting 3-5 distinct concepts that each approach your brand from a different angle. You'll see the thinking behind each option—not just what it looks like, but why it could work for your business."
          },
          {
            heading: "Refinement & Finalization",
            text: "Once you choose a direction, we refine it until it's perfect. Typography tweaks, proportion adjustments, color fine-tuning—the details matter. We iterate until you have a logo you're genuinely excited to put on everything."
          },
          {
            heading: "Complete File Package",
            text: "You receive your logo in every format you'll ever need: vector files for printing, web-optimized versions, different color variations (full color, black, white, single-color), and various layouts (horizontal, stacked, icon-only). Everything organized and ready to use."
          }
        ]
      },
      {
        title: "Brand Identity System",
        subtitle: "Beyond the Logo",
        description: "A logo alone isn't a brand. We develop comprehensive visual identity systems that ensure consistency across every touchpoint.",
        content: [
          {
            heading: "Color Palette",
            text: "Colors evoke emotions and create recognition. We develop primary and secondary color palettes with specific hex codes, RGB values, CMYK values, and Pantone matches—ensuring your colors look consistent whether they're on screen, in print, or on merchandise."
          },
          {
            heading: "Typography System",
            text: "Fonts carry personality. We select typefaces for headlines, body copy, and accents that work together harmoniously and reflect your brand's character. We specify sizing, weights, and usage guidelines so everything you produce looks intentional."
          },
          {
            heading: "Visual Elements",
            text: "Patterns, icons, photography style, illustration approach—these supporting elements create texture and depth in your visual identity. We develop a library of assets you can use across marketing materials."
          },
          {
            heading: "Brand Guidelines Document",
            text: "Everything documented in a clear, usable brand guide. How to use the logo (and how not to), color specifications, typography rules, voice and tone guidance—everything your team and vendors need to represent your brand correctly."
          }
        ]
      },
      {
        title: "Brand Collateral",
        subtitle: "Putting Your Brand to Work",
        description: "Once your identity is established, you need materials to use it. We design the essential pieces that help you make a professional impression.",
        content: [
          {
            heading: "Business Essentials",
            text: "Business cards, letterhead, envelopes, email signatures—the basics that every business needs. Professional, consistent, and aligned with your new identity."
          },
          {
            heading: "Marketing Materials",
            text: "Brochures, flyers, presentation templates, proposal templates, social media templates—the collateral you need to market your business effectively. Designed once, usable repeatedly."
          },
          {
            heading: "Signage & Environmental",
            text: "If you have a physical location: storefront signage, window graphics, interior signage, vehicle wraps. We design for the real world, not just the screen."
          },
          {
            heading: "Digital Assets",
            text: "Website graphics, social media profile images and covers, email headers, digital ad templates—everything you need to maintain consistency online."
          }
        ]
      },
      {
        title: "Rebranding",
        subtitle: "When It's Time for a Change",
        description: "Sometimes a brand that worked in the past no longer serves your business. We help established companies evolve their visual identity while preserving the equity they've built.",
        content: [
          {
            heading: "Brand Audit",
            text: "Before changing anything, we assess what's working and what isn't. What brand equity exists? What associations do customers have? What's holding you back? This analysis informs whether you need a refresh or a complete overhaul."
          },
          {
            heading: "Evolution vs. Revolution",
            text: "Sometimes brands need subtle modernization; sometimes they need complete reinvention. We'll recommend the right approach based on your situation—and help you communicate the change to stakeholders, employees, and customers."
          },
          {
            heading: "Transition Management",
            text: "Rebranding is a process, not an event. We help you plan the rollout: what changes first, how to handle existing materials, how to communicate with customers, and how to maintain consistency during the transition."
          }
        ]
      }
    ],
    faqs: [
      { question: "How much does logo design cost?", answer: "Our logo design packages start around $2,500 for startups and small businesses, and go up to $10,000+ for comprehensive brand identity systems. The investment depends on scope, complexity, and how much supporting collateral you need." },
      { question: "How long does the branding process take?", answer: "A logo design project typically takes 3-4 weeks. A complete brand identity system with guidelines and collateral usually runs 6-8 weeks. We can accommodate rush timelines when needed, though it may affect pricing." },
      { question: "How many logo concepts will I see?", answer: "We present 3-5 initial concepts, each representing a different creative direction. After you choose a direction, we refine that concept through 2-3 revision rounds until it's perfect." },
      { question: "Will I own the final logo?", answer: "Yes, completely. Once the project is complete and paid, you receive full ownership and copyright of all final designs. The files are yours to use forever, however you want." },
      { question: "What if I don't like any of the initial concepts?", answer: "It's rare, but it happens. If none of the initial directions resonate, we'll have a conversation to understand what's missing and develop additional concepts. Our goal is a logo you love—we'll work until we get there." }
    ]
  },

  "email-marketing": {
    title: "Email Marketing",
    subtitle: "Your Direct Line to Customers",
    description: "Email is the most direct way to reach your customers—no algorithm deciding who sees your message. We help you build and nurture your email list, create campaigns that actually get opened, and turn subscribers into loyal customers.",
    icon: <Mail className="w-12 h-12" />,
    heroImage: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=1200&q=80",
    sections: [
      {
        title: "Email List Building",
        subtitle: "Growing Your Most Valuable Asset",
        description: "Your email list is an asset you own—unlike social media followers who disappear if a platform changes its rules. We help you grow your list with subscribers who actually want to hear from you.",
        image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=1600&q=80",
        content: [
          {
            heading: "Lead Magnets & Opt-In Incentives",
            text: "People need a reason to give you their email address. We help you create compelling lead magnets—ebooks, checklists, discount codes, exclusive content, free tools—that provide real value and attract your ideal customers."
          },
          {
            heading: "Opt-In Forms & Landing Pages",
            text: "Strategic placement and compelling design matter. We create opt-in forms for your website—pop-ups, slide-ins, embedded forms—and dedicated landing pages optimized for conversion. The right offer, presented the right way, at the right time."
          },
          {
            heading: "List Hygiene & Management",
            text: "A healthy list beats a big list. We help you maintain list quality through proper segmentation, engagement-based cleaning, and re-engagement campaigns for inactive subscribers. Deliverability matters—clean lists mean more emails actually reaching inboxes."
          }
        ]
      },
      {
        title: "Newsletter Management",
        subtitle: "Consistent Communication That Adds Value",
        description: "Regular newsletters keep your brand top-of-mind without being pushy. We develop and execute newsletter strategies that your subscribers actually look forward to receiving.",
        content: [
          {
            heading: "Content Strategy & Planning",
            text: "What should you send and how often? We develop content calendars that balance promotional content with genuinely valuable information—industry insights, how-to guides, curated resources, behind-the-scenes glimpses. Value first, sales second."
          },
          {
            heading: "Design & Copywriting",
            text: "Beautiful emails that work. We design mobile-responsive templates that reflect your brand, and write copy that hooks readers from the subject line through the call-to-action. Every email is crafted to be opened, read, and acted upon."
          },
          {
            heading: "Scheduling & Deployment",
            text: "We handle the execution—scheduling emails for optimal timing, managing your email platform, monitoring deliverability, and troubleshooting any issues. You approve content; we handle the rest."
          }
        ]
      },
      {
        title: "Automated Email Sequences",
        subtitle: "The Right Message at the Right Time",
        description: "Automation lets you nurture relationships at scale. We build email sequences that work around the clock—welcoming new subscribers, recovering abandoned carts, re-engaging dormant customers.",
        content: [
          {
            heading: "Welcome Sequences",
            text: "First impressions matter. We create welcome sequences that introduce new subscribers to your brand, deliver any promised lead magnets, and guide them toward their first purchase or engagement. Setting the relationship up for success."
          },
          {
            heading: "Nurture Campaigns",
            text: "Not everyone is ready to buy immediately. Nurture sequences provide value over time—educational content, success stories, helpful resources—building trust until subscribers are ready to become customers."
          },
          {
            heading: "Abandoned Cart Recovery",
            text: "For e-commerce businesses, abandoned carts represent significant lost revenue. We build recovery sequences that remind shoppers what they left behind, address common objections, and include strategic incentives when appropriate."
          },
          {
            heading: "Re-Engagement Campaigns",
            text: "Inactive subscribers hurt your deliverability. We create re-engagement sequences that give dormant subscribers reasons to re-engage—or gracefully remove them from your list if they're truly gone."
          }
        ]
      },
      {
        title: "Campaign Optimization",
        subtitle: "Getting Better Over Time",
        description: "Email marketing isn't set-it-and-forget-it. We continuously analyze performance and optimize your campaigns based on real subscriber behavior.",
        content: [
          {
            heading: "A/B Testing",
            text: "Subject lines, send times, content formats, calls-to-action—we test variables systematically to learn what resonates with your specific audience. Every test teaches us something that improves future performance."
          },
          {
            heading: "Performance Analysis",
            text: "Open rates, click rates, conversions, unsubscribes—we track the metrics that matter and provide clear reporting on what's working and what needs attention. Data-driven decisions, not guesswork."
          },
          {
            heading: "Deliverability Monitoring",
            text: "Getting into the inbox is half the battle. We monitor deliverability metrics, maintain sender reputation, handle authentication (SPF, DKIM, DMARC), and address any issues that could land your emails in spam folders."
          }
        ]
      }
    ],
    faqs: [
      { question: "What email platform do you work with?", answer: "We work with most major platforms—Mailchimp, Klaviyo, ConvertKit, ActiveCampaign, HubSpot, Constant Contact, and others. We'll recommend the best fit for your needs or work with your existing platform." },
      { question: "How often should I email my list?", answer: "It depends on your audience and the value you're providing. Most businesses do well with 1-4 emails per month. We'll help you find the right frequency through testing and subscriber feedback." },
      { question: "Can you help if I'm starting from scratch?", answer: "Absolutely. We'll help you choose a platform, set up your account, create your first opt-in offers, and build your list from zero. Everyone starts somewhere." },
      { question: "What kind of results can I expect?", answer: "Results vary by industry and list quality. We focus on metrics that matter: improving open rates, click rates, and ultimately conversions and revenue. We'll set realistic benchmarks based on your starting point and industry standards." },
      { question: "Do you write all the emails?", answer: "Yes. Our copywriters create every subject line, preview text, and email body. You review and approve before anything sends—we want emails that sound like you, not like a generic marketing agency." }
    ]
  },

  "custom-software": {
    title: "Custom Software Development",
    subtitle: "Software Built Around Your Business",
    description: "When off-the-shelf software doesn't fit, custom development does. We build web applications, mobile apps, business systems, and integrations tailored to your exact needs—eliminating workarounds, automating manual processes, and giving you tools that actually help you work.",
    icon: <Code className="w-12 h-12" />,
    heroImage: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1200&q=80",
    sections: [
      {
        title: "Mobile App Development",
        subtitle: "Your Business in Every Pocket",
        description: "Reach customers wherever they are with native and cross-platform mobile applications for iOS and Android.",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
        content: [
          {
            heading: "Native iOS Apps",
            text: "Built specifically for iPhone and iPad using Swift and Apple's development frameworks. Native iOS apps offer the best performance, full access to device features (camera, GPS, push notifications, Apple Pay, HealthKit), and seamless integration with the Apple ecosystem. We handle the entire process from development through App Store submission and approval."
          },
          {
            heading: "Native Android Apps",
            text: "Developed for the full range of Android devices using Kotlin and Android Studio. We build apps that work beautifully across the Android ecosystem—phones, tablets, and other devices—with full access to Google Play Services, device hardware, and platform-specific features. Submitted and published on Google Play Store."
          },
          {
            heading: "Cross-Platform Development",
            text: "When budget matters and you need both iOS and Android, cross-platform frameworks like React Native or Flutter let us build once and deploy everywhere. You get apps on both platforms with most of the benefits of native development at a fraction of the cost and timeline."
          },
          {
            heading: "App Store Optimization",
            text: "Getting your app built is only half the battle—people need to find it. We optimize your App Store and Google Play listings with compelling descriptions, strategic keywords, professional screenshots, and preview videos that drive downloads."
          }
        ]
      },
      {
        title: "Custom Business Software",
        subtitle: "Stop Duct-Taping Your Operations",
        description: "If you're juggling multiple disconnected tools to run your business—a spreadsheet here, a separate app there, manual processes everywhere—custom software can bring it all together.",
        content: [
          {
            heading: "All-in-One Business Platforms",
            text: "We build unified systems that replace the patchwork of tools most businesses rely on. Imagine one platform that handles your customer database, project management, invoicing, scheduling, document storage, and reporting—all talking to each other, all designed around how you actually work."
          },
          {
            heading: "Industry-Specific Solutions",
            text: "Every industry has unique workflows. Property managers need tenant portals and maintenance tracking. Construction companies need bid management and project costing. Healthcare practices need HIPAA-compliant patient management. We build software that understands your industry."
          },
          {
            heading: "Workflow Automation",
            text: "Those repetitive tasks eating up your team's time? We automate them. Data entry, report generation, notification sending, approval workflows, status updates—we identify the manual work slowing you down and build systems that handle it automatically."
          },
          {
            heading: "Legacy System Modernization",
            text: "Stuck with outdated software that's critical to your operations? We help you modernize—whether that means rebuilding from scratch with modern technology, creating bridges to newer systems, or gradually migrating functionality to a better platform."
          }
        ]
      },
      {
        title: "Web Applications",
        subtitle: "Powerful Tools in the Browser",
        description: "Not everything needs to be a mobile app. Web applications deliver powerful functionality through any browser, on any device, with no installation required.",
        content: [
          {
            heading: "Customer-Facing Portals",
            text: "Give your customers a dedicated space to interact with your business. Order tracking, account management, support ticket submission, document access, payment history—self-service portals reduce support burden while improving customer satisfaction."
          },
          {
            heading: "Internal Tools & Dashboards",
            text: "Custom internal tools that make your team more efficient. Dashboards that visualize your key metrics in real-time. Admin panels that let non-technical staff manage content and data. Reporting tools that pull from multiple sources and generate insights automatically."
          },
          {
            heading: "SaaS Product Development",
            text: "Have an idea for a software product? We help entrepreneurs and businesses build and launch software-as-a-service products—from MVP to market. Technical architecture, development, deployment, and ongoing iteration."
          }
        ]
      },
      {
        title: "Integrations & APIs",
        subtitle: "Making Your Systems Talk",
        description: "Your tools should work together. We build integrations that connect your software systems, eliminating duplicate data entry and enabling automated workflows.",
        content: [
          {
            heading: "System Integrations",
            text: "Connect your CRM to your accounting software. Sync your e-commerce platform with your inventory system. Link your marketing tools to your customer database. We build integrations that keep data consistent across all your systems."
          },
          {
            heading: "API Development",
            text: "Need to let other systems access your data? We design and build robust APIs that enable secure, controlled access to your software—whether for internal use, partner integrations, or public developer access."
          },
          {
            heading: "Third-Party API Integration",
            text: "Leverage the power of external services. Payment processing (Stripe, PayPal), shipping (FedEx, UPS), communication (Twilio, SendGrid), storage (AWS, Google Cloud), and countless other APIs—we integrate whatever services your application needs."
          }
        ]
      },
      {
        title: "Ongoing Support & Maintenance",
        subtitle: "We Don't Disappear After Launch",
        description: "Software needs ongoing care. We provide maintenance and support to keep your applications secure, performant, and evolving with your business.",
        content: [
          {
            heading: "Bug Fixes & Updates",
            text: "Issues happen. When they do, we're responsive. Regular updates keep your software compatible with evolving browsers, operating systems, and third-party services."
          },
          {
            heading: "Security & Performance",
            text: "Security patches, performance optimization, monitoring, and alerts. We keep your software running smoothly and protect it from vulnerabilities."
          },
          {
            heading: "Feature Development",
            text: "Your business evolves, and your software should too. We're here to add new features, adapt to changing requirements, and keep your software serving your needs as they grow."
          }
        ]
      }
    ],
    faqs: [
      { question: "How much does custom software cost?", answer: "It varies enormously based on scope. Simple web applications might start around $15,000-$30,000. Full-featured mobile apps typically run $40,000-$150,000+. Complex enterprise systems can exceed $200,000. We provide detailed estimates after understanding your requirements." },
      { question: "How long does development take?", answer: "A simple MVP might take 2-3 months. Full-featured applications typically run 4-8 months. Complex systems can take 12+ months. We use agile methodologies with regular deliverables, so you see progress throughout." },
      { question: "Will I own the code?", answer: "Yes, completely. All code we write for you is your property. You receive full source code access and can take it to another developer if you ever choose to—though we hope you won't want to." },
      { question: "What technologies do you use?", answer: "Our stack includes React, React Native, Node.js, Python, PostgreSQL, MongoDB, AWS, and more. We choose technologies based on your specific requirements, scalability needs, and long-term maintainability—not just what's trendy." },
      { question: "Can you work with our existing team?", answer: "Absolutely. We regularly collaborate with in-house developers, augmenting teams with specialized skills or additional capacity. We adapt to your workflows and tools." }
    ]
  }
};

// ============================================
// SERVICE PAGE COMPONENT
// ============================================
const ServicePage = ({ serviceSlug: propSlug }) => {
  const { serviceSlug: paramSlug } = useParams();
  const slug = propSlug || paramSlug;
  const [openFaq, setOpenFaq] = useState(null);
  const service = servicePageData[slug];
  
  // SEO data mapping
  const seoMapping = {
    'web-design': {
      title: 'Web Design in Westchester County NY | The Good Lead',
      description: 'Professional web design services in Westchester County NY. Custom websites, e-commerce, booking systems & web applications. Get a free quote today!',
      url: '/website-in-westchester-county-ny'
    },
    'seo': {
      title: 'SEO Services in Westchester County NY | The Good Lead',
      description: 'Expert SEO & GEO services in Westchester County NY. Boost your Google rankings, local SEO, and AI search visibility. Free SEO audit available!',
      url: '/search-engine-optimization-seo-in-westchester-county-ny'
    },
    'social-media': {
      title: 'Social Media Management Westchester County | The Good Lead',
      description: 'Social media management in Westchester County NY. Content creation, community management, paid advertising & analytics. Grow your audience today!',
      url: '/social-media-manager-in-westchester-county-ny'
    },
    'branding': {
      title: 'Logo Design & Branding Westchester County | The Good Lead',
      description: 'Professional logo design and branding services in Westchester County NY. Create a memorable brand identity that stands out. Free consultation!',
      url: '/logo-design-and-branding-in-westchester-county-ny'
    },
    'email-marketing': {
      title: 'Email Marketing Services Westchester County | The Good Lead',
      description: 'Email marketing services in Westchester County NY. List building, automation, newsletters & campaigns that convert. Start growing your list today!',
      url: '/email-marketing-in-westchester-county-ny'
    },
    'custom-software': {
      title: 'Custom Software Development Westchester | The Good Lead',
      description: 'Custom software development in Westchester County NY. iOS & Android apps, web applications, business systems. From App Store to enterprise solutions.',
      url: '/custom-software-development-in-westchester-county-ny'
    }
  };
  
  const seo = seoMapping[slug] || { title: 'Services | The Good Lead', description: 'Digital services in Westchester County NY', url: '/services' };
  
  if (!service) {
    return (
      <div className="bg-dark-500 min-h-screen">
        <SEO title="Service Not Found | The Good Lead" description="The requested service page was not found." url="/services" />
        <Navigation />
        <div className="pt-32 pb-20 container-premium text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Service Not Found</h1>
          <p className="text-white/60 mb-8">The service you're looking for doesn't exist.</p>
          <Link to="/services" className="btn-premium">View All Services</Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-dark-500 min-h-screen">
      <SEO 
        title={seo.title} 
        description={seo.description} 
        url={seo.url}
        image={service.heroImage}
      />
      <Navigation />
      
      {/* Service Navigation */}
      <div className="pt-24">
        <ServiceNavigation currentSlug={slug} />
      </div>
      
      {/* Hero Section */}
      <section className="pb-20 relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        {/* Hero Image */}
        {service.heroImage && (
          <div className="absolute inset-0 z-0">
            <img 
              src={service.heroImage} 
              alt={service.title}
              className="w-full h-full object-cover opacity-10"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-dark-500 via-dark-500/90 to-dark-500" />
          </div>
        )}
        <div className="container-premium relative z-10">
          <AnimatedSection className="max-w-4xl mx-auto text-center">
            <div className="w-20 h-20 bg-gold-500/10 rounded-2xl flex items-center justify-center text-gold-500 mb-8 mx-auto">
              {service.icon}
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              {service.title}
            </h1>
            <h2 className="text-xl md:text-2xl text-gold-500 font-semibold mb-6">
              {service.subtitle}
            </h2>
            <p className="text-lg text-white/60 leading-relaxed mb-8">
              {service.description}
            </p>
            <Link to="/contact" className="btn-premium inline-flex items-center gap-2">
              Let's Discuss Your Project
              <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
      
      {/* Content Sections - Apple-inspired layout */}
      {service.sections.map((section, index) => (
        <div key={index}>
          {/* Full-width Hero Image for Section */}
          {section.image && (
            <section className="relative">
              <div className="w-full h-[50vh] md:h-[60vh] relative overflow-hidden">
                <img 
                  src={section.image} 
                  alt={section.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-500 via-dark-500/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
                  <div className="container-premium">
                    <AnimatedSection>
                      <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-2">
                        {section.title}
                      </h2>
                      <p className="text-xl md:text-2xl text-gold-500 font-medium">
                        {section.subtitle}
                      </p>
                    </AnimatedSection>
                  </div>
                </div>
              </div>
            </section>
          )}
          
          {/* Section Header (if no image) */}
          {!section.image && (
            <section className={`pt-20 pb-8 ${index % 2 === 0 ? 'bg-dark-300' : 'bg-dark-500'}`}>
              <div className="container-premium">
                <AnimatedSection className="text-center max-w-4xl mx-auto">
                  <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">{section.title}</h2>
                  <h3 className="text-xl md:text-2xl text-gold-500 font-medium mb-6">{section.subtitle}</h3>
                  {section.description && (
                    <p className="text-lg text-white/60 leading-relaxed">{section.description}</p>
                  )}
                </AnimatedSection>
              </div>
            </section>
          )}
          
          {/* Two-column content blocks - simple grid layout */}
          <section className={`py-16 ${index % 2 === 0 ? 'bg-dark-300' : 'bg-dark-500'}`}>
            <div className="container-premium">
              {/* Section description if there's an image */}
              {section.image && section.description && (
                <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
                  <p className="text-lg text-white/60 leading-relaxed">{section.description}</p>
                </AnimatedSection>
              )}
              
              {/* Content items in clean grid */}
              <div className="grid md:grid-cols-2 gap-8">
                {section.content.map((item, itemIndex) => (
                  <AnimatedSection key={itemIndex} delay={itemIndex * 0.1}>
                    <div className="premium-card p-8 rounded-2xl h-full border border-white/5 hover:border-gold-500/30 transition-colors">
                      <h4 className="text-xl md:text-2xl font-bold text-white mb-4">
                        {item.heading}
                      </h4>
                      <p className="text-white/60 leading-relaxed">{item.text}</p>
                    </div>
                  </AnimatedSection>
                ))}
              </div>
            </div>
          </section>
        </div>
      ))}
      
      {/* Technologies */}
      {service.technologies && (
        <section className="py-16 border-y border-white/5">
          <div className="container-premium">
            <AnimatedSection className="text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-8">
                Technologies We Work With
              </h2>
              <div className="flex flex-wrap justify-center gap-4">
                {service.technologies.map((tech) => (
                  <span key={tech} className="px-6 py-3 bg-dark-300 border border-white/10 rounded-full text-white/70">
                    {tech}
                  </span>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </section>
      )}
      
      {/* FAQ Section */}
      {service.faqs && (
        <section className="py-20 bg-dark-300">
          <div className="container-premium">
            <AnimatedSection className="text-center mb-12">
              <span className="inline-block px-4 py-2 bg-gold-500/10 text-gold-500 rounded-full text-sm font-medium mb-4">
                Common Questions
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white">What You're Probably Wondering</h2>
            </AnimatedSection>
            
            <div className="max-w-3xl mx-auto space-y-4">
              {service.faqs.map((faq, index) => (
                <AnimatedSection key={index} delay={index * 0.05}>
                  <div className="premium-card rounded-xl overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(openFaq === index ? null : index)}
                      className="w-full p-6 text-left flex items-start justify-between gap-4"
                    >
                      <h3 className="text-white font-medium leading-snug pr-4">{faq.question}</h3>
                      <motion.div
                        animate={{ rotate: openFaq === index ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex-shrink-0 w-8 h-8 bg-gold-500/10 rounded-full flex items-center justify-center text-gold-500"
                      >
                        <ChevronDown className="w-5 h-5" />
                      </motion.div>
                    </button>
                    <AnimatePresence>
                      {openFaq === index && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 text-white/60 leading-relaxed">
                            {faq.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </section>
      )}
      
      {/* Final CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gold-500/10 via-dark-500 to-gold-500/10" />
        <div className="container-premium relative z-10">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Talk?
            </h2>
            <p className="text-white/60 mb-8 text-lg">
              Every project starts with a conversation. Tell us what you're trying to accomplish, and we'll tell you honestly how we can help.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/contact" className="btn-premium text-lg px-8 py-4 inline-flex items-center gap-3 group">
                Start a Conversation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/portfolio" className="text-white/60 hover:text-gold-500 transition-colors inline-flex items-center gap-2">
                See Our Work
                <ExternalLink className="w-4 h-4" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

// ============================================
// SERVICES LIST PAGE
// ============================================
const ServicesListPage = () => {
  const services = [
    { slug: "web-design", title: "Web Design & Development", description: "Showcase sites, e-commerce, booking systems, web applications—built for your exact needs", icon: <Globe className="w-8 h-8" /> },
    { slug: "seo", title: "SEO & GEO", description: "Rank on Google and get cited by AI assistants like ChatGPT and Perplexity", icon: <Search className="w-8 h-8" /> },
    { slug: "social-media", title: "Social Media Management", description: "Content, community, and strategy across the platforms that matter", icon: <Users className="w-8 h-8" /> },
    { slug: "branding", title: "Logo & Brand Identity", description: "Distinctive visual identities that make lasting impressions", icon: <Palette className="w-8 h-8" /> },
    { slug: "email-marketing", title: "Email Marketing", description: "List building, newsletters, and automated sequences that convert", icon: <Mail className="w-8 h-8" /> },
    { slug: "custom-software", title: "Custom Software Development", description: "Mobile apps, business systems, and integrations tailored to your operations", icon: <Code className="w-8 h-8" /> },
  ];

  return (
    <div className="bg-dark-500 min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20">
        <div className="container-premium">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-gold-500/10 text-gold-500 rounded-full text-sm font-medium mb-6">
              What We Do
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Services
            </h1>
            <p className="text-xl text-white/60 max-w-3xl mx-auto">
              We help businesses establish and grow their digital presence. From initial strategy through ongoing execution, we're a partner—not just a vendor.
            </p>
          </AnimatedSection>
          
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((service) => (
              <motion.div key={service.slug} variants={fadeInUp}>
                <Link
                  to={`/services/${service.slug}`}
                  className="premium-card p-8 rounded-2xl group block h-full"
                >
                  <div className="w-16 h-16 bg-gold-500/10 rounded-xl flex items-center justify-center mb-6 text-gold-500 group-hover:bg-gold-500 group-hover:text-dark-500 transition-all duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-gold-500 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-white/50 leading-relaxed text-sm mb-4">
                    {service.description}
                  </p>
                  <div className="flex items-center gap-2 text-gold-500">
                    <span className="text-sm font-medium">Learn more</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-dark-300">
        <div className="container-premium">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Not Sure What You Need?
            </h2>
            <p className="text-white/60 mb-8 text-lg">
              That's okay. Tell us about your business and goals, and we'll help you figure out the right approach.
            </p>
            <Link to="/contact" className="btn-premium text-lg px-8 py-4 inline-flex items-center gap-3 group">
              Let's Figure It Out Together
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export { ServicePage, ServicesListPage };
