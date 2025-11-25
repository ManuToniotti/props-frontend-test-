import { motion } from 'framer-motion'
import './styles.css'

const quotes = [
  '"...shipped a week early..."',
  '"...absolute masterclass..."',
  '"...gave credit forward..."',
  '"...so much composure..."',
  '"...energized instead of anxious..."',
  '"...leading without asking..."',
  '"...collective ownership..."',
  '"...felt heard..."',
]

export function QuoteMarquee() {
  // Double the quotes for seamless loop
  const allQuotes = [...quotes, ...quotes]
  
  return (
    <div className="quote-marquee-container">
      <motion.div
        className="quote-marquee-track"
        animate={{
          x: ['0%', '-50%']
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: 60,
            ease: 'linear',
          },
        }}
      >
        {allQuotes.map((quote, index) => (
          <span key={index} className="quote-marquee-item">
            {quote}
          </span>
        ))}
      </motion.div>
    </div>
  )
}

