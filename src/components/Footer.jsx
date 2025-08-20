import React from 'react'
import { motion } from 'framer-motion'
import { 
  TwitterLogo, 
  LinkedinLogo, 
  GithubLogo, 
  DiscordLogo,
  EnvelopeSimple,
  MapPin,
  Phone
} from '@phosphor-icons/react'
import './Footer.css'

const Footer = () => {
  const footerLinks = {
    product: [
      { name: 'Features', href: '#features' },
      { name: 'Pricing', href: '#pricing' },
      { name: 'How It Works', href: '#how-it-works' },
      { name: 'API Documentation', href: '#' },
      { name: 'Integrations', href: '#' }
    ],
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Careers', href: '#' },
      { name: 'Press Kit', href: '#' },
      { name: 'Contact', href: '/contact' },
      { name: 'Blog', href: '/blog' }
    ],
    support: [
      { name: 'Help Center', href: '#' },
      { name: 'Community', href: '#' },
      { name: 'Status Page', href: '#' },
      { name: 'Bug Reports', href: '#' },
      { name: 'Feature Requests', href: '#' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
      { name: 'Compliance', href: '#' },
      { name: 'Security', href: '#' }
    ]
  }

  const socialLinks = [
    { icon: TwitterLogo, href: 'https://x.com/Khankhubaib089', name: 'Twitter' },
    { icon: LinkedinLogo, href: 'https://www.linkedin.com/in/khubaib-munawar-khan/', name: 'LinkedIn' },
    { icon: GithubLogo, href: 'https://github.com/khubaib11', name: 'GitHub' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1]
      }
    }
  }

  return (
    <footer className="footer">
      <div className="footer-background">
        <div className="footer-gradient"></div>
      </div>
      
      <div className="container">
        <motion.div
          className="footer-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div className="footer-main" variants={itemVariants}>
            <div className="footer-brand">
              <h3 className="footer-logo">Lunexa</h3>
              <p className="footer-description">
                Empowering the next generation of traders with intelligent AI technology. 
                Join thousands of successful traders who trust Lunexa for their crypto investments.
              </p>
              <div className="footer-contact">
                <div className="contact-item">
                  <EnvelopeSimple size={16} />
                  <span>khankhubaib@gmail.com</span>
                </div>
                <div className="contact-item">
                  <Phone size={16} />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="contact-item">
                  <MapPin size={16} />
                  <span>San Francisco, CA</span>
                </div>
              </div>
            </div>

            <div className="footer-links">
              <motion.div className="footer-column" variants={itemVariants}>
                <h4>Product</h4>
                <ul>
                  {footerLinks.product.map((link, index) => (
                    <li key={index}>
                      <a href={link.href}>{link.name}</a>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div className="footer-column" variants={itemVariants}>
                <h4>Company</h4>
                <ul>
                  {footerLinks.company.map((link, index) => (
                    <li key={index}>
                      <a href={link.href}>{link.name}</a>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div className="footer-column" variants={itemVariants}>
                <h4>Support</h4>
                <ul>
                  {footerLinks.support.map((link, index) => (
                    <li key={index}>
                      <a href={link.href}>{link.name}</a>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div className="footer-column" variants={itemVariants}>
                <h4>Legal</h4>
                <ul>
                  {footerLinks.legal.map((link, index) => (
                    <li key={index}>
                      <a href={link.href}>{link.name}</a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </motion.div>

          <motion.div className="footer-newsletter" variants={itemVariants}>
            <h4>Stay Updated</h4>
            <p>Get the latest updates on AI trading strategies and market insights</p>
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
          </motion.div>

          <motion.div className="footer-bottom" variants={itemVariants}>
            <div className="footer-social">
              <span>Follow us:</span>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    className="social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={social.name}
                  >
                    <social.icon size={20} />
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="footer-divider"></div>

            <div className="footer-copyright">
              <div className="copyright-text">
                <p>&copy; 2024 Lunexa. All rights reserved.</p>
                <p className="disclaimer">
                  Trading cryptocurrencies involves substantial risk and may not be suitable for all investors. 
                  Past performance does not guarantee future results.
                </p>
              </div>
              
              <div className="footer-badges">
                <div className="security-badge">
                  <span>🔒 SOC 2 Certified</span>
                </div>
                <div className="security-badge">
                  <span>🛡️ Bank-Grade Security</span>
                </div>
              </div>
            </div>
            {/* add about developer */}
            <div className="footer-developer">
              <p>Developed by Khubaib Khan</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
