import React from 'react'
import { motion } from 'framer-motion'
import HeroSection from '../components/HeroSection'
import Testimonials from '../components/Testimonials'
import Footer from '../components/Footer'
import './Homepage.css'

const Homepage = () => {

  return (
    <div className="homepage">
      <motion.section 
        className="hero-section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <HeroSection />
      </motion.section>

      <Footer />
    </div>
  )
}

export default Homepage
