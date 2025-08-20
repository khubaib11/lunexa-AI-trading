import React from 'react'
import { motion } from 'framer-motion'
import HowItWorks from '../components/HowItWorks'
import Footer from '../components/Footer'
import './HowItWorks.css'

const HowItWorksPage = () => {
  return (
    <div className="how-it-works-page">
      <div className="page-header">
        <motion.div
          className="header-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>How It Works</h1>
          <p>Learn how our AI-powered trading system works to maximize your cryptocurrency profits</p>
        </motion.div>
      </div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <HowItWorks />
      </motion.div>
      
      <Footer />
    </div>
  )
}

export default HowItWorksPage
