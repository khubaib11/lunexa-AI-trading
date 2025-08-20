import React from 'react'
import { motion } from 'framer-motion'
import { 
  Calendar, 
  Clock, 
  User, 
  ArrowRight,
  TrendUp,
  Brain,
  Shield,
  Lightbulb
} from '@phosphor-icons/react'
import './Blog.css'

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "The Future of AI in Cryptocurrency Trading: What to Expect in 2024",
      excerpt: "Explore the latest developments in AI trading technology and how machine learning is revolutionizing the cryptocurrency market. From predictive analytics to risk management, discover what's coming next.",
      content: "Artificial Intelligence has fundamentally transformed how we approach cryptocurrency trading. As we move into 2024, several key trends are emerging that will shape the future of AI-powered trading platforms...",
      author: "Sarah Chen",
      date: "2024-01-15",
      readTime: "8 min read",
      category: "AI Technology",
      icon: Brain,
      featured: true
    },
    {
      id: 2,
      title: "Risk Management Strategies for Automated Crypto Trading",
      excerpt: "Learn essential risk management techniques that can protect your investments while maximizing returns in volatile cryptocurrency markets. Discover how AI can help minimize losses and optimize portfolio performance.",
      content: "Risk management is the cornerstone of successful cryptocurrency trading. With the inherent volatility of digital assets, having robust risk management strategies becomes even more critical...",
      author: "Marcus Rodriguez",
      date: "2024-01-10",
      readTime: "6 min read",
      category: "Risk Management",
      icon: Shield,
      featured: false
    },
    {
      id: 3,
      title: "Market Analysis: How AI Predicts Crypto Price Movements",
      excerpt: "Dive deep into the algorithms and data sources that power AI trading decisions. Understand how machine learning models analyze market sentiment, technical indicators, and news events to predict price movements.",
      content: "Understanding how AI predicts cryptocurrency price movements requires examining the complex interplay of various data sources and analytical techniques...",
      author: "Emily Watson",
      date: "2024-01-05",
      readTime: "10 min read",
      category: "Market Analysis",
      icon: TrendUp,
      featured: false
    },
    {
      id: 4,
      title: "Getting Started with AI Trading: A Beginner's Complete Guide",
      excerpt: "New to AI trading? This comprehensive guide covers everything you need to know to start your automated trading journey, from setting up your first bot to understanding key metrics and performance indicators.",
      content: "Starting your journey with AI trading can seem overwhelming, but with the right guidance and understanding of fundamental concepts, anyone can begin leveraging artificial intelligence for cryptocurrency trading...",
      author: "David Kim",
      date: "2023-12-28",
      readTime: "12 min read",
      category: "Beginner Guide",
      icon: Lightbulb,
      featured: false
    }
  ]

  const categories = ["All", "AI Technology", "Risk Management", "Market Analysis", "Beginner Guide"]
  const [selectedCategory, setSelectedCategory] = React.useState("All")

  const filteredPosts = selectedCategory === "All" 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.4, 0, 0.2, 1]
      }
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  return (
    <div className="blog-page">
      {/* Hero Section */}
      <section className="blog-hero section">
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
          >
            <h1>Lunexa Blog</h1>
            <p className="hero-subtitle">
              Insights, strategies, and updates from the world of AI-powered cryptocurrency trading. 
              Stay ahead of the market with expert analysis and cutting-edge research.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="blog-filters section">
        <div className="container">
          <motion.div
            className="filter-tabs"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {categories.map((category) => (
              <motion.button
                key={category}
                className={`filter-tab ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Post */}
      {selectedCategory === "All" && (
        <section className="featured-post section">
          <div className="container">
            <motion.div
              className="featured-content"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="featured-badge">
                <span>Featured Article</span>
              </div>
              
              <motion.article 
                className="featured-article glass-card"
                whileHover={{ y: -5 }}
              >
                <div className="article-content">
                  <div className="article-meta">
                    <div className="article-category">
                      {React.createElement(blogPosts[0].icon, { size: 16 })}
                      <span>{blogPosts[0].category}</span>
                    </div>
                    <div className="article-date">
                      <Calendar size={16} />
                      <span>{formatDate(blogPosts[0].date)}</span>
                    </div>
                  </div>

                  <h2 className="article-title">{blogPosts[0].title}</h2>
                  <p className="article-excerpt">{blogPosts[0].excerpt}</p>

                  <div className="article-footer">
                    <div className="article-author">
                      <User size={16} />
                      <span>{blogPosts[0].author}</span>
                    </div>
                    <div className="article-read-time">
                      <Clock size={16} />
                      <span>{blogPosts[0].readTime}</span>
                    </div>
                  </div>

                  <motion.button
                    className="read-more-btn"
                    whileHover={{ x: 5 }}
                  >
                    Read Full Article
                    <ArrowRight size={16} />
                  </motion.button>
                </div>

                <div className="article-visual">
                  <div className="article-image">
                    {React.createElement(blogPosts[0].icon, { size: 64 })}
                  </div>
                </div>
              </motion.article>
            </motion.div>
          </div>
        </section>
      )}

      {/* Blog Posts Grid */}
      <section className="blog-posts section">
        <div className="container">
          <motion.div
            className="posts-grid"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {filteredPosts.slice(selectedCategory === "All" ? 1 : 0).map((post) => (
              <motion.article
                key={post.id}
                className="blog-post-card glass-card"
                variants={itemVariants}
                whileHover={{ y: -8 }}
              >
                <div className="post-header">
                  <div className="post-icon">
                    <post.icon size={32} />
                  </div>
                  <div className="post-category">{post.category}</div>
                </div>

                <div className="post-content">
                  <h3 className="post-title">{post.title}</h3>
                  <p className="post-excerpt">{post.excerpt}</p>
                </div>

                <div className="post-footer">
                  <div className="post-meta">
                    <div className="post-author">
                      <User size={14} />
                      <span>{post.author}</span>
                    </div>
                    <div className="post-date">
                      <Calendar size={14} />
                      <span>{formatDate(post.date)}</span>
                    </div>
                    <div className="post-read-time">
                      <Clock size={14} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <motion.button
                    className="post-read-btn"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Read More
                    <ArrowRight size={14} />
                  </motion.button>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="blog-newsletter section">
        <div className="container">
          <motion.div
            className="newsletter-content glass-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2>Stay Updated</h2>
            <p>
              Get the latest insights on AI trading, market analysis, and cryptocurrency trends 
              delivered straight to your inbox.
            </p>
            
            <div className="newsletter-form">
              <input 
                type="email" 
                placeholder="Enter your email address"
                className="newsletter-input"
              />
              <motion.button
                className="neuro-button primary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </div>

            <p className="newsletter-disclaimer">
              Join 10,000+ traders already subscribed. Unsubscribe anytime.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Blog
