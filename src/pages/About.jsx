import React from 'react'
import { motion } from 'framer-motion'
import { 
  Target, 
  Users, 
  Lightbulb, 
  TrendUp, 
  Shield, 
  Globe,
  LinkedinLogo,
  TwitterLogo
} from '@phosphor-icons/react'
import './About.css'

const About = () => {
  const teamMembers = [
    {
      name: "Sarah Chen",
      role: "CEO & Co-Founder",
      bio: "Former Goldman Sachs quantitative analyst with 15+ years in algorithmic trading. PhD in Computer Science from Stanford.",
      image: "SC",
      social: {
        linkedin: "#",
        twitter: "#"
      }
    },
    {
      name: "Marcus Rodriguez",
      role: "CTO & Co-Founder",
      bio: "Ex-Google AI researcher specializing in machine learning and financial modeling. Led AI initiatives at top fintech companies.",
      image: "MR",
      social: {
        linkedin: "#",
        twitter: "#"
      }
    },
    {
      name: "Emily Watson",
      role: "Head of AI Research",
      bio: "Former MIT professor with expertise in deep learning and neural networks. Published 50+ papers on AI applications in finance.",
      image: "EW",
      social: {
        linkedin: "#",
        twitter: "#"
      }
    },
    {
      name: "David Kim",
      role: "Head of Security",
      bio: "Cybersecurity expert with background at NSA and leading financial institutions. Ensures enterprise-grade security for all systems.",
      image: "DK",
      social: {
        linkedin: "#",
        twitter: "#"
      }
    }
  ]

  const values = [
    {
      icon: Target,
      title: "Precision",
      description: "Every algorithm is meticulously crafted and tested to ensure maximum accuracy and reliability in all market conditions."
    },
    {
      icon: Users,
      title: "Accessibility",
      description: "We believe advanced trading technology should be accessible to everyone, not just institutional investors."
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Continuously pushing the boundaries of what's possible with AI and machine learning in financial markets."
    },
    {
      icon: Shield,
      title: "Security",
      description: "Bank-grade security and compliance standards protect our users' data and investments at all times."
    }
  ]

  const milestones = [
    {
      year: "2019",
      title: "Company Founded",
      description: "Lunexa was founded with the vision of democratizing AI-powered trading for retail investors."
    },
    {
      year: "2020",
      title: "First AI Model",
      description: "Launched our first proprietary AI trading algorithm with initial beta testing group of 100 users."
    },
    {
      year: "2021",
      title: "Series A Funding",
      description: "Raised $15M in Series A funding from leading venture capital firms to accelerate development."
    },
    {
      year: "2022",
      title: "Platform Launch",
      description: "Officially launched Lunexa platform to the public with advanced AI trading capabilities."
    },
    {
      year: "2023",
      title: "Global Expansion",
      description: "Expanded to 50+ countries and reached 25,000 active traders on the platform."
    },
    {
      year: "2024",
      title: "AI Breakthrough",
      description: "Achieved industry-leading 247% average annual returns with our latest AI model iteration."
    }
  ]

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

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero section">
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
          >
            <h1>About Lunexa</h1>
            <p className="hero-subtitle">
              We're on a mission to democratize financial markets through cutting-edge AI technology, 
              making sophisticated trading strategies accessible to everyone.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Story */}
      <section className="company-story section">
        <div className="container">
          <motion.div
            className="story-content"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div className="story-text" variants={itemVariants}>
              <h2>Our Story</h2>
              <p>
                Lunexa was born from a simple yet powerful idea: what if advanced AI trading technology, 
                once exclusive to Wall Street giants, could be accessible to individual investors worldwide?
              </p>
              <p>
                Our founders, veterans of Goldman Sachs and Google AI, witnessed firsthand how institutional 
                investors leveraged sophisticated algorithms to generate consistent profits while retail 
                investors were left with basic tools and outdated strategies.
              </p>
              <p>
                In 2019, we set out to level the playing field. Today, Lunexa empowers over 50,000 traders 
                across 150+ countries with AI technology that rivals the most advanced institutional systems.
              </p>
            </motion.div>

            <motion.div className="story-stats" variants={itemVariants}>
              <div className="stats-grid">
                <div className="stat-item">
                  <TrendUp size={32} className="stat-icon" />
                  <div className="stat-number">247%</div>
                  <div className="stat-label">Avg. Annual Returns</div>
                </div>
                <div className="stat-item">
                  <Users size={32} className="stat-icon" />
                  <div className="stat-number">50K+</div>
                  <div className="stat-label">Active Traders</div>
                </div>
                <div className="stat-item">
                  <Globe size={32} className="stat-icon" />
                  <div className="stat-number">150+</div>
                  <div className="stat-label">Countries</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="company-values section">
        <div className="container">
          <motion.div
            className="values-content"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.h2 variants={itemVariants}>Our Values</motion.h2>
            <div className="values-grid">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  className="value-card glass-card"
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                >
                  <div className="value-icon">
                    <value.icon size={40} weight="light" />
                  </div>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="company-timeline section">
        <div className="container">
          <motion.div
            className="timeline-content"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.h2 variants={itemVariants}>Our Journey</motion.h2>
            <div className="timeline">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  className="timeline-item"
                  variants={itemVariants}
                >
                  <div className="timeline-marker">
                    <span>{milestone.year}</span>
                  </div>
                  <div className="timeline-content-item glass-card">
                    <h3>{milestone.title}</h3>
                    <p>{milestone.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="company-team section">
        <div className="container">
          <motion.div
            className="team-content"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.h2 variants={itemVariants}>Meet Our Team</motion.h2>
            <motion.p className="team-subtitle" variants={itemVariants}>
              World-class experts in AI, finance, and technology working together to revolutionize trading
            </motion.p>
            
            <div className="team-grid">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={index}
                  className="team-card glass-card"
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                >
                  <div className="member-avatar">
                    {member.image}
                  </div>
                  <h3>{member.name}</h3>
                  <h4>{member.role}</h4>
                  <p>{member.bio}</p>
                  <div className="member-social">
                    <a href={member.social.linkedin} className="social-link">
                      <LinkedinLogo size={20} />
                    </a>
                    <a href={member.social.twitter} className="social-link">
                      <TwitterLogo size={20} />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta section">
        <div className="container">
          <motion.div
            className="cta-content glass-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2>Join Our Mission</h2>
            <p>
              Be part of the financial revolution. Start your AI-powered trading journey today 
              and join thousands of successful traders worldwide.
            </p>
            <motion.button
              className="neuro-button primary large"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started Now
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default About
