import React from 'react'
import { motion } from 'framer-motion'
import Pricing from '../components/Pricing'
import Footer from '../components/Footer'
import './Pricing.css'

const PricingPage = () => {
  return (
    <div className="pricing-page">
      <div className="page-header">
        <motion.div
          className="header-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>Pricing</h1>
          <p>Choose the perfect plan for your trading needs and start maximizing your profits today</p>
        </motion.div>
      </div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <Pricing />
      </motion.div>
      
      <Footer />
    </div>
  )
}

export default PricingPage
