import React from 'react'
import { motion } from 'framer-motion'
import { Check, Crown, Lightning, Shield } from '@phosphor-icons/react'
import './Pricing.css'

const Pricing = () => {
  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for beginners to explore AI trading',
      features: [
        'Basic AI trading algorithms',
        'Up to $1,000 trading capital',
        '3 trading pairs',
        'Email support',
        'Basic analytics dashboard',
        'Mobile app access'
      ],
      limitations: [
        'Limited to 10 trades per day',
        'Standard execution speed'
      ],
      buttonText: 'Get Started Free',
      popular: false,
      icon: Shield
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$49',
      period: 'per month',
      description: 'Advanced AI trading for serious traders',
      features: [
        'Advanced AI algorithms',
        'Unlimited trading capital',
        '50+ trading pairs',
        'Priority 24/7 support',
        'Advanced analytics & insights',
        'Mobile & desktop apps',
        'Risk management tools',
        'Custom trading strategies',
        'Real-time market alerts',
        'Portfolio optimization'
      ],
      limitations: [],
      buttonText: 'Start Pro Trial',
      popular: true,
      icon: Crown
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 'Custom',
      period: 'pricing',
      description: 'Institutional-grade AI trading solutions',
      features: [
        'Enterprise AI algorithms',
        'Unlimited everything',
        'All trading pairs & exchanges',
        'Dedicated account manager',
        'Custom integrations',
        'White-label solutions',
        'Advanced API access',
        'Institutional reporting',
        'Compliance tools',
        'Custom SLA agreements'
      ],
      limitations: [],
      buttonText: 'Contact Sales',
      popular: false,
      icon: Lightning
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2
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
    <section className="pricing section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>Choose Your Plan</h2>
          <p>Start with our free plan and upgrade as you grow your trading portfolio</p>
        </motion.div>

        <motion.div
          className="pricing-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.id}
              className={`pricing-card glass-card ${plan.popular ? 'popular' : ''}`}
              variants={cardVariants}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
            >
              {plan.popular && (
                <div className="popular-badge">
                  <Crown size={16} weight="fill" />
                  <span>Recommended</span>
                </div>
              )}

              <div className="plan-header">
                <div className="plan-icon">
                  <plan.icon size={32} weight="light" />
                </div>
                <h3 className="plan-name">{plan.name}</h3>
                <div className="plan-price">
                  <span className="price-amount">{plan.price}</span>
                  <span className="price-period">/{plan.period}</span>
                </div>
                <p className="plan-description">{plan.description}</p>
              </div>

              <div className="plan-features">
                <h4>What's included:</h4>
                <ul className="features-list">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="feature-item">
                      <Check size={16} weight="bold" className="check-icon" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {plan.limitations.length > 0 && (
                  <div className="plan-limitations">
                    <h5>Limitations:</h5>
                    <ul className="limitations-list">
                      {plan.limitations.map((limitation, index) => (
                        <li key={index} className="limitation-item">
                          <span>{limitation}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="plan-footer">
                <motion.button
                  className={`neuro-button ${plan.popular ? 'primary' : 'secondary'} full-width`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {plan.buttonText}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="pricing-faq"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <h3>Frequently Asked Questions</h3>
          <div className="faq-grid">
            <div className="faq-item">
              <h4>Can I change plans anytime?</h4>
              <p>Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately.</p>
            </div>
            <div className="faq-item">
              <h4>Is there a free trial?</h4>
              <p>Yes! Pro plan comes with a 14-day free trial. No credit card required to start.</p>
            </div>
            <div className="faq-item">
              <h4>What payment methods do you accept?</h4>
              <p>We accept all major credit cards, PayPal, and cryptocurrency payments.</p>
            </div>
            <div className="faq-item">
              <h4>Is my data secure?</h4>
              <p>Absolutely. We use bank-grade encryption and never store your exchange API keys.</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="pricing-guarantee"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.7 }}
        >
          <div className="guarantee-content glass-card">
            <Shield size={48} className="guarantee-icon" />
            <h3>30-Day Money-Back Guarantee</h3>
            <p>
              Not satisfied with your results? Get a full refund within 30 days, no questions asked. 
              We're confident our AI will exceed your expectations.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Pricing
