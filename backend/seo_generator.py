"""
Static HTML Generator for SEO Pre-rendering
This script generates static HTML files for each route of the website
to ensure search engines can crawl the content without JavaScript.

Run this script after the React build to generate pre-rendered HTML pages.
"""

import os
import json
from datetime import datetime

# Base URL of the website
BASE_URL = "https://thegoodlead.us"

# All routes to pre-render with their SEO metadata
ROUTES = [
    {
        "path": "/",
        "title": "Digital Agency in Westchester County NY | The Good Lead",
        "description": "The Good Lead - Premier digital agency in Westchester County NY. Expert web design, SEO, social media, branding & custom software solutions.",
        "h1": "Digital Agency in Westchester County NY",
        "keywords": "digital agency, web design, SEO, Westchester County, NY"
    },
    {
        "path": "/services",
        "title": "Our Services | The Good Lead",
        "description": "Comprehensive digital services including web design, SEO, social media management, branding, email marketing, and custom software development.",
        "h1": "Our Digital Services",
        "keywords": "web design services, SEO services, digital marketing, Westchester"
    },
    {
        "path": "/portfolio",
        "title": "Our Portfolio | The Good Lead",
        "description": "View our portfolio of successful web design and digital marketing projects for businesses in Westchester County and beyond.",
        "h1": "Our Portfolio",
        "keywords": "web design portfolio, digital agency portfolio, Westchester"
    },
    {
        "path": "/contact-the-good-lead",
        "title": "Contact Us | The Good Lead",
        "description": "Contact The Good Lead for a free quote on web design, SEO, and digital marketing services in Westchester County, NY.",
        "h1": "Contact The Good Lead",
        "keywords": "contact, free quote, web design Westchester"
    },
    {
        "path": "/blog",
        "title": "Blog | The Good Lead",
        "description": "Expert insights on web design, SEO, social media marketing, and digital strategy from The Good Lead team.",
        "h1": "Expert Insights: The Good Lead's Blog",
        "keywords": "web design blog, SEO tips, digital marketing blog"
    },
    {
        "path": "/terms",
        "title": "Terms & Conditions | The Good Lead",
        "description": "Terms and conditions for The Good Lead digital agency services.",
        "h1": "Terms and Conditions",
        "keywords": "terms, conditions, legal"
    },
    # Service Pages
    {
        "path": "/website-in-westchester-county-ny",
        "title": "Web Design in Westchester County NY | The Good Lead",
        "description": "Professional web design services in Westchester County, NY. Custom websites that look stunning and drive results.",
        "h1": "Web Design in Westchester County NY",
        "keywords": "web design, Westchester County, website design, NY"
    },
    {
        "path": "/search-engine-optimization-seo-in-westchester-county-ny",
        "title": "SEO Services in Westchester County NY | The Good Lead",
        "description": "Expert SEO services in Westchester County, NY. Improve your search rankings and drive organic traffic to your business.",
        "h1": "SEO Services in Westchester County NY",
        "keywords": "SEO, search engine optimization, Westchester County, NY"
    },
    {
        "path": "/social-media-manager-in-westchester-county-ny",
        "title": "Social Media Management in Westchester County NY | The Good Lead",
        "description": "Professional social media management in Westchester County, NY. Grow your audience and engagement on all platforms.",
        "h1": "Social Media Management in Westchester County NY",
        "keywords": "social media management, Westchester County, NY"
    },
    {
        "path": "/logo-design-and-branding-in-westchester-county-ny",
        "title": "Logo Design & Branding in Westchester County NY | The Good Lead",
        "description": "Professional logo design and branding services in Westchester County, NY. Create a memorable brand identity.",
        "h1": "Logo Design & Branding in Westchester County NY",
        "keywords": "logo design, branding, Westchester County, NY"
    },
    {
        "path": "/email-marketing-in-westchester-county-ny",
        "title": "Email Marketing in Westchester County NY | The Good Lead",
        "description": "Strategic email marketing services in Westchester County, NY. Nurture leads and drive conversions.",
        "h1": "Email Marketing in Westchester County NY",
        "keywords": "email marketing, Westchester County, NY"
    },
    {
        "path": "/custom-software-development-in-westchester-county-ny",
        "title": "Custom Software Development in Westchester County NY | The Good Lead",
        "description": "Custom software development in Westchester County, NY. Tailored solutions to streamline your business operations.",
        "h1": "Custom Software Development in Westchester County NY",
        "keywords": "custom software, development, Westchester County, NY"
    },
    # Niche Landing Pages
    {
        "path": "/websites-for-contractors-westchester-county-ny",
        "title": "Websites for Contractors in Westchester County NY | The Good Lead",
        "description": "Custom websites for contractors in Westchester County NY. Mobile-friendly, SEO-optimized sites designed to generate leads. Starting at $3,500.",
        "h1": "Websites for Contractors in Westchester County, NY",
        "keywords": "contractor website, web design contractors, Westchester County"
    },
    {
        "path": "/websites-for-restaurants-westchester-county-ny",
        "title": "Websites for Restaurants in Westchester County NY | The Good Lead",
        "description": "Custom websites for restaurants in Westchester County NY. Beautiful menus, online ordering, reservations. Starting at $3,500.",
        "h1": "Websites for Restaurants in Westchester County, NY",
        "keywords": "restaurant website, web design restaurants, Westchester County"
    },
    {
        "path": "/websites-for-medical-practices-westchester-county-ny",
        "title": "Websites for Medical Practices in Westchester County NY | The Good Lead",
        "description": "Custom websites for doctors, dentists, and medical practices in Westchester County NY. Patient-focused design. Starting at $4,500.",
        "h1": "Websites for Medical Practices in Westchester County, NY",
        "keywords": "medical website, doctor website, dentist website, Westchester County"
    },
    {
        "path": "/websites-for-lawyers-westchester-county-ny",
        "title": "Websites for Law Firms in Westchester County NY | The Good Lead",
        "description": "Custom websites for lawyers and law firms in Westchester County NY. Professional design to attract clients. Starting at $4,500.",
        "h1": "Websites for Law Firms in Westchester County, NY",
        "keywords": "lawyer website, law firm website, attorney website, Westchester County"
    },
    {
        "path": "/websites-for-local-businesses-westchester-county-ny",
        "title": "Websites for Local Businesses in Westchester County NY | The Good Lead",
        "description": "Affordable websites for local businesses in Westchester County NY. Professional design starting at $2,500.",
        "h1": "Websites for Local Businesses in Westchester County, NY",
        "keywords": "local business website, small business website, Westchester County"
    },
    {
        "path": "/websites-for-ecommerce-westchester-county-ny",
        "title": "E-commerce Websites in Westchester County NY | The Good Lead",
        "description": "Custom e-commerce websites in Westchester County NY. Shopify, WooCommerce experts. Starting at $6,000.",
        "h1": "E-commerce Websites in Westchester County, NY",
        "keywords": "ecommerce website, online store, Shopify, WooCommerce, Westchester County"
    }
]

def generate_static_html(route, template_content, css_file, js_file):
    """Generate static HTML with pre-rendered content for SEO."""
    
    html = f'''<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#000000" />
    
    <!-- Primary Meta Tags -->
    <title>{route["title"]}</title>
    <meta name="title" content="{route["title"]}" />
    <meta name="description" content="{route["description"]}" />
    <meta name="keywords" content="{route["keywords"]}" />
    <meta name="author" content="The Good Lead" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    
    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="website" />
    <meta property="og:url" content="{BASE_URL}{route["path"]}" />
    <meta property="og:title" content="{route["title"]}" />
    <meta property="og:description" content="{route["description"]}" />
    <meta property="og:site_name" content="The Good Lead" />
    <meta property="og:locale" content="en_US" />
    
    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:url" content="{BASE_URL}{route["path"]}" />
    <meta name="twitter:title" content="{route["title"]}" />
    <meta name="twitter:description" content="{route["description"]}" />
    
    <!-- Canonical -->
    <link rel="canonical" href="{BASE_URL}{route["path"]}" />
    
    <!-- Favicon -->
    <link rel="icon" href="/favicon.ico" />
    <link rel="apple-touch-icon" href="/favicon.ico" />
    
    <!-- Preload critical CSS -->
    <link rel="preload" href="/static/css/{css_file}" as="style" />
    <link href="/static/css/{css_file}" rel="stylesheet" />
    
    <!-- Google Tag Manager + Google Ads Remarketing + Google Analytics -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=AW-3165919023"></script>
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){{dataLayer.push(arguments);}}
        gtag('js', new Date());
        gtag('config', 'AW-3165919023');
        gtag('config', 'G-BNYY8BS5P8');
    </script>

    <!-- Meta Pixel Code -->
    <script>
    !function(f,b,e,v,n,t,s)
    {{if(f.fbq)return;n=f.fbq=function(){{n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)}};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '1967883117481086');
    fbq('track', 'PageView');
    </script>
    <noscript><img height="1" width="1" style="display:none"
    src="https://www.facebook.com/tr?id=1967883117481086&ev=PageView&noscript=1"
    /></noscript>
    <!-- End Meta Pixel Code -->
    
    <!-- Structured Data -->
    <script type="application/ld+json">
    {{
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": "{route["title"]}",
        "description": "{route["description"]}",
        "url": "{BASE_URL}{route["path"]}",
        "publisher": {{
            "@type": "Organization",
            "name": "The Good Lead",
            "url": "{BASE_URL}"
        }}
    }}
    </script>
</head>
<body>
    <!-- Pre-rendered content for SEO (visible without JavaScript) -->
    <noscript>
        <style>
            .seo-content {{ font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 1200px; margin: 0 auto; padding: 20px; }}
            .seo-content h1 {{ font-size: 2.5em; margin-bottom: 20px; }}
            .seo-content p {{ line-height: 1.6; margin-bottom: 15px; }}
            .seo-content a {{ color: #FFDE59; }}
            .seo-nav {{ background: #1a1a1a; padding: 20px; margin-bottom: 30px; }}
            .seo-nav a {{ color: #fff; margin-right: 20px; text-decoration: none; }}
        </style>
        <div class="seo-content">
            <nav class="seo-nav">
                <a href="/">Home</a>
                <a href="/services">Services</a>
                <a href="/portfolio">Portfolio</a>
                <a href="/blog">Blog</a>
                <a href="/contact-the-good-lead">Contact</a>
            </nav>
            <h1>{route["h1"]}</h1>
            <p>{route["description"]}</p>
            <h2>Our Services</h2>
            <ul>
                <li><a href="/website-in-westchester-county-ny">Web Design</a></li>
                <li><a href="/search-engine-optimization-seo-in-westchester-county-ny">SEO</a></li>
                <li><a href="/social-media-manager-in-westchester-county-ny">Social Media</a></li>
                <li><a href="/logo-design-and-branding-in-westchester-county-ny">Branding</a></li>
                <li><a href="/email-marketing-in-westchester-county-ny">Email Marketing</a></li>
                <li><a href="/custom-software-development-in-westchester-county-ny">Custom Software</a></li>
            </ul>
            <h2>Industries We Serve</h2>
            <ul>
                <li><a href="/websites-for-contractors-westchester-county-ny">Contractors</a></li>
                <li><a href="/websites-for-restaurants-westchester-county-ny">Restaurants</a></li>
                <li><a href="/websites-for-medical-practices-westchester-county-ny">Medical Practices</a></li>
                <li><a href="/websites-for-lawyers-westchester-county-ny">Law Firms</a></li>
                <li><a href="/websites-for-local-businesses-westchester-county-ny">Local Businesses</a></li>
                <li><a href="/websites-for-ecommerce-westchester-county-ny">E-commerce</a></li>
            </ul>
            <p>Contact us: <a href="tel:+19177090781">(917) 709-0781</a></p>
        </div>
    </noscript>
    
    <div id="root"></div>
    
    <!-- Deferred JavaScript loading -->
    <script defer src="/static/js/{js_file}"></script>
</body>
</html>'''
    
    return html


def generate_sitemap():
    """Generate dynamic sitemap.xml."""
    
    today = datetime.now().strftime("%Y-%m-%d")
    
    sitemap = '''<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
'''
    
    for route in ROUTES:
        priority = "1.0" if route["path"] == "/" else "0.9" if "websites-for" in route["path"] else "0.8"
        changefreq = "weekly" if route["path"] in ["/", "/blog", "/portfolio"] else "monthly"
        
        sitemap += f'''  <url>
    <loc>{BASE_URL}{route["path"]}</loc>
    <lastmod>{today}</lastmod>
    <changefreq>{changefreq}</changefreq>
    <priority>{priority}</priority>
  </url>
'''
    
    sitemap += '</urlset>'
    return sitemap


def main():
    """Main function to generate all static files."""
    
    build_dir = "/app/frontend/build"
    
    # Find the current JS and CSS files
    static_js_dir = os.path.join(build_dir, "static/js")
    static_css_dir = os.path.join(build_dir, "static/css")
    
    js_file = None
    css_file = None
    
    for f in os.listdir(static_js_dir):
        if f.startswith("main.") and f.endswith(".js") and not f.endswith(".map"):
            js_file = f
            break
    
    for f in os.listdir(static_css_dir):
        if f.startswith("main.") and f.endswith(".css") and not f.endswith(".map"):
            css_file = f
            break
    
    if not js_file or not css_file:
        print("Error: Could not find JS or CSS files in build directory")
        return
    
    print(f"Found JS: {js_file}")
    print(f"Found CSS: {css_file}")
    
    # Read the template
    template_path = os.path.join(build_dir, "index.html")
    with open(template_path, "r") as f:
        template_content = f.read()
    
    # Generate HTML for each route
    for route in ROUTES:
        html_content = generate_static_html(route, template_content, css_file, js_file)
        
        # Determine output path
        if route["path"] == "/":
            output_path = os.path.join(build_dir, "index.html")
        else:
            # Create directory structure
            dir_path = os.path.join(build_dir, route["path"].strip("/"))
            os.makedirs(dir_path, exist_ok=True)
            output_path = os.path.join(dir_path, "index.html")
        
        with open(output_path, "w") as f:
            f.write(html_content)
        
        print(f"Generated: {output_path}")
    
    # Generate sitemap
    sitemap_content = generate_sitemap()
    sitemap_path = os.path.join(build_dir, "sitemap.xml")
    with open(sitemap_path, "w") as f:
        f.write(sitemap_content)
    print(f"Generated: {sitemap_path}")
    
    # Copy robots.txt if not already in build
    robots_src = "/app/frontend/public/robots.txt"
    robots_dest = os.path.join(build_dir, "robots.txt")
    if os.path.exists(robots_src):
        import shutil
        shutil.copy(robots_src, robots_dest)
        print(f"Copied: {robots_dest}")
    
    print("\n✅ Static HTML generation complete!")
    print(f"Total pages generated: {len(ROUTES)}")


if __name__ == "__main__":
    main()
