import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Star, ArrowLeft, ArrowRight } from '@phosphor-icons/react'
import './Testimonials.css'

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Crypto Investor",
      company: "Digital Assets Fund",
      avatar: "SC",
      rating: 5,
      text: "Lunexa's AI has transformed my trading strategy completely. I've seen a 340% increase in my portfolio value in just 6 months. The automation is flawless.",
      result: "+340% Portfolio Growth"
    },
    {
      id: 2,
      name: "Marcus Rodriguez",
      role: "Day Trader",
      company: "Independent",
      avatar: "MR",
      rating: 5,
      text: "The precision and speed of Lunexa's AI is unmatched. It catches opportunities I would have missed and executes trades faster than any human could.",
      result: "+$127K in 3 months"
    },
    {
      id: 3,
      name: "Emily Watson",
      role: "Portfolio Manager",
      company: "Quantum Capital",
      avatar: "EW",
      rating: 5,
      text: "Risk management with Lunexa is exceptional. The AI adapts to market conditions instantly, protecting our investments while maximizing returns.",
      result: "98.7% Win Rate"
    },
    {
      id: 4,
      name: "David Kim",
      role: "Hedge Fund Manager",
      company: "Alpha Strategies",
      avatar: "DK",
      rating: 5,
      text: "We've integrated Lunexa across our entire fund. The consistent performance and reliability have exceeded all our expectations.",
      result: "+285% Annual Return"
    },
    {
      id: 5,
      name: "Lisa Thompson",
      role: "Crypto Enthusiast",
      company: "Tech Startup",
      avatar: "LT",
      rating: 5,
      text: "As someone new to crypto trading, Lunexa made it incredibly easy to start. The AI handles everything while I learn and grow my wealth.",
      result: "+$45K First Year"
    }
  ]

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, testimonials.length])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
    setIsAutoPlaying(false)
  }

  const goToTestimonial = (index) => {
    setCurrentIndex(index)
    setIsAutoPlaying(false)
  }

  return (
    <section className="testimonials section">
      <div className="container">
        <motion.div
          className="testimonials-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>What Our Traders Say</h2>
          <p>Real results from real people using Lunexa's AI trading platform</p>
        </motion.div>

        <div className="testimonials-carousel">
          <motion.button
            className="carousel-button prev"
            onClick={prevTestimonial}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowLeft size={20} />
          </motion.button>

          <div className="testimonials-container">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                className="testimonial-card glass-card"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              >
                <div className="testimonial-content">
                  <div className="rating">
                    {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                      <Star key={i} size={20} weight="fill" className="star" />
                    ))}
                  </div>
                  
                  <blockquote className="testimonial-text">
                    "{testimonials[currentIndex].text}"
                  </blockquote>

                  <div className="testimonial-result">
                    <span className="result-label">Result:</span>
                    <span className="result-value">{testimonials[currentIndex].result}</span>
                  </div>

                  <div className="testimonial-author">
                    <div className="author-avatar">
                      {testimonials[currentIndex].avatar}
                    </div>
                    <div className="author-info">
                      <div className="author-name">{testimonials[currentIndex].name}</div>
                      <div className="author-role">
                        {testimonials[currentIndex].role} • {testimonials[currentIndex].company}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.button
            className="carousel-button next"
            onClick={nextTestimonial}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ArrowRight size={20} />
          </motion.button>
        </div>

        <div className="testimonials-dots">
          {testimonials.map((_, index) => (
            <motion.button
              key={index}
              className={`dot ${index === currentIndex ? 'active' : ''}`}
              onClick={() => goToTestimonial(index)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.8 }}
            />
          ))}
        </div>

        <motion.div
          className="testimonials-stats"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">4.9/5</div>
              <div className="stat-label">Average Rating</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">10,000+</div>
              <div className="stat-label">Happy Traders</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">247%</div>
              <div className="stat-label">Avg. Returns</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
