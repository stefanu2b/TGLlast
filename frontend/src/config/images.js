/**
 * Image Configuration
 * 
 * Ce fichier centralise toutes les URLs d'images du site.
 * En production, changez USE_LOCAL_IMAGES à true et les images
 * seront servies depuis /uploads/
 */

// Configuration
const USE_LOCAL_IMAGES = process.env.REACT_APP_USE_LOCAL_IMAGES === 'true';
const UPLOADS_BASE_URL = '/uploads';

// Mapping des images
const IMAGE_MANIFEST = {
  // Branding
  logo: {
    external: "https://customer-assets.emergentagent.com/job_85ef88a4-f3ec-4a1a-955a-38af7168e13f/artifacts/ebnrohxx_%20logo%20TGL%20blanc%20-2.png",
    local: "/branding/logo-tgl-blanc.png"
  },
  
  // Portfolio
  portfolioProSeptic: {
    external: "https://customer-assets.emergentagent.com/job_premium-site-revamp/artifacts/gs9huqm3_Screenshot%202025-12-24%20at%2004.44.16.png",
    local: "/portfolio/portfolio-proseptic.png"
  },
  portfolioCornerCottage: {
    external: "https://customer-assets.emergentagent.com/job_premium-site-revamp/artifacts/1xs8q8qj_Screenshot%202025-12-24%20at%2004.44.39.png",
    local: "/portfolio/portfolio-corner-cottage.png"
  },
  portfolioPuntaCana: {
    external: "https://thegoodlead.us/wp-content/uploads/2023/12/punta-cana-portfolio.jpg.webp",
    local: "/portfolio/portfolio-punta-cana.webp"
  },
  portfolioGGRE: {
    external: "https://thegoodlead.us/wp-content/uploads/2023/12/ggre-portfolio.jpg.webp",
    local: "/portfolio/portfolio-ggre.webp"
  },
  portfolioCasaMarcel: {
    external: "https://thegoodlead.us/wp-content/uploads/2023/12/casa-de-marce-lportfolio.jpg.webp",
    local: "/portfolio/portfolio-casa-marcel.webp"
  },
  portfolioCarWash: {
    external: "https://thegoodlead.us/wp-content/uploads/2023/12/car-wash-portfolio.jpg.webp",
    local: "/portfolio/portfolio-car-wash.webp"
  },
  
  // Partners logos
  logoGooglePartner: {
    external: "https://thegoodlead.us/wp-content/uploads/2023/12/google-parner-logo.png.webp",
    local: "/partners/logo-google-partner.webp"
  },
  logoMeta: {
    external: "https://thegoodlead.us/wp-content/uploads/2023/12/meta-2.png.webp",
    local: "/partners/logo-meta.webp"
  },
  logoOpenAI: {
    external: "https://thegoodlead.us/wp-content/uploads/2023/12/openailogo.png.webp",
    local: "/partners/logo-openai.webp"
  },
  logoApple: {
    external: "https://thegoodlead.us/wp-content/uploads/2023/12/applelogo.png.webp",
    local: "/partners/logo-apple.webp"
  },
  
  // Services
  serviceWebDesign: {
    external: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=80",
    local: "/services/service-web-design.jpg"
  },
  serviceShowcase: {
    external: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1600&q=80",
    local: "/services/service-showcase.jpg"
  },
  serviceEcommerce: {
    external: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
    local: "/services/service-ecommerce.jpg"
  },
  serviceBooking: {
    external: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1600&q=80",
    local: "/services/service-booking.jpg"
  },
  serviceSeo: {
    external: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=1200&q=80",
    local: "/services/service-seo.jpg"
  },
  serviceSeoTraditional: {
    external: "https://images.unsplash.com/photo-1571721795195-a2ca2d3370a9?w=1600&q=80",
    local: "/services/service-seo-traditional.jpg"
  },
  serviceGeoAi: {
    external: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1600&q=80",
    local: "/services/service-geo-ai.jpg"
  },
  serviceMultilingual: {
    external: "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=800&q=80",
    local: "/services/service-multilingual.jpg"
  },
  serviceSocialMedia: {
    external: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&q=80",
    local: "/services/service-social-media.jpg"
  },
  serviceContentCreation: {
    external: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=1600&q=80",
    local: "/services/service-content-creation.jpg"
  },
  serviceBranding: {
    external: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1200&q=80",
    local: "/services/service-branding.jpg"
  },
  serviceLogoDesign: {
    external: "https://images.unsplash.com/photo-1626785774625-0b1c2c4eab67?w=1600&q=80",
    local: "/services/service-logo-design.jpg"
  },
  serviceEmailMarketing: {
    external: "https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=1200&q=80",
    local: "/services/service-email-marketing.jpg"
  },
  serviceEmailList: {
    external: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=1600&q=80",
    local: "/services/service-email-list.jpg"
  },
  serviceSoftware: {
    external: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1200&q=80",
    local: "/services/service-software.jpg"
  },
  serviceMobileApp: {
    external: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80",
    local: "/services/service-mobile-app.jpg"
  },
  
  // Homepage
  homeTeam: {
    external: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80",
    local: "/homepage/home-team.jpg"
  },
  homeOffice: {
    external: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1600&q=80",
    local: "/homepage/home-office.jpg"
  },
  
  // Contact
  contactMap: {
    external: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1600&q=80",
    local: "/contact/contact-map.jpg"
  }
};

/**
 * Récupère l'URL d'une image
 * @param {string} imageKey - La clé de l'image dans IMAGE_MANIFEST
 * @returns {string} L'URL de l'image (locale ou externe selon la configuration)
 */
export const getImageUrl = (imageKey) => {
  const image = IMAGE_MANIFEST[imageKey];
  if (!image) {
    console.warn(`Image not found: ${imageKey}`);
    return '';
  }
  
  if (USE_LOCAL_IMAGES) {
    return `${UPLOADS_BASE_URL}${image.local}`;
  }
  return image.external;
};

/**
 * Récupère toutes les URLs d'images pour une catégorie
 * @param {string} prefix - Le préfixe de la catégorie (ex: 'portfolio', 'service')
 * @returns {Object} Les images de la catégorie
 */
export const getImagesByCategory = (prefix) => {
  const images = {};
  Object.entries(IMAGE_MANIFEST).forEach(([key, value]) => {
    if (key.toLowerCase().startsWith(prefix.toLowerCase())) {
      images[key] = USE_LOCAL_IMAGES ? `${UPLOADS_BASE_URL}${value.local}` : value.external;
    }
  });
  return images;
};

// Export des URLs directes pour faciliter l'utilisation
export const IMAGES = Object.fromEntries(
  Object.entries(IMAGE_MANIFEST).map(([key, value]) => [
    key,
    USE_LOCAL_IMAGES ? `${UPLOADS_BASE_URL}${value.local}` : value.external
  ])
);

// Export du logo (utilisé fréquemment)
export const LOGO_URL = IMAGES.logo;

export default IMAGES;
