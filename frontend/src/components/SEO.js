import { Helmet } from 'react-helmet-async';

// Base URL for the site
const SITE_URL = 'https://thegoodlead.us';
const SITE_NAME = 'The Good Lead';
const DEFAULT_IMAGE = 'https://thegoodlead.us/wp-content/uploads/2023/12/icon020-copy-1024x805.png.webp';

// SEO data for each page
export const seoData = {
  home: {
    title: 'Digital Agency in Westchester County NY | The Good Lead',
    description: 'The Good Lead - Premier digital agency in Westchester County NY. Expert web design, SEO, social media, branding & custom software solutions.',
    url: '/',
    image: DEFAULT_IMAGE,
  },
  webDesign: {
    title: 'Web Design in Westchester County NY | The Good Lead',
    description: 'Professional web design services in Westchester County NY. Custom websites, e-commerce, booking systems & web applications. Get a free quote today!',
    url: '/website-in-westchester-county-ny',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80',
  },
  seo: {
    title: 'SEO Services in Westchester County NY | The Good Lead',
    description: 'Expert SEO & GEO services in Westchester County NY. Boost your Google rankings, local SEO, and AI search visibility. Free SEO audit available!',
    url: '/search-engine-optimization-seo-in-westchester-county-ny',
    image: 'https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=1200&q=80',
  },
  socialMedia: {
    title: 'Social Media Management Westchester County | The Good Lead',
    description: 'Social media management in Westchester County NY. Content creation, community management, paid advertising & analytics. Grow your audience today!',
    url: '/social-media-manager-in-westchester-county-ny',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&q=80',
  },
  branding: {
    title: 'Logo Design & Branding Westchester County | The Good Lead',
    description: 'Professional logo design and branding services in Westchester County NY. Create a memorable brand identity that stands out. Free consultation!',
    url: '/logo-design-and-branding-in-westchester-county-ny',
    image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&q=80',
  },
  emailMarketing: {
    title: 'Email Marketing Services Westchester County | The Good Lead',
    description: 'Email marketing services in Westchester County NY. List building, automation, newsletters & campaigns that convert. Start growing your list today!',
    url: '/email-marketing-in-westchester-county-ny',
    image: 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=1200&q=80',
  },
  customSoftware: {
    title: 'Custom Software Development Westchester | The Good Lead',
    description: 'Custom software development in Westchester County NY. iOS & Android apps, web applications, business systems. From App Store to enterprise solutions.',
    url: '/custom-software-development-in-westchester-county-ny',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1200&q=80',
  },
  contact: {
    title: 'Contact The Good Lead | Digital Agency Westchester NY',
    description: 'Contact The Good Lead for web design, SEO, social media & digital marketing services in Westchester County NY. Free consultation available!',
    url: '/contact-the-good-lead',
    image: DEFAULT_IMAGE,
  },
  portfolio: {
    title: 'Our Portfolio | The Good Lead Westchester County NY',
    description: 'View our portfolio of web design, branding & digital marketing projects. See how The Good Lead helps Westchester County businesses succeed online.',
    url: '/portfolio',
    image: DEFAULT_IMAGE,
  },
  blog: {
    title: 'Digital Marketing Blog | The Good Lead Westchester NY',
    description: 'Expert insights on web design, SEO, social media & digital marketing from The Good Lead. Tips and strategies for Westchester County businesses.',
    url: '/blog',
    image: DEFAULT_IMAGE,
  },
  services: {
    title: 'Digital Marketing Services | The Good Lead Westchester NY',
    description: 'Full-service digital agency in Westchester County NY. Web design, SEO, social media, branding, email marketing & custom software development.',
    url: '/services',
    image: DEFAULT_IMAGE,
  },
};

// SEO Component
const SEO = ({ 
  title, 
  description, 
  url = '/', 
  image = DEFAULT_IMAGE,
  type = 'website',
  article = null 
}) => {
  const fullUrl = `${SITE_URL}${url}`;
  const fullImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;

  // Structured data for Organization
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: DEFAULT_IMAGE,
    description: 'Digital agency specializing in web design, SEO, social media, and custom software development in Westchester County NY.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Westchester County',
      addressRegion: 'NY',
      addressCountry: 'US'
    },
    sameAs: [
      'https://www.facebook.com/thegoodlead',
      'https://www.instagram.com/thegoodlead',
      'https://www.linkedin.com/company/thegoodlead'
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      availableLanguage: ['English', 'French', 'Spanish']
    }
  };

  // Structured data for LocalBusiness
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': SITE_URL,
    name: SITE_NAME,
    image: DEFAULT_IMAGE,
    url: SITE_URL,
    telephone: '',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Westchester County',
      addressRegion: 'NY',
      addressCountry: 'US'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 41.1220,
      longitude: -73.7949
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00'
    }
  };

  // Structured data for WebPage
  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description: description,
    url: fullUrl,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL
    }
  };

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={fullUrl} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:image" content={fullImage} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_US" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={fullImage} />

      {/* Article specific (for blog posts) */}
      {article && (
        <>
          <meta property="article:published_time" content={article.publishedTime} />
          <meta property="article:author" content={article.author} />
          <meta property="article:section" content={article.category} />
        </>
      )}

      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify(organizationSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(localBusinessSchema)}
      </script>
      <script type="application/ld+json">
        {JSON.stringify(webPageSchema)}
      </script>
    </Helmet>
  );
};

export default SEO;
