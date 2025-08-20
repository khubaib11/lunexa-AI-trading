import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, TrendUp, Shield, Lightning } from '@phosphor-icons/react'
import './HeroSection.css'

const HeroSection = () => {
  const navigate = useNavigate()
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

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  }

  return (
    <section className="hero-section">
      <div className="hero-background">
        <div className="hero-gradient"></div>
        <div className="hero-particles">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="particle"
              initial={{ opacity: 0 }}
              animate={{ 
                opacity: [0, 1, 0],
                x: Math.random() * 100 - 50,
                y: Math.random() * 100 - 50
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2
              }}
            />
          ))}
        </div>
      </div>

      <div className="container">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero-text" variants={itemVariants}>
            <motion.h1 className="hero-title" variants={itemVariants}>
              AI-Powered Crypto Trading
              <span className="gradient-text"> Redefined</span>
            </motion.h1>
            
            <motion.p className="hero-subtitle" variants={itemVariants}>
              Experience the future of cryptocurrency trading with our advanced AI algorithms. 
              Maximize your profits while minimizing risks with intelligent automation that never sleeps.
            </motion.p>

            <motion.div className="hero-stats" variants={itemVariants}>
              <div className="stat-item">
                <TrendUp size={24} className="stat-icon" />
                <div>
                  <div className="stat-number">247%</div>
                  <div className="stat-label">Avg. Annual Return</div>
                </div>
              </div>
              <div className="stat-item">
                <Shield size={24} className="stat-icon" />
                <div>
                  <div className="stat-number">99.9%</div>
                  <div className="stat-label">Uptime</div>
                </div>
              </div>
              <div className="stat-item">
                <Lightning size={24} className="stat-icon" />
                <div>
                  <div className="stat-number">0.1s</div>
                  <div className="stat-label">Execution Speed</div>
                </div>
              </div>
            </motion.div>

            <motion.div className="hero-cta" variants={itemVariants}>
              <motion.button
                className="neuro-button primary large"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/dashboard')}
              >
                Start Trading Now
                <ArrowRight size={20} className="button-icon" />
              </motion.button>
              <motion.button
                className="neuro-button secondary"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Watch Demo
              </motion.button>
            </motion.div>
          </motion.div>

          <motion.div className="hero-visual" variants={itemVariants}>
            <motion.div
              className="mockup-container"
              variants={floatingVariants}
              animate="animate"
            >
              <div className="mockup-screen glass-card">
                <div className="mockup-header">
                  <div className="mockup-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                  <div className="mockup-title">Lunexa Dashboard</div>
                </div>
                <div className="mockup-content">
                  <div className="chart-area">
                    <div className="chart-line"></div>
                    <div className="chart-bars">
                      {[...Array(12)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="chart-bar"
                          initial={{ height: 0 }}
                          animate={{ height: `${Math.random() * 80 + 20}%` }}
                          transition={{ delay: i * 0.1, duration: 0.8 }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="trading-cards">
                    <div className="trading-card">
                      <div className="card-header">
                        <span className="crypto-icon btc"></span>
                        <span>BTC/USD</span>
                        <span className="profit positive">+12.4%</span>
                      </div>
                    </div>
                    <div className="trading-card">
                      <div className="card-header">
                        <span className="crypto-icon eth"></span>
                        <span>ETH/USD</span>
                        <span className="profit positive">+8.7%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <motion.div
                className="floating-element profit-badge"
                animate={{
                  y: [-5, 5, -5],
                  rotate: [-2, 2, -2]
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <span className="profit-amount">+$2,847</span>
                <span className="profit-label">Today's Profit</span>
              </motion.div>

              <motion.div
                className="floating-element ai-badge"
                animate={{
                  y: [5, -5, 5],
                  rotate: [1, -1, 1]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
              >
                <Lightning size={16} />
                <span>AI Active</span>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
