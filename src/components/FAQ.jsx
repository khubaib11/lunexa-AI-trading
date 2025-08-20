import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from '@phosphor-icons/react'
import './FAQ.css'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: "How does Lunexa's AI trading algorithm work?",
      answer: "Our AI uses advanced machine learning models trained on millions of data points including market patterns, news sentiment, technical indicators, and historical price movements. The algorithm continuously learns and adapts to market conditions, executing trades based on probability-weighted decisions that maximize profit potential while managing risk."
    },
    {
      question: "Is my cryptocurrency safe with Lunexa?",
      answer: "Absolutely. We never hold your cryptocurrency. Lunexa connects to your existing exchange accounts through secure API keys with trading permissions only - we cannot withdraw or transfer your funds. All data is encrypted with bank-grade security, and we're SOC 2 Type II certified."
    },
    {
      question: "What exchanges does Lunexa support?",
      answer: "Lunexa supports all major cryptocurrency exchanges including Binance, Coinbase Pro, Kraken, Bitfinex, KuCoin, and 15+ others. We're constantly adding support for new exchanges based on user demand."
    },
    {
      question: "Can I customize the AI trading strategy?",
      answer: "Yes! You can set custom risk parameters, choose which cryptocurrencies to trade, set profit targets, stop-loss levels, and even pause trading during specific market conditions. Our Pro and Enterprise plans offer advanced customization options."
    },
    {
      question: "What's the minimum amount needed to start trading?",
      answer: "You can start with as little as $100. However, we recommend starting with at least $500-$1000 for optimal diversification and risk management. The Free plan allows up to $1,000 in trading capital."
    },
    {
      question: "How much can I expect to earn?",
      answer: "While past performance doesn't guarantee future results, our users have seen average annual returns of 247%. However, all trading involves risk, and returns can vary significantly based on market conditions, your risk settings, and trading capital."
    },
    {
      question: "Can I withdraw my profits anytime?",
      answer: "Yes, you have complete control over your funds. Since we don't hold your cryptocurrency, you can withdraw your profits directly from your exchange account at any time. There are no withdrawal restrictions from Lunexa."
    },
    {
      question: "What happens if the AI makes losing trades?",
      answer: "Our AI includes sophisticated risk management that limits losses through stop-losses and position sizing. While no trading system is 100% profitable, our AI is designed to minimize losses and maximize the probability of profitable trades over time."
    },
    {
      question: "Do I need trading experience to use Lunexa?",
      answer: "No trading experience is required! Lunexa is designed for both beginners and experienced traders. The AI handles all the complex analysis and execution, while you maintain full control over your risk preferences and trading parameters."
    },
    {
      question: "How do I get started?",
      answer: "Getting started is simple: 1) Sign up for a free account, 2) Connect your exchange API keys, 3) Set your risk preferences, and 4) Let our AI start trading for you. The entire setup process takes less than 10 minutes."
    }
  ]

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }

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
    <section className="faq section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>Frequently Asked Questions</h2>
          <p>Everything you need to know about Lunexa's AI trading platform</p>
        </motion.div>

        <motion.div
          className="faq-container"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="faq-item glass-card"
              variants={itemVariants}
            >
              <motion.button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
                whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
                whileTap={{ scale: 0.98 }}
              >
                <span>{faq.question}</span>
                <motion.div
                  className="faq-icon"
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {openIndex === index ? (
                    <Minus size={20} weight="bold" />
                  ) : (
                    <Plus size={20} weight="bold" />
                  )}
                </motion.div>
              </motion.button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    className="faq-answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  >
                    <div className="faq-answer-content">
                      <p>{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="faq-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <h3>Still have questions?</h3>
          <p>Our support team is here to help you get started with AI trading</p>
          <div className="faq-cta-buttons">
            <motion.button
              className="neuro-button primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Support
            </motion.button>
            <motion.button
              className="neuro-button secondary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Schedule Demo
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default FAQ
