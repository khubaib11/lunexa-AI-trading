import React from 'react'
import { motion } from 'framer-motion'
import { 
  Brain, 
  Shield, 
  Lightning, 
  ChartLineUp, 
  Clock, 
  Globe, 
  Lock, 
  TrendUp 
} from '@phosphor-icons/react'
import './Features.css'

const Features = () => {
  const features = [
    {
      id: 1,
      icon: Brain,
      title: "Advanced AI Trading",
      description: "Our proprietary machine learning algorithms analyze market patterns, news sentiment, and technical indicators to make intelligent trading decisions in real-time.",
      highlights: ["Deep Learning Models", "Pattern Recognition", "Sentiment Analysis"],
      color: "purple"
    },
    {
      id: 2,
      icon: Shield,
      title: "Risk Management",
      description: "Sophisticated risk management protocols protect your investments with dynamic stop-losses, position sizing, and portfolio diversification strategies.",
      highlights: ["Dynamic Stop-Loss", "Portfolio Balancing", "Risk Assessment"],
      color: "blue"
    },
    {
      id: 3,
      icon: Lightning,
      title: "Lightning Fast Execution",
      description: "Execute trades in milliseconds with our high-frequency trading infrastructure, ensuring you never miss profitable opportunities in volatile markets.",
      highlights: ["0.1s Execution", "Low Latency", "High Frequency"],
      color: "cyan"
    },
    {
      id: 4,
      icon: ChartLineUp,
      title: "Performance Analytics",
      description: "Comprehensive analytics dashboard provides detailed insights into your trading performance, profit/loss tracking, and strategy optimization recommendations.",
      highlights: ["Real-time Analytics", "Performance Metrics", "Strategy Insights"],
      color: "green"
    }
  ]

  const additionalFeatures = [
    { icon: Clock, text: "24/7 Automated Trading" },
    { icon: Globe, text: "Global Market Access" },
    { icon: Lock, text: "Bank-Grade Security" },
    { icon: TrendUp, text: "Proven Track Record" }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  }

  const cardVariants = {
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

  const getColorClass = (color) => {
    const colorMap = {
      purple: 'feature-purple',
      blue: 'feature-blue',
      cyan: 'feature-cyan',
      green: 'feature-green'
    }
    return colorMap[color] || 'feature-purple'
  }

  return (
    <section className="features section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>Powerful Features</h2>
          <p>Experience the cutting-edge technology that powers successful crypto trading</p>
        </motion.div>

        <motion.div
          className="features-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              className={`feature-card glass-card ${getColorClass(feature.color)}`}
              variants={cardVariants}
              whileHover={{ 
                y: -8,
                transition: { duration: 0.3 }
              }}
            >
              <div className="feature-header">
                <div className="feature-icon">
                  <feature.icon size={40} weight="light" />
                </div>
                <div className="feature-glow"></div>
              </div>

              <div className="feature-content">
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>

                <ul className="feature-highlights">
                  {feature.highlights.map((highlight, index) => (
                    <li key={index} className="highlight-item">
                      <div className="highlight-dot"></div>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="feature-footer">
                <motion.button
                  className="feature-learn-more"
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Learn More →
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="additional-features"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h3>Why Choose Lunexa?</h3>
          <div className="additional-features-grid">
            {additionalFeatures.map((item, index) => (
              <motion.div
                key={index}
                className="additional-feature-item"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
              >
                <item.icon size={24} className="additional-icon" />
                <span>{item.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="features-stats"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="stats-container glass-card">
            <div className="stat-item">
              <div className="stat-number">99.9%</div>
              <div className="stat-label">Uptime</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">0.1s</div>
              <div className="stat-label">Avg Response</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">500+</div>
              <div className="stat-label">Trading Pairs</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">24/7</div>
              <div className="stat-label">Support</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Features
