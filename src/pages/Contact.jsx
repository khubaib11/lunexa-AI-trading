import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  EnvelopeSimple, 
  Phone, 
  MapPin, 
  Clock,
  TwitterLogo,
  LinkedinLogo,
  DiscordLogo
} from '@phosphor-icons/react'
import './Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
      
      // Reset status after 5 seconds
      setTimeout(() => setSubmitStatus(null), 5000)
    }, 2000)
  }

  const contactInfo = [
    {
      icon: EnvelopeSimple,
      title: 'Email Us',
      details: ['hello@lunexa.com', 'support@lunexa.com'],
      description: 'Send us an email and we\'ll respond within 24 hours'
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+1 (555) 123-4567', '+1 (555) 987-6543'],
      description: 'Available Monday to Friday, 9 AM to 6 PM PST'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['123 Innovation Drive', 'San Francisco, CA 94105'],
      description: 'Our headquarters in the heart of Silicon Valley'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      details: ['Mon - Fri: 9 AM - 6 PM PST', 'Sat - Sun: Closed'],
      description: '24/7 support available for Pro and Enterprise users'
    }
  ]

  const socialLinks = [
    { icon: TwitterLogo, href: '#', name: 'Twitter', handle: '@lunexa' },
    { icon: LinkedinLogo, href: '#', name: 'LinkedIn', handle: '/company/lunexa' },
    { icon: DiscordLogo, href: '#', name: 'Discord', handle: 'Join our community' }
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
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero section">
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
          >
            <h1>Get in Touch</h1>
            <p className="hero-subtitle">
              Have questions about AI trading? Need help getting started? 
              Our team is here to help you succeed.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="contact-main section">
        <div className="container">
          <motion.div
            className="contact-content"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.div className="contact-form-section" variants={itemVariants}>
              <h2>Send us a Message</h2>
              <form className="contact-form glass-card" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="form-input"
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="form-input"
                      placeholder="Enter your email address"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                    className="form-input"
                  >
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="support">Technical Support</option>
                    <option value="sales">Sales & Pricing</option>
                    <option value="partnership">Partnership</option>
                    <option value="press">Press & Media</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    className="form-input form-textarea"
                    placeholder="Tell us how we can help you..."
                    rows="6"
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  className="neuro-button primary large full-width"
                  disabled={isSubmitting}
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </motion.button>

                {submitStatus === 'success' && (
                  <motion.div
                    className="form-success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    ✅ Thank you! Your message has been sent successfully. We'll get back to you soon.
                  </motion.div>
                )}
              </form>
            </motion.div>

            <motion.div className="contact-info-section" variants={itemVariants}>
              <h2>Contact Information</h2>
              <div className="contact-info-grid">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    className="contact-info-card glass-card"
                    variants={itemVariants}
                    whileHover={{ y: -5 }}
                  >
                    <div className="info-icon">
                      <info.icon size={32} weight="light" />
                    </div>
                    <h3>{info.title}</h3>
                    <div className="info-details">
                      {info.details.map((detail, idx) => (
                        <p key={idx} className="info-detail">{detail}</p>
                      ))}
                    </div>
                    <p className="info-description">{info.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Social & Community */}
      <section className="contact-social section">
        <div className="container">
          <motion.div
            className="social-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2>Join Our Community</h2>
            <p>Connect with us on social media and join thousands of traders in our community</p>
            
            <div className="social-links-grid">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="social-link-card glass-card"
                  whileHover={{ y: -5, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <social.icon size={40} />
                  <h3>{social.name}</h3>
                  <p>{social.handle}</p>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Quick Links */}
      <section className="contact-faq section">
        <div className="container">
          <motion.div
            className="faq-content glass-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2>Quick Answers</h2>
            <p>Looking for immediate help? Check out our most common questions:</p>
            
            <div className="faq-links">
              <motion.a href="#" className="faq-link" whileHover={{ x: 5 }}>
                How do I get started with Lunexa? →
              </motion.a>
              <motion.a href="#" className="faq-link" whileHover={{ x: 5 }}>
                Is my cryptocurrency safe? →
              </motion.a>
              <motion.a href="#" className="faq-link" whileHover={{ x: 5 }}>
                What exchanges do you support? →
              </motion.a>
              <motion.a href="#" className="faq-link" whileHover={{ x: 5 }}>
                How much can I expect to earn? →
              </motion.a>
            </div>

            <motion.button
              className="neuro-button secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View All FAQs
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Contact
