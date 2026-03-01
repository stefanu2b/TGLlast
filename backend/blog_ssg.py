"""
Blog Static Site Generator
Generates static HTML for blog posts with full SEO optimization.
Called automatically when blog posts are created, updated, or deleted.
"""

import os
import re
from datetime import datetime

BASE_URL = "https://thegoodlead.us"
BUILD_DIR = "/var/www/vhosts/thegoodlead.us/httpdocs"

# All static routes (for sitemap generation)
STATIC_ROUTES = [
    {"path": "/", "priority": "1.0", "changefreq": "weekly"},
    {"path": "/services", "priority": "0.9", "changefreq": "monthly"},
    {"path": "/portfolio", "priority": "0.9", "changefreq": "weekly"},
    {"path": "/blog", "priority": "0.8", "changefreq": "daily"},
    {"path": "/contact-the-good-lead", "priority": "0.9", "changefreq": "monthly"},
    {"path": "/terms", "priority": "0.3", "changefreq": "yearly"},
    {"path": "/website-in-westchester-county-ny", "priority": "0.9", "changefreq": "monthly"},
    {"path": "/search-engine-optimization-seo-in-westchester-county-ny", "priority": "0.9", "changefreq": "monthly"},
    {"path": "/social-media-manager-in-westchester-county-ny", "priority": "0.9", "changefreq": "monthly"},
    {"path": "/logo-design-and-branding-in-westchester-county-ny", "priority": "0.9", "changefreq": "monthly"},
    {"path": "/email-marketing-in-westchester-county-ny", "priority": "0.9", "changefreq": "monthly"},
    {"path": "/custom-software-development-in-westchester-county-ny", "priority": "0.9", "changefreq": "monthly"},
    {"path": "/websites-for-contractors-westchester-county-ny", "priority": "0.95", "changefreq": "monthly"},
    {"path": "/websites-for-restaurants-westchester-county-ny", "priority": "0.95", "changefreq": "monthly"},
    {"path": "/websites-for-medical-practices-westchester-county-ny", "priority": "0.95", "changefreq": "monthly"},
    {"path": "/websites-for-lawyers-westchester-county-ny", "priority": "0.95", "changefreq": "monthly"},
    {"path": "/websites-for-local-businesses-westchester-county-ny", "priority": "0.95", "changefreq": "monthly"},
    {"path": "/websites-for-ecommerce-westchester-county-ny", "priority": "0.95", "changefreq": "monthly"},
]


def _get_build_assets():
    """Find current JS and CSS filenames from the build."""
    js_file = css_file = None
    js_dir = os.path.join(BUILD_DIR, "static/js")
    css_dir = os.path.join(BUILD_DIR, "static/css")

    if os.path.exists(js_dir):
        for f in os.listdir(js_dir):
            if f.startswith("main.") and f.endswith(".js") and not f.endswith(".map"):
                js_file = f
                break
    if os.path.exists(css_dir):
        for f in os.listdir(css_dir):
            if f.startswith("main.") and f.endswith(".css") and not f.endswith(".map"):
                css_file = f
                break
    return js_file, css_file


def _escape(text):
    """Escape HTML special characters."""
    if not text:
        return ""
    return text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace('"', "&quot;")


def _markdown_to_html(content):
    """Convert basic markdown to HTML."""
    if not content:
        return ""
    lines = content.split('\n')
    html_lines = []
    for line in lines:
        if line.startswith('### '):
            html_lines.append(f'<h3>{line[4:]}</h3>')
        elif line.startswith('## '):
            html_lines.append(f'<h2>{line[3:]}</h2>')
        elif line.startswith('- '):
            html_lines.append(f'<li>{line[2:]}</li>')
        elif line.strip():
            html_lines.append(f'<p>{line}</p>')
    text = '\n'.join(html_lines)
    # Inline: links, bold, italic
    text = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', r'<a href="\2" target="_blank" rel="noopener noreferrer" style="color:#FFDE59;">\1</a>', text)
    text = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', text)
    text = re.sub(r'\*(.+?)\*', r'<em>\1</em>', text)
    return text


def _strip_html(text):
    """Remove HTML tags for plain text."""
    if not text:
        return ""
    return re.sub(r'<[^>]+>', '', text)


def _tracking_tags():
    """Return all tracking tags (Meta Pixel, Google Ads, GA4)."""
    return """
    <!-- Google Tag Manager + Google Ads Remarketing + Google Analytics -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=AW-3165919023"></script>
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'AW-3165919023');
        gtag('config', 'G-BNYY8BS5P8');
    </script>

    <!-- Meta Pixel Code -->
    <script>
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '1967883117481086');
    fbq('track', 'PageView');
    </script>
    <noscript><img height="1" width="1" style="display:none"
    src="https://www.facebook.com/tr?id=1967883117481086&ev=PageView&noscript=1"
    /></noscript>
    <!-- End Meta Pixel Code -->"""


def generate_blog_post_html(post):
    """Generate a full static HTML page for a single blog post."""
    js_file, css_file = _get_build_assets()
    if not js_file or not css_file:
        return False

    title = _escape(post["title"])
    meta_title = _escape(post.get("meta_title") or post["title"])
    description = _escape(post.get("meta_description") or post.get("excerpt", ""))
    slug = post["slug"]
    category = _escape(post.get("category", ""))
    author = _escape(post.get("author", "The Good Lead"))
    image_url = post.get("image_url", "")
    content = post.get("content", "")
    content_html = _markdown_to_html(content)
    plain_content = _strip_html(content)[:300]

    created_at = post.get("created_at", "")
    updated_at = post.get("updated_at", created_at)
    if isinstance(created_at, datetime):
        created_at = created_at.isoformat()
    if isinstance(updated_at, datetime):
        updated_at = updated_at.isoformat()

    date_iso = created_at[:10] if created_at else datetime.now().strftime("%Y-%m-%d")

    image_json_part = f',\n        "image": "{image_url}"' if image_url else ''
    og_image_tag = f'<meta property="og:image" content="{_escape(image_url)}" />' if image_url else ''
    twitter_image_tag = f'<meta name="twitter:image" content="{_escape(image_url)}" />' if image_url else ''
    article_image_tag = f'<img src="{image_url}" alt="{title}" style="max-width:100%;border-radius:12px;margin:20px 0;" />' if image_url else ''

    html = f'''<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#000000" />

    <!-- Primary Meta Tags -->
    <title>{meta_title} | The Good Lead Blog</title>
    <meta name="title" content="{meta_title} | The Good Lead Blog" />
    <meta name="description" content="{description}" />
    <meta name="keywords" content="{category}, web design, digital marketing, Westchester County, The Good Lead" />
    <meta name="author" content="{author}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />

    <!-- Open Graph / Facebook -->
    <meta property="og:type" content="article" />
    <meta property="og:url" content="{BASE_URL}/blog/{slug}" />
    <meta property="og:title" content="{meta_title}" />
    <meta property="og:description" content="{description}" />
    <meta property="og:site_name" content="The Good Lead" />
    <meta property="og:locale" content="en_US" />
    <meta property="article:published_time" content="{created_at}" />
    <meta property="article:modified_time" content="{updated_at}" />
    <meta property="article:section" content="{category}" />
    <meta property="article:author" content="{author}" />
    {og_image_tag}

    <!-- Twitter -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:url" content="{BASE_URL}/blog/{slug}" />
    <meta name="twitter:title" content="{meta_title}" />
    <meta name="twitter:description" content="{description}" />
    {twitter_image_tag}

    <!-- Canonical -->
    <link rel="canonical" href="{BASE_URL}/blog/{slug}" />

    <!-- Favicon -->
    <link rel="icon" href="/favicon.ico" />
    <link rel="apple-touch-icon" href="/favicon.ico" />

    <!-- CSS -->
    <link rel="preload" href="/static/css/{css_file}" as="style" />
    <link href="/static/css/{css_file}" rel="stylesheet" />

    {_tracking_tags()}

    <!-- Structured Data: Article -->
    <script type="application/ld+json">
    {{
        "@context": "https://schema.org",
        "@type": "Article",
        "headline": "{title}",
        "description": "{description}",
        "url": "{BASE_URL}/blog/{slug}",
        "datePublished": "{created_at}",
        "dateModified": "{updated_at}",
        "author": {{
            "@type": "Organization",
            "name": "{author}",
            "url": "{BASE_URL}"
        }},
        "publisher": {{
            "@type": "Organization",
            "name": "The Good Lead",
            "url": "{BASE_URL}"
        }},
        "mainEntityOfPage": {{
            "@type": "WebPage",
            "@id": "{BASE_URL}/blog/{slug}"
        }},
        "articleSection": "{category}"{image_json_part}
    }}
    </script>

    <!-- Structured Data: BreadcrumbList -->
    <script type="application/ld+json">
    {{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {{"@type": "ListItem", "position": 1, "name": "Home", "item": "{BASE_URL}/"}},
            {{"@type": "ListItem", "position": 2, "name": "Blog", "item": "{BASE_URL}/blog"}},
            {{"@type": "ListItem", "position": 3, "name": "{title}", "item": "{BASE_URL}/blog/{slug}"}}
        ]
    }}
    </script>
</head>
<body>
    <!-- Pre-rendered SEO content (visible without JavaScript) -->
    <noscript>
        <style>
            .seo-content {{ font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; color: #e0e0e0; background: #111; }}
            .seo-content h1 {{ font-size: 2em; margin-bottom: 10px; color: #fff; }}
            .seo-content .meta {{ color: #999; margin-bottom: 20px; }}
            .seo-content .excerpt {{ font-size: 1.2em; color: #bbb; margin-bottom: 20px; line-height: 1.6; }}
            .seo-content .content {{ line-height: 1.8; }}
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
            <article>
                <p class="meta">{category} &middot; {date_iso} &middot; By {author}</p>
                <h1>{title}</h1>
                <p class="excerpt">{description}</p>
                {article_image_tag}
                <div class="content">{content_html}</div>
            </article>
            <p style="margin-top:40px;"><a href="/blog">&larr; Back to Blog</a></p>
            <p>Contact us: <a href="tel:+19177090781">(917) 709-0781</a></p>
        </div>
    </noscript>

    <div id="root"></div>
    <script defer src="/static/js/{js_file}"></script>
</body>
</html>'''

    # Write the file
    dir_path = os.path.join(BUILD_DIR, "blog", slug)
    os.makedirs(dir_path, exist_ok=True)
    output_path = os.path.join(dir_path, "index.html")

    with open(output_path, "w", encoding="utf-8") as f:
        f.write(html)

    return True


def delete_blog_post_html(slug):
    """Remove static HTML for a deleted blog post."""
    import shutil
    dir_path = os.path.join(BUILD_DIR, "blog", slug)
    if os.path.exists(dir_path):
        shutil.rmtree(dir_path)
        return True
    return False


def regenerate_sitemap(blog_posts):
    """Regenerate sitemap.xml including all static pages and blog posts."""
    today = datetime.now().strftime("%Y-%m-%d")

    sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n'
    sitemap += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'

    # Static pages
    for route in STATIC_ROUTES:
        sitemap += f'''  <url>
    <loc>{BASE_URL}{route["path"]}</loc>
    <lastmod>{today}</lastmod>
    <changefreq>{route["changefreq"]}</changefreq>
    <priority>{route["priority"]}</priority>
  </url>\n'''

    # Blog posts
    for post in blog_posts:
        slug = post.get("slug", "")
        updated = post.get("updated_at", post.get("created_at", ""))
        if isinstance(updated, datetime):
            updated = updated.strftime("%Y-%m-%d")
        elif isinstance(updated, str):
            updated = updated[:10]
        else:
            updated = today

        sitemap += f'''  <url>
    <loc>{BASE_URL}/blog/{slug}</loc>
    <lastmod>{updated}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>\n'''

    sitemap += '</urlset>'

    sitemap_path = os.path.join(BUILD_DIR, "sitemap.xml")
    with open(sitemap_path, "w", encoding="utf-8") as f:
        f.write(sitemap)


def generate_all_blog_posts(blog_posts):
    """Generate static HTML for all blog posts and update sitemap."""
    count = 0
    for post in blog_posts:
        if post.get("published", True):
            if generate_blog_post_html(post):
                count += 1
    regenerate_sitemap(blog_posts)
    return count
