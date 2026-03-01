import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import axios from "axios";
import { 
  ArrowLeft, Plus, Edit, Trash2, Save, X, Loader2, 
  Eye, EyeOff, Calendar, Check, Lock, Clock
} from "lucide-react";
import { Navigation, Footer, AnimatedSection, API } from "../App";

// ============================================
// ADMIN LOGIN GATE
// ============================================
const ADMIN_HASH = "5f4dcc3b5aa765d61d8327deb882cf99"; // placeholder, real check is server-side

const AdminLogin = ({ onLogin }) => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await axios.post(`${API}/admin/verify`, { password });
      if (res.data.valid) {
        sessionStorage.setItem("tgl_admin", res.data.token);
        onLogin();
      } else {
        setError("Mot de passe incorrect");
      }
    } catch {
      setError("Mot de passe incorrect");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-dark-500 min-h-screen flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="bg-dark-400 border border-white/10 rounded-2xl p-8 w-full max-w-md"
      >
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-gold-500" />
          </div>
          <h1 className="text-2xl font-bold text-white">Blog Admin</h1>
          <p className="text-white/50 text-sm mt-1">Enter password to continue</p>
        </div>
        <form onSubmit={handleSubmit}>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full px-4 py-3 bg-dark-500 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-gold-500 focus:outline-none mb-4"
            data-testid="admin-password-input"
            autoFocus
          />
          {error && <p className="text-red-400 text-sm mb-3">{error}</p>}
          <button 
            type="submit" 
            disabled={loading}
            className="w-full btn-premium py-3 font-semibold flex items-center justify-center gap-2"
            data-testid="admin-login-btn"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Access Admin"}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

// ============================================
// BLOG ADMIN PAGE
// ============================================
const BlogAdminPage = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(!!sessionStorage.getItem("tgl_admin"));
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingPost, setEditingPost] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [categories, setCategories] = useState([]);
  const [showCategoryManager, setShowCategoryManager] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [activeTab, setActiveTab] = useState("posts");
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    excerpt: "",
    content: "",
    category: "",
    image_url: "",
    author: "The Good Lead",
    published: true,
    status: "published",
    scheduled_date: ""
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    fetchPosts();
    fetchCategories();
  }, []);

  const fetchPosts = async () => {
    try {
      await axios.post(`${API}/seed/blog`).catch(() => {});
      const response = await axios.get(`${API}/blog?published_only=false`);
      setPosts(response.data);
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get(`${API}/blog/categories/list`);
      setCategories(res.data.categories || []);
    } catch (e) {
      console.error("Error fetching categories:", e);
    }
  };

  const handleAddCategory = async () => {
    if (!newCategory.trim()) return;
    try {
      await axios.post(`${API}/blog/categories`, { name: newCategory.trim() });
      setNewCategory("");
      fetchCategories();
      setMessage({ type: "success", text: "Category created!" });
      setTimeout(() => setMessage({ type: "", text: "" }), 2000);
    } catch (e) {
      setMessage({ type: "error", text: e.response?.data?.detail || "Error creating category" });
    }
  };

  const handleDeleteCategory = async (slug) => {
    if (!window.confirm("Delete this category?")) return;
    try {
      await axios.delete(`${API}/blog/categories/${slug}`);
      fetchCategories();
    } catch (e) {
      setMessage({ type: "error", text: "Error deleting category" });
    }
  };

  const generateSlug = (title) => {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (name === 'title' && !editingPost) {
      setFormData(prev => ({ ...prev, slug: generateSlug(value) }));
    }
  };

  const handleStatusChange = (status) => {
    if (status === "published") {
      setFormData(prev => ({ ...prev, status: "published", published: true, scheduled_date: "" }));
    } else if (status === "scheduled") {
      setFormData(prev => ({ ...prev, status: "scheduled", published: false }));
    } else {
      setFormData(prev => ({ ...prev, status: "draft", published: false, scheduled_date: "" }));
    }
  };

  const resetForm = () => {
    setFormData({
      title: "", slug: "", excerpt: "", content: "", category: "",
      image_url: "", author: "The Good Lead", published: true, status: "published", scheduled_date: "",
      meta_title: "", meta_description: ""
    });
    setEditingPost(null);
    setIsCreating(false);
  };

  const handleEdit = (post) => {
    setEditingPost(post);
    setFormData({
      title: post.title, slug: post.slug, excerpt: post.excerpt,
      content: post.content, category: post.category,
      image_url: post.image_url || "", author: post.author,
      published: post.published, status: post.status || (post.published ? "published" : "draft"),
      scheduled_date: post.scheduled_date || "",
      meta_title: post.meta_title || "", meta_description: post.meta_description || ""
    });
    setIsCreating(false);
  };

  const handleCreate = () => { resetForm(); setIsCreating(true); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: "", text: "" });
    try {
      const data = { ...formData };
      if (data.status === "scheduled" && !data.scheduled_date) {
        setMessage({ type: "error", text: "Please set a scheduled date" });
        setSaving(false);
        return;
      }
      if (editingPost) {
        await axios.put(`${API}/blog/${editingPost.id}`, data);
        setMessage({ type: "success", text: "Post updated!" });
      } else {
        await axios.post(`${API}/blog`, data);
        setMessage({ type: "success", text: "Post created!" });
      }
      await fetchPosts();
      setTimeout(() => { resetForm(); setMessage({ type: "", text: "" }); }, 2000);
    } catch (error) {
      setMessage({ type: "error", text: error.response?.data?.detail || "Something went wrong" });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (postId) => {
    if (!window.confirm("Delete this post?")) return;
    try {
      await axios.delete(`${API}/blog/${postId}`);
      await fetchPosts();
      setMessage({ type: "success", text: "Post deleted!" });
      setTimeout(() => setMessage({ type: "", text: "" }), 3000);
    } catch (error) {
      setMessage({ type: "error", text: "Failed to delete post" });
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getStatusBadge = (post) => {
    const s = post.status || (post.published ? "published" : "draft");
    if (s === "scheduled") return { cls: "bg-blue-500/20 text-blue-400", label: `Scheduled: ${formatDate(post.scheduled_date)}` };
    if (s === "published" || post.published) return { cls: "bg-green-500/20 text-green-400", label: "Published" };
    return { cls: "bg-yellow-500/20 text-yellow-400", label: "Draft" };
  };

  const categoryNames = categories.map(c => typeof c === 'string' ? c : c.name);

  if (!isAuthenticated) {
    return <AdminLogin onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="bg-dark-500 min-h-screen">
      <Navigation />
      
      <section className="pt-32 pb-20">
        <div className="container-premium">
          {/* Header */}
          <div className="text-center mb-8">
            <Link to="/blog" className="inline-flex items-center gap-2 text-white/60 hover:text-gold-500 transition-colors mb-4">
              <ArrowLeft className="w-4 h-4" /> Back to Blog
            </Link>
            <h1 className="text-3xl md:text-4xl font-bold text-white">Blog Admin</h1>
            <p className="text-white/60 mt-2">Manage posts and categories</p>
          </div>
          
          {/* Tabs */}
          <div className="flex justify-center gap-4 mb-8">
            <button onClick={() => setActiveTab("posts")}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeTab === "posts" ? "bg-gold-500 text-dark-500" : "bg-dark-400 text-white/60 hover:text-white"}`}>
              Posts ({posts.length})
            </button>
            <button onClick={() => setActiveTab("categories")}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${activeTab === "categories" ? "bg-gold-500 text-dark-500" : "bg-dark-400 text-white/60 hover:text-white"}`}>
              Categories ({categoryNames.length})
            </button>
          </div>

          {/* Message */}
          <AnimatePresence>
            {message.text && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                className={`mb-6 p-4 rounded-xl ${message.type === 'success' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                {message.text}
              </motion.div>
            )}
          </AnimatePresence>

          {/* ===== CATEGORIES TAB ===== */}
          {activeTab === "categories" && (
            <div className="max-w-2xl mx-auto">
              <div className="premium-card p-6 rounded-2xl mb-6">
                <h2 className="text-lg font-bold text-white mb-4">Add Category</h2>
                <div className="flex gap-3">
                  <input type="text" value={newCategory} onChange={(e) => setNewCategory(e.target.value)}
                    placeholder="Category name" onKeyDown={(e) => e.key === 'Enter' && handleAddCategory()}
                    className="flex-grow px-4 py-3 bg-dark-300 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-gold-500 focus:outline-none" />
                  <button onClick={handleAddCategory} className="btn-premium px-6 flex items-center gap-2">
                    <Plus className="w-4 h-4" /> Add
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                {categoryNames.map((cat, i) => {
                  const catObj = categories[i];
                  const slug = typeof catObj === 'string' ? catObj.toLowerCase().replace(/\s+/g, '-') : catObj.slug;
                  return (
                    <div key={i} className="premium-card p-4 rounded-xl flex items-center justify-between">
                      <span className="text-white font-medium">{cat}</span>
                      <button onClick={() => handleDeleteCategory(slug)}
                        className="p-2 text-white/40 hover:text-red-500 transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
                {categoryNames.length === 0 && <p className="text-white/40 text-center py-8">No categories yet</p>}
              </div>
            </div>
          )}

          {/* ===== POSTS TAB ===== */}
          {activeTab === "posts" && (
            <>
              {!isCreating && !editingPost && (
                <div className="text-center mb-8">
                  <button onClick={handleCreate} className="btn-premium inline-flex items-center gap-2">
                    <Plus className="w-5 h-5" /> New Post
                  </button>
                </div>
              )}

              {/* Editor Form */}
              <AnimatePresence>
                {(isCreating || editingPost) && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mb-8">
                    <div className="premium-card p-6 md:p-8 rounded-2xl">
                      <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-white">{editingPost ? 'Edit Post' : 'Create New Post'}</h2>
                        <button onClick={resetForm} className="p-2 text-white/60 hover:text-white transition-colors"><X className="w-5 h-5" /></button>
                      </div>
                      
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-white/80 text-sm font-medium mb-2">Title *</label>
                            <input type="text" name="title" value={formData.title} onChange={handleChange} required
                              className="w-full px-4 py-3 bg-dark-300 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-gold-500 focus:outline-none" placeholder="Post title" />
                          </div>
                          <div>
                            <label className="block text-white/80 text-sm font-medium mb-2">Slug *</label>
                            <input type="text" name="slug" value={formData.slug} onChange={handleChange} required
                              className="w-full px-4 py-3 bg-dark-300 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-gold-500 focus:outline-none" placeholder="post-url-slug" />
                          </div>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-white/80 text-sm font-medium mb-2">Category *</label>
                            <select name="category" value={formData.category} onChange={handleChange} required
                              className="w-full px-4 py-3 bg-dark-300 border border-white/10 rounded-xl text-white focus:border-gold-500 focus:outline-none">
                              <option value="">Select category</option>
                              {categoryNames.map((cat) => (<option key={cat} value={cat}>{cat}</option>))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-white/80 text-sm font-medium mb-2">Author</label>
                            <input type="text" name="author" value={formData.author} onChange={handleChange}
                              className="w-full px-4 py-3 bg-dark-300 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-gold-500 focus:outline-none" placeholder="Author name" />
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-white/80 text-sm font-medium mb-2">Featured Image URL</label>
                          <input type="url" name="image_url" value={formData.image_url} onChange={handleChange}
                            className="w-full px-4 py-3 bg-dark-300 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-gold-500 focus:outline-none" placeholder="https://example.com/image.jpg" />
                        </div>
                        
                        <div>
                          <label className="block text-white/80 text-sm font-medium mb-2">Excerpt *</label>
                          <textarea name="excerpt" value={formData.excerpt} onChange={handleChange} required rows={2}
                            className="w-full px-4 py-3 bg-dark-300 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-gold-500 focus:outline-none resize-none" placeholder="Brief summary of the post..." />
                        </div>
                        
                        <div>
                          <label className="block text-white/80 text-sm font-medium mb-2">Content * (Markdown supported)</label>
                          <textarea name="content" value={formData.content} onChange={handleChange} required rows={12}
                            className="w-full px-4 py-3 bg-dark-300 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-gold-500 focus:outline-none resize-y font-mono text-sm"
                            placeholder="## Heading&#10;### Subheading&#10;**bold** *italic*&#10;- list item&#10;[link](url)" />
                        </div>
                        
                        {/* SEO Meta Tags */}
                        <div className="premium-card p-4 rounded-xl bg-dark-300/50">
                          <label className="block text-white/80 text-sm font-medium mb-3">SEO Meta Tags</label>
                          <div className="space-y-4">
                            <div>
                              <label className="block text-white/50 text-xs mb-1">Meta Title <span className="text-white/30">(leave empty to use post title)</span></label>
                              <input type="text" name="meta_title" value={formData.meta_title} onChange={handleChange}
                                className="w-full px-4 py-2 bg-dark-400 border border-white/10 rounded-lg text-white placeholder-white/30 focus:border-gold-500 focus:outline-none text-sm" 
                                placeholder={formData.title || "Custom meta title for Google"} />
                              <p className="text-white/30 text-xs mt-1">{(formData.meta_title || formData.title || "").length}/60 characters</p>
                            </div>
                            <div>
                              <label className="block text-white/50 text-xs mb-1">Meta Description <span className="text-white/30">(leave empty to use excerpt)</span></label>
                              <textarea name="meta_description" value={formData.meta_description} onChange={handleChange} rows={2}
                                className="w-full px-4 py-2 bg-dark-400 border border-white/10 rounded-lg text-white placeholder-white/30 focus:border-gold-500 focus:outline-none text-sm resize-none"
                                placeholder={formData.excerpt || "Custom meta description for Google"} />
                              <p className="text-white/30 text-xs mt-1">{(formData.meta_description || formData.excerpt || "").length}/160 characters</p>
                            </div>
                          </div>
                        </div>
                        
                        {/* Publication Status */}
                        <div className="premium-card p-4 rounded-xl bg-dark-300/50">
                          <label className="block text-white/80 text-sm font-medium mb-3">Publication</label>
                          <div className="flex flex-wrap gap-3 mb-4">
                            <button type="button" onClick={() => handleStatusChange("published")}
                              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${formData.status === "published" ? "bg-green-500/20 text-green-400 border border-green-500/40" : "bg-dark-400 text-white/50 border border-white/10 hover:border-white/20"}`}>
                              <Check className="w-4 h-4 inline mr-1" /> Publish Now
                            </button>
                            <button type="button" onClick={() => handleStatusChange("scheduled")}
                              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${formData.status === "scheduled" ? "bg-blue-500/20 text-blue-400 border border-blue-500/40" : "bg-dark-400 text-white/50 border border-white/10 hover:border-white/20"}`}>
                              <Clock className="w-4 h-4 inline mr-1" /> Schedule
                            </button>
                            <button type="button" onClick={() => handleStatusChange("draft")}
                              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${formData.status === "draft" ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/40" : "bg-dark-400 text-white/50 border border-white/10 hover:border-white/20"}`}>
                              <EyeOff className="w-4 h-4 inline mr-1" /> Draft
                            </button>
                          </div>
                          
                          {formData.status === "scheduled" && (
                            <div>
                              <label className="block text-white/60 text-xs mb-1">Publish Date & Time (UTC)</label>
                              <input type="datetime-local" name="scheduled_date" value={formData.scheduled_date}
                                onChange={(e) => setFormData(prev => ({ ...prev, scheduled_date: e.target.value ? new Date(e.target.value).toISOString() : "" }))}
                                className="px-4 py-2 bg-dark-400 border border-white/10 rounded-lg text-white focus:border-gold-500 focus:outline-none" />
                            </div>
                          )}
                        </div>
                        
                        <div className="flex gap-4">
                          <button type="submit" disabled={saving} className="btn-premium inline-flex items-center gap-2">
                            {saving ? (<><Loader2 className="w-5 h-5 animate-spin" /> Saving...</>) : (<><Save className="w-5 h-5" /> {editingPost ? 'Update' : 'Create'}</>)}
                          </button>
                          <button type="button" onClick={resetForm} className="px-6 py-3 bg-dark-300 text-white rounded-xl hover:bg-dark-100 transition-colors">Cancel</button>
                        </div>
                      </form>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* Posts List */}
              {loading ? (
                <div className="flex justify-center py-20"><Loader2 className="w-8 h-8 text-gold-500 animate-spin" /></div>
              ) : posts.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-white/60 mb-4">No blog posts yet.</p>
                  <button onClick={handleCreate} className="btn-premium">Create Your First Post</button>
                </div>
              ) : (
                <div className="space-y-4">
                  {posts.map((post) => {
                    const badge = getStatusBadge(post);
                    return (
                      <motion.div key={post.id} layout className="premium-card p-4 md:p-6 rounded-xl">
                        <div className="flex flex-col md:flex-row gap-4">
                          {post.image_url && (
                            <div className="w-full md:w-32 h-24 rounded-lg overflow-hidden flex-shrink-0">
                              <img src={post.image_url} alt={post.title} className="w-full h-full object-cover" />
                            </div>
                          )}
                          <div className="flex-grow">
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <div className="flex items-center gap-2 mb-2">
                                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${badge.cls}`}>{badge.label}</span>
                                  <span className="px-2 py-0.5 bg-gold-500/10 text-gold-500 rounded text-xs">{post.category}</span>
                                </div>
                                <h3 className="text-lg font-semibold text-white mb-1 line-clamp-1">{post.title}</h3>
                                <p className="text-white/50 text-sm line-clamp-2">{post.excerpt}</p>
                                <div className="flex items-center gap-4 mt-2 text-white/40 text-sm">
                                  <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {formatDate(post.created_at)}</span>
                                  <span>By {post.author}</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <Link to={`/blog/${post.slug}`} target="_blank" className="p-2 text-white/60 hover:text-gold-500 transition-colors" title="View"><Eye className="w-5 h-5" /></Link>
                                <button onClick={() => handleEdit(post)} className="p-2 text-white/60 hover:text-gold-500 transition-colors" title="Edit"><Edit className="w-5 h-5" /></button>
                                <button onClick={() => handleDelete(post.id)} className="p-2 text-white/60 hover:text-red-500 transition-colors" title="Delete"><Trash2 className="w-5 h-5" /></button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default BlogAdminPage;
