import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { ArrowRight, Calendar, Clock, ArrowLeft, Loader2 } from "lucide-react";
import { Navigation, Footer, AnimatedSection, fadeInUp, staggerContainer, API } from "../App";
import SEO from "../components/SEO";

// Parse inline markdown: links, bold, italic
const parseInline = (text) => {
  const parts = [];
  const regex = /\[([^\]]+)\]\(([^)]+)\)|\*\*(.+?)\*\*|\*(.+?)\*/g;
  let lastIndex = 0;
  let match;
  let key = 0;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
    if (match[1]) parts.push(<a key={key++} href={match[2]} target="_blank" rel="noopener noreferrer" className="text-gold-500 underline hover:text-gold-400 transition-colors">{match[1]}</a>);
    else if (match[3]) parts.push(<strong key={key++} className="text-white font-semibold">{match[3]}</strong>);
    else if (match[4]) parts.push(<em key={key++}>{match[4]}</em>);
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts.length ? parts : text;
};

// ============================================
// BLOG LIST PAGE
// ============================================
const BlogListPage = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [categories, setCategories] = useState(["All"]);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get(`${API}/blog`);
      setPosts(response.data);
      const uniqueCategories = [...new Set(response.data.map(post => post.category))];
      setCategories(["All", ...uniqueCategories]);
    } catch (error) {
      console.error("Error fetching blog posts:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPosts = activeCategory === "All" 
    ? posts 
    : posts.filter(post => post.category === activeCategory);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="bg-dark-500 min-h-screen">
      <SEO 
        title="Digital Marketing Blog | The Good Lead Westchester NY"
        description="Expert insights on web design, SEO, social media & digital marketing from The Good Lead. Tips and strategies for Westchester County businesses."
        url="/blog"
      />
      <Navigation />
      
      <section className="pt-32 pb-20">
        <div className="container-premium">
          <AnimatedSection className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Expert Insights: The Good Lead's Blog
            </h1>
            <p className="text-xl text-white/60 max-w-3xl mx-auto">
              Stay updated with the latest trends, tips, and strategies in web design, digital marketing, and business growth.
            </p>
          </AnimatedSection>
          
          {/* Category Filter */}
          <AnimatedSection className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-gold-500 text-dark-500'
                    : 'bg-dark-300 text-white/60 hover:text-white hover:bg-dark-50'
                }`}
              >
                {category}
              </button>
            ))}
          </AnimatedSection>
          
          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-8 h-8 text-gold-500 animate-spin" />
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-white/60">No blog posts found.</p>
            </div>
          ) : (
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredPosts.map((post) => (
                <motion.article key={post.id} variants={fadeInUp}>
                  <Link
                    to={`/blog/${post.slug}`}
                    className="premium-card rounded-2xl overflow-hidden group block h-full"
                  >
                    {post.image_url && (
                      <div className="aspect-[16/10] overflow-hidden">
                        <img
                          src={post.image_url}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <div className="flex items-center gap-4 mb-4">
                        <span className="flex items-center gap-1.5 text-white/40 text-sm">
                          <Calendar className="w-4 h-4" />
                          {formatDate(post.created_at)}
                        </span>
                        <span className="px-3 py-1 bg-gold-500/10 text-gold-500 rounded-full text-xs font-medium">
                          {post.category}
                        </span>
                      </div>
                      <h2 className="text-xl font-semibold text-white mb-3 group-hover:text-gold-500 transition-colors line-clamp-2">
                        {post.title}
                      </h2>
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
          )}
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

// ============================================
// BLOG POST PAGE
// ============================================
const BlogPostPage = () => {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedPosts, setRelatedPosts] = useState([]);

  useEffect(() => {
    fetchPost();
  }, [slug]);

  const fetchPost = async () => {
    try {
      const response = await axios.get(`${API}/blog/${slug}`);
      setPost(response.data);
      
      // Fetch related posts
      const allPosts = await axios.get(`${API}/blog?category=${response.data.category}`);
      setRelatedPosts(allPosts.data.filter(p => p.slug !== slug).slice(0, 3));
    } catch (error) {
      console.error("Error fetching blog post:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  if (loading) {
    return (
      <div className="bg-dark-500 min-h-screen">
        <Navigation />
        <div className="pt-32 pb-20 flex justify-center">
          <Loader2 className="w-8 h-8 text-gold-500 animate-spin" />
        </div>
        <Footer />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="bg-dark-500 min-h-screen">
        <Navigation />
        <div className="pt-32 pb-20 container-premium text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Post Not Found</h1>
          <p className="text-white/60 mb-8">The blog post you're looking for doesn't exist.</p>
          <Link to="/blog" className="btn-premium">Back to Blog</Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="bg-dark-500 min-h-screen">
      <Navigation />
      
      <article className="pt-32 pb-20">
        <div className="container-premium">
          {/* Back Link */}
          <Link to="/blog" className="inline-flex items-center gap-2 text-white/60 hover:text-gold-500 transition-colors mb-8">
            <ArrowLeft className="w-4 h-4" />
            Back to Blog
          </Link>
          
          <AnimatedSection className="max-w-4xl mx-auto">
            {/* Header */}
            <header className="mb-12">
              <div className="flex items-center gap-4 mb-6">
                <span className="px-4 py-1.5 bg-gold-500/10 text-gold-500 rounded-full text-sm font-medium">
                  {post.category}
                </span>
                <span className="flex items-center gap-1.5 text-white/40 text-sm">
                  <Calendar className="w-4 h-4" />
                  {formatDate(post.created_at)}
                </span>
              </div>
              
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                {post.title}
              </h1>
              
              {/* Share Buttons */}
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-white/40 text-sm">Share:</span>
                <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`https://thegoodlead.us/blog/${post.slug}`)}`} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-dark-300 flex items-center justify-center text-white/60 hover:bg-[#1877F2] hover:text-white transition-all" data-testid="share-facebook">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg>
                </a>
                <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(`https://thegoodlead.us/blog/${post.slug}`)}&text=${encodeURIComponent(post.title)}`} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-dark-300 flex items-center justify-center text-white/60 hover:bg-black hover:text-white transition-all" data-testid="share-twitter">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
                <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://thegoodlead.us/blog/${post.slug}`)}`} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-dark-300 flex items-center justify-center text-white/60 hover:bg-[#0A66C2] hover:text-white transition-all" data-testid="share-linkedin">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href={`https://api.whatsapp.com/send?text=${encodeURIComponent(post.title + ' ' + `https://thegoodlead.us/blog/${post.slug}`)}`} target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-dark-300 flex items-center justify-center text-white/60 hover:bg-[#25D366] hover:text-white transition-all" data-testid="share-whatsapp">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </a>
                <a href={`mailto:?subject=${encodeURIComponent(post.title)}&body=${encodeURIComponent(`https://thegoodlead.us/blog/${post.slug}`)}`} className="w-9 h-9 rounded-full bg-dark-300 flex items-center justify-center text-white/60 hover:bg-gold-500 hover:text-dark-500 transition-all" data-testid="share-email">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                </a>
                <button onClick={() => {navigator.clipboard.writeText(`https://thegoodlead.us/blog/${post.slug}`);}} className="w-9 h-9 rounded-full bg-dark-300 flex items-center justify-center text-white/60 hover:bg-gold-500 hover:text-dark-500 transition-all" data-testid="share-copy">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71z"/></svg>
                </button>
              </div>
            </header>
            
            {/* Featured Image */}
            {post.image_url && (
              <div className="rounded-2xl overflow-hidden mb-12">
                <img
                  src={post.image_url}
                  alt={post.title}
                  className="w-full h-auto"
                />
              </div>
            )}
            
            {/* Content */}
            <div className="prose prose-invert prose-lg max-w-none">
              {post.content.split('\n').map((paragraph, index) => {
                if (paragraph.startsWith('## ')) {
                  return <h2 key={index} className="text-2xl md:text-3xl font-bold text-white mt-12 mb-6">{parseInline(paragraph.replace('## ', ''))}</h2>;
                } else if (paragraph.startsWith('### ')) {
                  return <h3 key={index} className="text-xl md:text-2xl font-semibold text-gold-500 mt-8 mb-4">{parseInline(paragraph.replace('### ', ''))}</h3>;
                } else if (paragraph.startsWith('- ')) {
                  return <li key={index} className="text-white/70 leading-relaxed ml-6 mb-2 list-disc">{parseInline(paragraph.replace('- ', ''))}</li>;
                } else if (/^\d+\.\s/.test(paragraph)) {
                  return <li key={index} className="text-white/70 leading-relaxed ml-6 mb-2 list-decimal">{parseInline(paragraph.replace(/^\d+\.\s/, ''))}</li>;
                } else if (paragraph.trim()) {
                  return <p key={index} className="text-white/70 leading-relaxed mb-6">{parseInline(paragraph)}</p>;
                }
                return null;
              })}
            </div>
            
            {/* Author */}
            <div className="mt-12 pt-8 border-t border-white/10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center text-dark-500 font-bold">
                  {post.author.charAt(0)}
                </div>
                <div>
                  <div className="text-white font-medium">{post.author}</div>
                  <div className="text-white/50 text-sm">The Good Lead Team</div>
                </div>
              </div>
            </div>
          </AnimatedSection>
          
          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <section className="mt-20 pt-12 border-t border-white/10">
              <AnimatedSection>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 text-center">
                  Related Articles
                </h2>
                
                <div className="grid md:grid-cols-3 gap-6">
                  {relatedPosts.map((relatedPost) => (
                    <Link
                      key={relatedPost.id}
                      to={`/blog/${relatedPost.slug}`}
                      className="premium-card rounded-xl overflow-hidden group"
                    >
                      {relatedPost.image_url && (
                        <div className="aspect-video overflow-hidden">
                          <img
                            src={relatedPost.image_url}
                            alt={relatedPost.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      )}
                      <div className="p-4">
                        <h3 className="text-white font-medium group-hover:text-gold-500 transition-colors line-clamp-2">
                          {relatedPost.title}
                        </h3>
                      </div>
                    </Link>
                  ))}
                </div>
              </AnimatedSection>
            </section>
          )}
        </div>
      </article>
      
      {/* CTA Section */}
      <section className="py-16 bg-dark-300">
        <div className="container-premium">
          <AnimatedSection className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to Grow Your Business?
            </h2>
            <p className="text-white/60 mb-6 max-w-2xl mx-auto">
              Let us help you achieve your digital marketing goals with our expert services.
            </p>
            <Link to="/contact" className="btn-premium inline-flex items-center gap-2">
              Get a Free Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export { BlogListPage, BlogPostPage };
