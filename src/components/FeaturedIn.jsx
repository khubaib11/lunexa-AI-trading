import React from 'react'
import { motion } from 'framer-motion'
import './FeaturedIn.css'

const FeaturedIn = () => {
  const publications = [
    { name: 'TechCrunch', logo: 'TC' },
    { name: 'Forbes', logo: 'FORBES' },
    { name: 'Bloomberg', logo: 'BLOOMBERG' },
    { name: 'Reuters', logo: 'REUTERS' },
    { name: 'Wall Street Journal', logo: 'WSJ' },
    { name: 'Financial Times', logo: 'FT' }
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
    <section className="featured-in section ">
      <div className="container">
        <motion.div
          className="featured-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h3 className="featured-title" variants={itemVariants}>
            Trusted by Industry Leaders
          </motion.h3>
          
          <motion.p className="featured-subtitle" variants={itemVariants}>
            Featured in top financial and technology publications worldwide
          </motion.p>

          <motion.div className="publications-grid" variants={containerVariants}>
            {publications.map((pub, index) => (
              <motion.div
                key={pub.name}
                className="publication-item glass-card"
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  transition: { duration: 0.2 }
                }}
              >
                <div className="publication-logo">
                  {pub.logo}
                </div>
                <div className="publication-name">{pub.name}</div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div className="featured-stats" variants={containerVariants}>
            <motion.div className="stat-card glass-card" variants={itemVariants}>
              <div className="stat-number">50K+</div>
              <div className="stat-label">Active Traders</div>
            </motion.div>
            <motion.div className="stat-card glass-card" variants={itemVariants}>
              <div className="stat-number">$2.3B+</div>
              <div className="stat-label">Trading Volume</div>
            </motion.div>
            <motion.div className="stat-card glass-card" variants={itemVariants}>
              <div className="stat-number">150+</div>
              <div className="stat-label">Countries</div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default FeaturedIn
