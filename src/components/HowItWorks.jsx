import React from 'react'
import { motion } from 'framer-motion'
import { Wallet, Robot, Lightning, ArrowRight } from '@phosphor-icons/react'
import './HowItWorks.css'

const HowItWorks = () => {
  const steps = [
    {
      id: 1,
      icon: Wallet,
      title: "Connect Wallet",
      description: "Securely link your crypto wallet to our platform with enterprise-grade encryption and multi-layer security protocols.",
      features: ["Bank-level security", "Multiple wallet support", "Instant connection"],
      image: "wallet-connect"
    },
    {
      id: 2,
      icon: Robot,
      title: "Set Up AI Assistant",
      description: "Configure your personal AI trading assistant with custom risk parameters, investment goals, and trading preferences.",
      features: ["Custom risk settings", "Goal-based strategies", "24/7 monitoring"],
      image: "ai-setup"
    },
    {
      id: 3,
      icon: Lightning,
      title: "Automate Trading",
      description: "Let our advanced AI execute trades automatically, optimizing for maximum returns while managing risk intelligently.",
      features: ["Real-time execution", "Smart risk management", "Continuous optimization"],
      image: "auto-trading"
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

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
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
    <section className="how-it-works section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>How It Works</h2>
          <p>Get started with Lunexa in three simple steps and begin your journey to automated crypto trading success</p>
        </motion.div>

        <motion.div
          className="steps-container"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {steps.map((step, index) => (
            <React.Fragment key={step.id}>
              <motion.div
                className="step-card glass-card"
                variants={cardVariants}
                whileHover={{ 
                  y: -10,
                  transition: { duration: 0.3 }
                }}
              >
                <div className="step-number">
                  <span>{step.id}</span>
                </div>

                <div className="step-icon">
                  <step.icon size={48} weight="light" />
                </div>

                <div className="step-content">
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-description">{step.description}</p>

                  <ul className="step-features">
                    {step.features.map((feature, idx) => (
                      <li key={idx} className="feature-item">
                        <div className="feature-dot"></div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="step-visual">
                  <div className={`step-image ${step.image}`}>
                    {step.image === 'wallet-connect' && (
                      <div className="wallet-visual">
                        <div className="wallet-icon">
                          <Wallet size={32} />
                        </div>
                        <div className="connection-line"></div>
                        <div className="platform-icon">L</div>
                      </div>
                    )}
                    
                    {step.image === 'ai-setup' && (
                      <div className="ai-visual">
                        <div className="ai-brain">
                          <Robot size={32} />
                        </div>
                        <div className="config-panels">
                          <div className="config-panel"></div>
                          <div className="config-panel"></div>
                          <div className="config-panel"></div>
                        </div>
                      </div>
                    )}
                    
                    {step.image === 'auto-trading' && (
                      <div className="trading-visual">
                        <div className="trading-chart">
                          <div className="chart-line"></div>
                          <div className="trading-signals">
                            <div className="signal buy"></div>
                            <div className="signal sell"></div>
                            <div className="signal buy"></div>
                          </div>
                        </div>
                        <Lightning size={24} className="lightning-icon" />
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>

              {index < steps.length - 1 && (
                <motion.div
                  className="step-connector"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.2, duration: 0.5 }}
                >
                  <ArrowRight size={24} weight="light" />
                </motion.div>
              )}
            </React.Fragment>
          ))}
        </motion.div>

        <motion.div
          className="how-it-works-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <h3>Ready to Get Started?</h3>
          <p>Join thousands of traders who are already using AI to maximize their crypto investments</p>
          <motion.button
            className="neuro-button primary large"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Your Free Trial
            <ArrowRight size={20} className="button-icon" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default HowItWorks
