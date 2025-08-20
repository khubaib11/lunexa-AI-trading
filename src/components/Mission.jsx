import React from 'react'
import { motion } from 'framer-motion'
import { Target, Users, Globe, Lightbulb } from '@phosphor-icons/react'
import './Mission.css'

const Mission = () => {
  const values = [
    {
      icon: Target,
      title: "Precision",
      description: "Every trade executed with mathematical precision and data-driven insights"
    },
    {
      icon: Users,
      title: "Accessibility",
      description: "Making advanced AI trading accessible to everyone, regardless of experience"
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "Democratizing financial opportunities across all markets worldwide"
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Continuously pushing the boundaries of AI and financial technology"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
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
    <section className="mission section">
      <div className="container">
        <motion.div
          className="mission-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="mission-main">
            <motion.div className="mission-text" variants={itemVariants}>
              <h2>Our Mission</h2>
              <h3 className="mission-statement">
                Empowering the next generation of traders with 
                <span className="gradient-text"> intelligent AI technology</span>
              </h3>
              <p className="mission-description">
                At Lunexa, we believe that everyone deserves access to sophisticated trading tools 
                that were once exclusive to institutional investors. Our mission is to democratize 
                financial markets through cutting-edge artificial intelligence, making profitable 
                trading strategies accessible to individuals worldwide.
              </p>
              <p className="mission-vision">
                We envision a future where AI-powered trading levels the playing field, enabling 
                anyone to participate in global financial markets with confidence and success. 
                Through continuous innovation and unwavering commitment to our users, we're building 
                the foundation for a more inclusive financial ecosystem.
              </p>
            </motion.div>

            <motion.div className="mission-visual" variants={itemVariants}>
              <div className="mission-graphic">
                <div className="central-node">
                  <div className="node-core">
                    <span>AI</span>
                  </div>
                  <div className="node-rings">
                    <div className="ring ring-1"></div>
                    <div className="ring ring-2"></div>
                    <div className="ring ring-3"></div>
                  </div>
                </div>
                
                <div className="connection-nodes">
                  <div className="connection-node node-1">
                    <Target size={20} />
                  </div>
                  <div className="connection-node node-2">
                    <Users size={20} />
                  </div>
                  <div className="connection-node node-3">
                    <Globe size={20} />
                  </div>
                  <div className="connection-node node-4">
                    <Lightbulb size={20} />
                  </div>
                </div>

                <div className="connection-lines">
                  <div className="line line-1"></div>
                  <div className="line line-2"></div>
                  <div className="line line-3"></div>
                  <div className="line line-4"></div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div className="mission-values" variants={containerVariants}>
            <motion.h3 variants={itemVariants}>Our Core Values</motion.h3>
            <div className="values-grid">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  className="value-card glass-card"
                  variants={itemVariants}
                  whileHover={{ 
                    y: -5,
                    transition: { duration: 0.3 }
                  }}
                >
                  <div className="value-icon">
                    <value.icon size={32} weight="light" />
                  </div>
                  <h4 className="value-title">{value.title}</h4>
                  <p className="value-description">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div className="mission-stats" variants={itemVariants}>
            <div className="stats-row">
              <div className="stat-block">
                <div className="stat-number">2019</div>
                <div className="stat-label">Founded</div>
              </div>
              <div className="stat-block">
                <div className="stat-number">50K+</div>
                <div className="stat-label">Active Users</div>
              </div>
              <div className="stat-block">
                <div className="stat-number">150+</div>
                <div className="stat-label">Countries</div>
              </div>
              <div className="stat-block">
                <div className="stat-number">$2.3B+</div>
                <div className="stat-label">Trading Volume</div>
              </div>
            </div>
          </motion.div>

          <motion.div className="mission-cta" variants={itemVariants}>
            <h3>Join Our Mission</h3>
            <p>Be part of the financial revolution and start your AI-powered trading journey today</p>
            <motion.button
              className="neuro-button primary large"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Trading Now
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Mission
