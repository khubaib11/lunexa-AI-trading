import React from 'react'
import { motion } from 'framer-motion'
import Features from '../components/Features'
import Footer from '../components/Footer'
import './Features.css'

const FeaturesPage = () => {
  return (
    <div className="features-page">
      <div className="page-header">
        <motion.div
          className="header-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1>Features</h1>
          <p>Discover the powerful features that make Lunexa the ultimate AI trading platform</p>
        </motion.div>
      </div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <Features />
      </motion.div>
      
      <Footer />
    </div>
  )
}

export default FeaturesPage
