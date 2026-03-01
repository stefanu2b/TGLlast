from fastapi import FastAPI, APIRouter, HTTPException, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import asyncio
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import resend
from blog_ssg import generate_blog_post_html, delete_blog_post_html, regenerate_sitemap, generate_all_blog_posts


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Resend configuration
resend.api_key = os.environ.get('RESEND_API_KEY')
CONTACT_EMAIL = os.environ.get('CONTACT_EMAIL')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'contact@thegoodlead.us')

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# ============================================
# MODELS
# ============================================

import hashlib

class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str


# Blog Post Models
class BlogPost(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    slug: str
    excerpt: str
    content: str
    category: str
    image_url: Optional[str] = None
    author: str = "The Good Lead"
    published: bool = True
    scheduled_date: Optional[str] = None
    status: str = "published"  # draft, scheduled, published
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class BlogPostCreate(BaseModel):
    title: str
    slug: str
    excerpt: str
    content: str
    category: str
    image_url: Optional[str] = None
    author: str = "The Good Lead"
    published: bool = True
    scheduled_date: Optional[str] = None
    status: str = "published"
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None

class BlogPostUpdate(BaseModel):
    title: Optional[str] = None
    slug: Optional[str] = None
    excerpt: Optional[str] = None
    content: Optional[str] = None
    category: Optional[str] = None
    image_url: Optional[str] = None
    author: Optional[str] = None
    published: Optional[bool] = None
    scheduled_date: Optional[str] = None
    status: Optional[str] = None
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None

class CategoryCreate(BaseModel):
    name: str
    slug: Optional[str] = None
    description: Optional[str] = ""


# Contact/Lead Form
class ContactLead(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: Optional[str] = None
    company: Optional[str] = None
    service: Optional[str] = None
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactLeadCreate(BaseModel):
    name: str
    email: str
    phone: Optional[str] = None
    company: Optional[str] = None
    service: Optional[str] = None
    message: str


class LandingPageLeadCreate(BaseModel):
    name: str
    email: str
    phone: str
    business: str
    project_type: Optional[str] = None
    niche: Optional[str] = None
    page_url: Optional[str] = None


async def send_notification_email(subject: str, html_content: str):
    """Send email notification via Resend"""
    try:
        params = {
            "from": SENDER_EMAIL,
            "to": [CONTACT_EMAIL],
            "subject": subject,
            "html": html_content
        }
        await asyncio.to_thread(resend.Emails.send, params)
        logger.info(f"Email sent: {subject}")
    except Exception as e:
        logger.error(f"Failed to send email: {str(e)}")


# ============================================
# ADMIN AUTH
# ============================================
ADMIN_PASSWORD_HASH = hashlib.sha256("Ann@2501!!".encode()).hexdigest()

class AdminVerify(BaseModel):
    password: str

@api_router.post("/admin/verify")
async def verify_admin(input: AdminVerify):
    pwd_hash = hashlib.sha256(input.password.encode()).hexdigest()
    if pwd_hash == ADMIN_PASSWORD_HASH:
        return {"valid": True, "token": pwd_hash[:16]}
    raise HTTPException(status_code=401, detail="Invalid password")


# ============================================
# STATUS ROUTES
# ============================================

@api_router.get("/")
async def root():
    return {"message": "The Good Lead API - Westchester County's Premium Web Agency"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks


# ============================================
# BLOG ROUTES
# ============================================

@api_router.get("/blog", response_model=List[BlogPost])
async def get_blog_posts(
    category: Optional[str] = None,
    published_only: bool = True,
    limit: int = Query(default=50, le=100),
    skip: int = 0
):
    """Get all blog posts with optional filtering"""
    query = {}
    if published_only:
        query["published"] = True
    if category:
        query["category"] = category
    
    posts = await db.blog_posts.find(query, {"_id": 0}).sort("created_at", -1).skip(skip).limit(limit).to_list(limit)
    
    for post in posts:
        if isinstance(post.get('created_at'), str):
            post['created_at'] = datetime.fromisoformat(post['created_at'])
        if isinstance(post.get('updated_at'), str):
            post['updated_at'] = datetime.fromisoformat(post['updated_at'])
    
    return posts

@api_router.get("/blog/{post_id}", response_model=BlogPost)
async def get_blog_post(post_id: str):
    """Get a single blog post by ID or slug"""
    post = await db.blog_posts.find_one(
        {"$or": [{"id": post_id}, {"slug": post_id}]}, 
        {"_id": 0}
    )
    
    if not post:
        raise HTTPException(status_code=404, detail="Blog post not found")
    
    if isinstance(post.get('created_at'), str):
        post['created_at'] = datetime.fromisoformat(post['created_at'])
    if isinstance(post.get('updated_at'), str):
        post['updated_at'] = datetime.fromisoformat(post['updated_at'])
    
    return post

@api_router.post("/blog", response_model=BlogPost)
async def create_blog_post(input: BlogPostCreate):
    """Create a new blog post"""
    # Check if slug already exists
    existing = await db.blog_posts.find_one({"slug": input.slug})
    if existing:
        raise HTTPException(status_code=400, detail="A post with this slug already exists")
    
    post_dict = input.model_dump()
    post_obj = BlogPost(**post_dict)
    
    doc = post_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    doc['updated_at'] = doc['updated_at'].isoformat()
    
    await db.blog_posts.insert_one(doc)
    
    # Generate static HTML and update sitemap
    generate_blog_post_html(doc)
    all_posts = await db.blog_posts.find({"published": True}, {"_id": 0}).to_list(1000)
    regenerate_sitemap(all_posts)
    
    return post_obj

@api_router.put("/blog/{post_id}", response_model=BlogPost)
async def update_blog_post(post_id: str, input: BlogPostUpdate):
    """Update an existing blog post"""
    existing = await db.blog_posts.find_one({"id": post_id}, {"_id": 0})
    if not existing:
        raise HTTPException(status_code=404, detail="Blog post not found")
    
    update_data = {k: v for k, v in input.model_dump().items() if v is not None}
    update_data['updated_at'] = datetime.now(timezone.utc).isoformat()
    
    await db.blog_posts.update_one({"id": post_id}, {"$set": update_data})
    
    updated = await db.blog_posts.find_one({"id": post_id}, {"_id": 0})
    
    if isinstance(updated.get('created_at'), str):
        updated['created_at'] = datetime.fromisoformat(updated['created_at'])
    if isinstance(updated.get('updated_at'), str):
        updated['updated_at'] = datetime.fromisoformat(updated['updated_at'])
    
    # Regenerate static HTML and update sitemap
    raw = await db.blog_posts.find_one({"id": post_id}, {"_id": 0})
    generate_blog_post_html(raw)
    all_posts = await db.blog_posts.find({"published": True}, {"_id": 0}).to_list(1000)
    regenerate_sitemap(all_posts)
    
    return updated

@api_router.delete("/blog/{post_id}")
async def delete_blog_post(post_id: str):
    """Delete a blog post"""
    post = await db.blog_posts.find_one({"id": post_id}, {"_id": 0})
    if not post:
        raise HTTPException(status_code=404, detail="Blog post not found")
    
    # Delete static HTML
    delete_blog_post_html(post["slug"])
    
    await db.blog_posts.delete_one({"id": post_id})
    
    # Update sitemap
    all_posts = await db.blog_posts.find({"published": True}, {"_id": 0}).to_list(1000)
    regenerate_sitemap(all_posts)
    
    return {"message": "Blog post deleted successfully"}

@api_router.get("/blog/categories/list")
async def get_blog_categories():
    """Get all categories"""
    cats = await db.blog_categories.find({}, {"_id": 0}).to_list(100)
    if not cats:
        # Fallback: get from existing posts
        post_cats = await db.blog_posts.distinct("category")
        return {"categories": [{"name": c, "slug": c.lower().replace(" ", "-"), "description": ""} for c in post_cats]}
    return {"categories": cats}

@api_router.post("/blog/categories")
async def create_category(input: CategoryCreate):
    """Create a new blog category"""
    slug = input.slug or input.name.lower().replace(" ", "-").replace("&", "and")
    existing = await db.blog_categories.find_one({"slug": slug})
    if existing:
        raise HTTPException(status_code=400, detail="Category already exists")
    doc = {"name": input.name, "slug": slug, "description": input.description or ""}
    await db.blog_categories.insert_one(doc)
    return {"name": input.name, "slug": slug, "description": input.description or ""}

@api_router.delete("/blog/categories/{slug}")
async def delete_category(slug: str):
    """Delete a category"""
    result = await db.blog_categories.delete_one({"slug": slug})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Category not found")
    return {"message": "Category deleted"}


@api_router.post("/blog/regenerate-all")
async def regenerate_all_blog_html():
    """Regenerate static HTML for all blog posts and update sitemap"""
    all_posts = await db.blog_posts.find({"published": True}, {"_id": 0}).to_list(1000)
    count = generate_all_blog_posts(all_posts)
    return {"message": f"Regenerated {count} blog posts", "count": count}


# ============================================
# CONTACT/LEAD ROUTES
# ============================================

@api_router.post("/contact", response_model=ContactLead)
async def create_contact_lead(input: ContactLeadCreate):
    """Submit a contact/quote request form"""
    lead_dict = input.model_dump()
    lead_obj = ContactLead(**lead_dict)
    
    doc = lead_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    await db.contact_leads.insert_one(doc)
    
    # Send email notification
    html = f"""
    <h2>New Contact Form Submission</h2>
    <table style="border-collapse:collapse;width:100%;">
      <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Name</td><td style="padding:8px;border:1px solid #ddd;">{input.name}</td></tr>
      <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Email</td><td style="padding:8px;border:1px solid #ddd;">{input.email}</td></tr>
      <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Phone</td><td style="padding:8px;border:1px solid #ddd;">{input.phone or 'N/A'}</td></tr>
      <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Company</td><td style="padding:8px;border:1px solid #ddd;">{input.company or 'N/A'}</td></tr>
      <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Service</td><td style="padding:8px;border:1px solid #ddd;">{input.service or 'N/A'}</td></tr>
      <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Message</td><td style="padding:8px;border:1px solid #ddd;">{input.message}</td></tr>
    </table>
    """
    await send_notification_email(f"New Contact: {input.name} - {input.service or 'General'}", html)
    
    return lead_obj


@api_router.post("/landing-lead")
async def create_landing_page_lead(input: LandingPageLeadCreate):
    """Submit a landing page lead form"""
    doc = {
        "id": str(uuid.uuid4()),
        "name": input.name,
        "email": input.email,
        "phone": input.phone,
        "business": input.business,
        "project_type": input.project_type,
        "niche": input.niche,
        "page_url": input.page_url,
        "source": "landing_page",
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    
    await db.contact_leads.insert_one(doc)
    
    # Send email notification
    niche_label = (input.niche or "Unknown").replace("-", " ").title()
    html = f"""
    <h2>New Lead from Landing Page: {niche_label}</h2>
    <table style="border-collapse:collapse;width:100%;">
      <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Name</td><td style="padding:8px;border:1px solid #ddd;">{input.name}</td></tr>
      <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Email</td><td style="padding:8px;border:1px solid #ddd;">{input.email}</td></tr>
      <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Phone</td><td style="padding:8px;border:1px solid #ddd;">{input.phone}</td></tr>
      <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Business</td><td style="padding:8px;border:1px solid #ddd;">{input.business}</td></tr>
      <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Project Type</td><td style="padding:8px;border:1px solid #ddd;">{input.project_type or 'N/A'}</td></tr>
      <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Niche</td><td style="padding:8px;border:1px solid #ddd;">{niche_label}</td></tr>
      <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Page</td><td style="padding:8px;border:1px solid #ddd;">{input.page_url or 'N/A'}</td></tr>
    </table>
    """
    await send_notification_email(f"New Lead ({niche_label}): {input.name} - {input.business}", html)
    
    return {"status": "success", "message": "Lead submitted successfully"}

@api_router.get("/leads", response_model=List[ContactLead])
async def get_contact_leads(limit: int = Query(default=100, le=500)):
    """Get all contact leads (admin)"""
    leads = await db.contact_leads.find({}, {"_id": 0}).sort("created_at", -1).to_list(limit)
    
    for lead in leads:
        if isinstance(lead.get('created_at'), str):
            lead['created_at'] = datetime.fromisoformat(lead['created_at'])
    
    return leads


# ============================================
# SEED DATA - Initialize with existing blog posts
# ============================================

@api_router.post("/seed/blog")
async def seed_blog_posts():
    """Seed the database with initial blog posts from The Good Lead website"""
    
    # Check if already seeded
    count = await db.blog_posts.count_documents({})
    if count > 0:
        return {"message": f"Database already has {count} blog posts"}
    
    seed_posts = [
        {
            "id": str(uuid.uuid4()),
            "title": "6 Key Strategies to Optimize Your E-commerce Strategy in 2024 with The Good Lead",
            "slug": "6-key-strategies-to-optimize-your-e-commerce-strategy-in-2024-with-the-good-lead",
            "excerpt": "Dive into the top e-commerce trends of 2024, tailored to highlight the expertise of The Good Lead.",
            "content": """Dive into the top e-commerce trends of 2024, tailored to highlight the expertise of The Good Lead.

## 1. Unparalleled Ease of Access and Tailored Platforms for Every Need

At The Good Lead, we understand the evolving landscape of e-commerce in 2024. Accessing resources for setting up or enhancing an e-commerce site has never been easier. Our approach allows clients to effortlessly create and personalize their online stores, with our team handling all technical aspects. Our hosted solutions offer pre-installed setups inclusive of essential services such as payment processing, marketing automation, and shipment management.

### Evolving with Your Business

We recognize that e-commerce platforms must evolve to meet both current and future needs. Our solutions are designed to cater to businesses at every scale, ensuring your online store grows with your business.

### Performance at the Forefront

Website performance is crucial. We provide rigorously chosen hosting services, ensuring your site is fast, responsive, and can handle traffic surges effortlessly.

## 2. Engaging Consumers Effectively

In 2024, effective consumer engagement is key. Our marketing automation strategies ensure personalized communication, leveraging detailed customer profiles and segmented audiences. The Good Lead's approach ensures that every message is timely, relevant, and uniquely tailored to each customer.

### Leveraging Data for Personalization

Our tools integrate seamlessly with your store data and marketing channels, enabling a nuanced understanding of customer behaviors and preferences.

## 3. Payment – The Core of E-commerce

With the rise of e-commerce, offering a variety of payment options is essential. At The Good Lead, we prioritize user-friendly, secure, and diverse payment methods. Our solutions simplify the buying process, ensuring a frictionless customer experience.

### Streamlined and Diverse Payment Options

From installment payments to global transaction capabilities, we optimize the purchasing journey, increasing conversion rates and customer loyalty.

## 4. Crafting the Perfect Customer Experience

In 2024, customer experience remains a top priority. The Good Lead focuses on creating flawless end-to-end customer journeys. This includes exceptional product pages, efficient email communication, intuitive site navigation, and top-tier customer service.

## 5. Mastering Social Shopping

The integration of social media in e-commerce is more crucial than ever. Our solutions easily connect your online store with platforms like Facebook and Instagram, facilitating seamless product catalog synchronization and targeted campaign launches.

### Direct Purchase Options on Social Media

We enable one-click purchases directly from social media advertisements, enhancing the shopping experience and boosting sales.

## 6. Harnessing the Power of AI

AI continues to revolutionize e-commerce in 2024. The Good Lead harnesses AI for content creation, customer service enhancements, and efficient management of large catalogs. Our AI-powered chatbots provide immediate, relevant, and personalized responses, improving customer satisfaction and loyalty.

### AI-Driven Solutions

From content generation to managing abandoned carts, our AI solutions are designed to maximize your e-commerce potential.

Visit The Good Lead to explore how our cutting-edge e-commerce solutions can transform your online business. Our customizable platform, enriched with a wide array of modules, is ready to cater to all your e-commerce needs.""",
            "category": "Web Site",
            "image_url": "https://thegoodlead.us/wp-content/uploads/2023/12/ecommerce.jpg.webp",
            "author": "The Good Lead",
            "published": True,
            "created_at": "2023-12-22T10:00:00+00:00",
            "updated_at": "2023-12-22T10:00:00+00:00"
        },
        {
            "id": str(uuid.uuid4()),
            "title": "What's the Best Time to Post on Instagram ?",
            "slug": "whats-the-best-time-to-post-on-instagram",
            "excerpt": "The quick answer to whether posting time on Instagram matters is a resounding yes. However, it's also important to acknowledge that other factors play a role too.",
            "content": """The quick answer to whether posting time on Instagram matters is a resounding yes. However, it's also important to acknowledge that other factors play a role too.

Posting at the optimal time, tailored specifically for your Instagram audience, enhances the likelihood of your followers seeing and interacting with your posts. Why? Because your community is online, scrolling through their feeds, making them more likely to comment, save, like, or share your content.

Engagement is a key indicator for Instagram's algorithm. The more interactions your post receives, the more likely it is to be shown to other users. That said, consistency and creating engaging content are crucial as well—if your posts don't resonate with your audience, the timing of your post won't make much of a difference.

With The Good Lead's Instagram management tools, you can post content at your personal best time. Get started today to optimize your Instagram publications.

## What's the Best Time to Post on Instagram in 2024?

In 2024, the best overall time to post on Instagram is at 4 AM, calculated in local time across time zones. This conclusion was reached after analyzing over 9 million global Instagram feed posts, including images, videos, carousels, and Reels, from January 1 to October 1, 2023.

We calculated engagement metrics by grouping data by the hour and day posted. Then, the average engagement rate was determined for posts at those specific times.

Our analysis shows that, generally, content posted earlier in the day achieves higher average engagement rates, with a few exceptions.

## The Best Time to Post Reels on Instagram in 2024

Posting Instagram Reels can significantly increase engagement in 2024. After analyzing over a million global Reels, we found the best time to post Reels on Instagram is also at 4 AM local time.

## The Best Day to Post on Instagram

The overall best day to post on Instagram is Thursday, with the highest average engagement for posts published at 4 AM. This supports the "early to rise, early to post" engagement strategy for optimal results.

## How to Find Your Unique Best Time to Post on Instagram

While posting when your audience is most active is valuable, the focus should first be on creating engaging content, and then optimizing by posting at the best time.

Using The Good Lead's Best Time to Post tool is the most accurate way to discover your unique optimal posting times based on real performance data.

Ultimately, posting at the right time on Instagram can significantly boost engagement, attract new followers, and even drive traffic. Get started with The Good Lead to optimize your Instagram posts and efficiently achieve your marketing goals.""",
            "category": "Social Media",
            "image_url": "https://thegoodlead.us/wp-content/uploads/2024/02/happy-caucasian-woman-using-technology-at-home-lifestyle-blogger-communicating-with-followers.jpg.webp",
            "author": "The Good Lead",
            "published": True,
            "created_at": "2024-02-16T10:00:00+00:00",
            "updated_at": "2024-02-16T10:00:00+00:00"
        },
        {
            "id": str(uuid.uuid4()),
            "title": "How SEO Can Elevate Your Online Presence: The Ultimate Guide by The Good Lead",
            "slug": "how-seo-can-elevate-your-online-presence-the-ultimate-guide-by-the-good-lead",
            "excerpt": "In an era where digital landscapes are continually evolving, simply having a website is no longer enough. For businesses looking to not just survive but thrive, visibility on the web is essential.",
            "content": """In an era where digital landscapes are continually evolving, simply having a website is no longer enough. For businesses looking to not just survive but thrive, visibility on the web is essential.

## Understanding SEO: The Foundation

Search Engine Optimization (SEO) is the practice of optimizing your website to rank higher in search engine results pages (SERPs). When done correctly, SEO can dramatically increase your website's visibility, driving more organic traffic and potential customers to your business.

## Why SEO Matters for Your Business

In Westchester County and beyond, businesses are competing for attention in an increasingly crowded digital marketplace. SEO helps level the playing field by ensuring that your website appears when potential customers search for products or services you offer.

### Key Benefits of SEO:

1. **Increased Visibility**: Higher rankings mean more people see your website
2. **Credibility and Trust**: Users tend to trust websites that appear at the top of search results
3. **Better User Experience**: SEO improvements often lead to a better overall website experience
4. **Long-term Results**: Unlike paid advertising, SEO provides lasting benefits

## The Good Lead's Approach to SEO

At The Good Lead, we take a comprehensive approach to SEO that includes:

### Technical SEO
Ensuring your website is properly structured and easily crawlable by search engines.

### On-Page Optimization
Optimizing individual pages with relevant keywords, meta descriptions, and quality content.

### Local SEO
For businesses in Westchester County, local SEO is crucial for attracting nearby customers.

### Content Strategy
Creating valuable, relevant content that attracts and engages your target audience.

## Getting Started with SEO

Ready to improve your online presence? Contact The Good Lead today to learn how our SEO services can help your business grow in Westchester County and beyond.""",
            "category": "SEO",
            "image_url": "https://thegoodlead.us/wp-content/uploads/2024/03/AdobeStock_175636988-scaled.jpeg.webp",
            "author": "The Good Lead",
            "published": True,
            "created_at": "2024-03-27T10:00:00+00:00",
            "updated_at": "2024-03-27T10:00:00+00:00"
        },
        {
            "id": str(uuid.uuid4()),
            "title": "My Go-To Insta Week: Consistency First",
            "slug": "my-go-to-insta-week-consistency-first",
            "excerpt": "On Instagram, people love to say you gotta post nonstop to blow up. Truth is, it's not about spamming the feed — it's about staying consistent. The algorithm shows love to accounts that post regularly.",
            "content": """On Instagram, people love to say you gotta post nonstop to blow up. Truth is, it's not about spamming the feed — it's about staying consistent. The algorithm shows love to accounts that post regularly.

## Why Consistency Matters

The Instagram algorithm favors accounts that maintain a regular posting schedule. When you post consistently, you're telling the algorithm that you're an active, engaged creator worth promoting.

## My Weekly Instagram Strategy

Here's how I structure my Instagram week for maximum engagement:

### Monday: Motivational Content
Start the week strong with inspirational content that resonates with your audience.

### Tuesday: Tips & Value
Share actionable tips that your followers can implement immediately.

### Wednesday: Behind the Scenes
Give your audience a peek behind the curtain of your business or creative process.

### Thursday: Engagement Post
Create content specifically designed to spark conversations and comments.

### Friday: Feature Friday
Highlight customer success stories, testimonials, or community features.

### Weekend: Lifestyle & Personal
Show the human side of your brand with more casual, personal content.

## Key Takeaways

1. **Quality over quantity**: It's better to post 3-4 high-quality posts per week than 10 mediocre ones
2. **Plan ahead**: Use a content calendar to stay organized
3. **Analyze and adjust**: Pay attention to what works and refine your strategy
4. **Stay authentic**: Your unique voice is what sets you apart

Remember, building a strong Instagram presence takes time. Stay consistent, stay patient, and the results will follow.""",
            "category": "Social Media",
            "image_url": "https://thegoodlead.us/wp-content/uploads/2025/09/My-Go-To-Insta-Week-Consistency-First.jpg",
            "author": "The Good Lead",
            "published": True,
            "created_at": "2025-09-19T10:00:00+00:00",
            "updated_at": "2025-09-19T10:00:00+00:00"
        },
        {
            "id": str(uuid.uuid4()),
            "title": "Why Using Social-Media Management Tools Isn't Enough",
            "slug": "why-using-social-media-management-tools-isnt-enough",
            "excerpt": "In today's digital world, just having a presence on social media isn't enough anymore. Sure, you can subscribe to one of the many platforms out there that promise efficiency.",
            "content": """In today's digital world, just having a presence on social media isn't enough anymore. Sure, you can subscribe to one of the many platforms out there that promise efficiency, but tools alone won't build your brand.

## The Tool Trap

Many businesses fall into the trap of thinking that investing in social media management tools will solve all their social media challenges. While these tools are valuable, they're just that — tools.

## What Tools Can Do

Social media management tools excel at:
- Scheduling posts in advance
- Monitoring mentions and engagement
- Providing basic analytics
- Managing multiple accounts

## What Tools Can't Do

However, tools fall short when it comes to:
- Creating compelling, original content
- Understanding your unique brand voice
- Building genuine relationships with followers
- Developing strategic campaigns
- Adapting to real-time trends and conversations

## The Human Element

What truly makes a difference is having skilled professionals who understand:

### Strategy
Knowing what to post, when to post, and why is crucial for success.

### Creativity
Tools can schedule a post, but they can't create the engaging content that captures attention.

### Community Management
Building relationships requires authentic human interaction.

### Brand Understanding
Your social media should reflect your brand's unique personality and values.

## The Good Lead Difference

At The Good Lead, we combine the efficiency of modern tools with the expertise of seasoned social media professionals. We don't just manage your accounts — we grow your brand.

Contact us today to learn how our comprehensive social media management services can transform your online presence.""",
            "category": "Social Media",
            "image_url": "https://thegoodlead.us/wp-content/uploads/2025/10/TOOLS-ARENT-ENOUGH.jpg",
            "author": "The Good Lead",
            "published": True,
            "created_at": "2025-10-27T10:00:00+00:00",
            "updated_at": "2025-10-27T10:00:00+00:00"
        }
    ]
    
    for post in seed_posts:
        await db.blog_posts.insert_one(post)
    
    return {"message": f"Successfully seeded {len(seed_posts)} blog posts"}


# ============================================
# APP CONFIGURATION
# ============================================

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# ============================================
# SCHEDULED POSTS PUBLISHER
# ============================================
async def publish_scheduled_posts():
    """Background task: check every 60s for scheduled posts to publish"""
    while True:
        try:
            now = datetime.now(timezone.utc).isoformat()
            scheduled = await db.blog_posts.find({
                "status": "scheduled",
                "scheduled_date": {"$lte": now}
            }, {"_id": 0}).to_list(100)
            
            for post in scheduled:
                await db.blog_posts.update_one(
                    {"id": post["id"]},
                    {"$set": {"status": "published", "published": True, "updated_at": now}}
                )
                
                # Generate static HTML
                post["published"] = True
                post["status"] = "published"
                generate_blog_post_html(post)
                
                # Update sitemap
                all_posts = await db.blog_posts.find({"published": True}, {"_id": 0}).to_list(1000)
                regenerate_sitemap(all_posts)
                
                # Send email notification
                html = f"""
                <h2>Article publie : {post['title']}</h2>
                <p>Votre article a ete publie automatiquement.</p>
                <table style="border-collapse:collapse;width:100%;">
                  <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Titre</td><td style="padding:8px;border:1px solid #ddd;">{post['title']}</td></tr>
                  <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">Categorie</td><td style="padding:8px;border:1px solid #ddd;">{post.get('category', '')}</td></tr>
                  <tr><td style="padding:8px;border:1px solid #ddd;font-weight:bold;">URL</td><td style="padding:8px;border:1px solid #ddd;"><a href="https://thegoodlead.us/blog/{post['slug']}">https://thegoodlead.us/blog/{post['slug']}</a></td></tr>
                </table>
                <p style="margin-top:20px;color:#666;">Pensez a partager cet article sur vos reseaux sociaux !</p>
                """
                await send_notification_email(f"Article publie : {post['title']}", html)
                logger.info(f"Published scheduled post: {post['title']}")
                
        except Exception as e:
            logger.error(f"Scheduler error: {str(e)}")
        
        await asyncio.sleep(60)


@app.on_event("startup")
async def start_scheduler():
    asyncio.create_task(publish_scheduled_posts())


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
