import React from 'react'
import { motion } from 'framer-motion'
import styles from './Review.module.css'
import slidingBtn from '/assets/slidingBtn.svg'

const Review = () => {
  const project = {
    name: "Tondebhavi (Planted by Earth)",
    tagline: "11 Acres Conscious Living Farm",
    lead: "15 Limited Farm Villas for those who wish to connect back with their senses and live in a conscious environment.",
    image: "/assets/tondebhavi.webp"
  }

  return (
    <section className={styles.review} id="review">
      <div className={styles.container}>
        <div className={styles.reviewHeader}>
          <motion.h2 
            className={styles.sectionTitle}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            UP COMING PROJECT
          </motion.h2>
          <motion.p 
            className={styles.sectionSubtitle}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Redefining Real Estate for the Next Generation
          </motion.p>
        </div>

        <div className={styles.reviewContent}>
          <button className={`${styles.navArrow} ${styles.prevArrow}`} aria-label="Previous Review" disabled style={{ pointerEvents: 'none', opacity: 0.5, marginTop: '-2rem' }}>
            <img src={slidingBtn} alt="Previous" draggable="false" style={{ pointerEvents: 'none' }} />
          </button>

          <div className={styles.reviewMain}>
            <motion.div 
              className={styles.reviewImage}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <img 
                src={project.image} 
                srcSet="/assets/tondebhavi-900.webp 900w, /assets/tondebhavi.webp 1600w"
                sizes="(max-width: 900px) 100vw, 70vw"
                alt={project.name}
                loading="lazy"
                decoding="async"
                className={styles.reviewImg}
              />
            </motion.div>

            <motion.div 
              className={styles.testimonialCard}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className={styles.projectName}>{project.name}</h3>
              <span className={styles.projectTagline}>{project.tagline}</span>
              <div className={styles.quoteText}>
                {project.lead}
              </div>
            </motion.div>
          </div>

          <button className={`${styles.navArrow} ${styles.nextArrow}`} aria-label="Next Review" disabled style={{ pointerEvents: 'none', opacity: 0.5, marginTop: '-2rem' }}>
            <img className={styles.rightBtn} src={slidingBtn} alt="Next" draggable="false" style={{ pointerEvents: 'none' }} />
          </button>
        </div>
      </div>

      {/* Bottom border lines */}
      <div className={styles.bottomLines}>
        <div className={styles.thickLine}></div>
        <div className={styles.thinLine}></div>
      </div>
    </section>
  )
}

export default Review