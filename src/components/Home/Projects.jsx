import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FadeInOnScroll, SlideInFromLeft } from '../animations/ScrollAnimations'
import styles from './Projects.module.css'
import slidingBtn from '/assets/slidingWhiteBtn.svg'

const Projects = () => {
  const [currentProject, setCurrentProject] = useState(0)

  const projects = [
    {
      title: 'Amidst the Hills',
      description: 'Set across 32 acres in the scenic surroundings of Nandi Hills, this ultra-luxury development brings together expansive villas and villaments with panoramic hill views. Designed for affluent buyers, it blends nature, privacy, smart living, and thoughtfully planned spaces creating an elevated lifestyle surrounded by the beauty of the hills.',
      image: '/assets/amidst-the-hill-opt.webp',
      details: 'Each project reflects our commitment to excellence, transforming visions into thriving realities. Explore what sets us apart—because every project tells a story of success.'
    },
    {
      title: 'Nava Manchanballe',
      description: 'An 8-acre plotted residential community near NH44 in Chikkaballapur, thoughtfully designed for professionals and families. Strategically located for easy accessibility, the development offers well-planned plots, essential infrastructure, and a convenient lifestyle in a rapidly growing location.',
      image: '/assets/nava-manchanabelle-opt.webp',
      details: 'Each project reflects our commitment to excellence, transforming visions into thriving realities. Explore what sets us apart—because every project tells a story of success.'
    },
    {
      title: 'Nava Harihara',
      description: 'A 4.5-acre premium residential development forming Phase 1 in the scenic Nandi Hills region. Thoughtfully planned for modern living, this phase introduces a well-designed plotted community with a focus on quality infrastructure, natural surroundings, and long-term value.',
      image: '/assets/nava-harihara-opt.webp',
      details: 'Each project reflects our commitment to excellence, transforming visions into thriving realities. Explore what sets us apart—because every project tells a story of success.'
    },
    {
      title: 'Nava Kandavara',
      description: 'A 4.25-acre scenic residential development near Nandi Hills, offering thoughtfully designed villaments and villas surrounded by natural beauty. Planned for modern, spacious living, the project combines nature, comfort, and smart planning in a location with strong growth potential.',
      image: '/assets/nava-kandwara-opt.webp',
      details: 'Each project reflects our commitment to excellence, transforming visions into thriving realities. Explore what sets us apart—because every project tells a story of success.'
    }
  ]

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length)
  }

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length)
  }

  const goToProject = (index) => {
    setCurrentProject(index)
  }

  return (
    <section className={styles.projects} id="projects">
      <div className={styles.projectsContainer}>
        <SlideInFromLeft delay={0.2} className={styles.projectsHeader}>
          <h2 className={styles.sectionLabel}>LATEST PROJECT
            <motion.span
              className={styles.headerLine}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              style={{ transformOrigin: 'left' }}
            />
          </h2>
        </SlideInFromLeft>
        <div className={styles.projectIntroContainer}>
          <p className={styles.projectIntro}>
            Each project reflects our commitment to excellence, transforming visions into thriving realities. Explore what sets us apart—because every project tells a story of success.
          </p>
        </div>

        <FadeInOnScroll delay={0.3} duration={1} yOffset={50} className={styles.projectsContent}>
          <div className={styles.projectInfo}>

            {/* Desktop showcase - before image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentProject}
                className={`${styles.projectShowcase} ${styles.projectShowcaseDesktop}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                <h1 className={styles.projectTitle}>
                  {projects[currentProject].title}
                </h1>

                <p className={styles.projectDescription}>
                  {projects[currentProject].description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              className={styles.projectImageContainer}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.7 }}
              whileHover={{ scale: 1.02 }}
            >
              {projects[currentProject].image.toLowerCase().endsWith('.mp4') || projects[currentProject].image.toLowerCase().endsWith('.webm') ? (
                <video
                  className={styles.projectImage}
                  autoPlay
                  loop
                  muted
                  playsInline
                  style={{ width: '100%', height: 'auto', objectFit: 'cover' }}
                >
                  {projects[currentProject].image.toLowerCase().endsWith('.webm') && (
                    <source src={projects[currentProject].image} type="video/webm" />
                  )}
                  {projects[currentProject].image.toLowerCase().endsWith('.mp4') && (
                    <source src={projects[currentProject].image} type="video/mp4" />
                  )}
                  Your browser does not support the video tag.
                </video>
              ) : (
                <img
                  src={projects[currentProject].image}
                  alt={projects[currentProject].title}
                  className={styles.projectImage}
                  style={{ width: '100%', height: 'auto' }}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Mobile showcase - after image */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`mobile-${currentProject}`}
              className={`${styles.projectShowcase} ${styles.projectShowcaseMobile}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <h1 className={styles.projectTitle}>
                {projects[currentProject].title}
              </h1>

              <p className={styles.projectDescription}>
                {projects[currentProject].description}
              </p>
            </motion.div>
          </AnimatePresence>

          <button
            className={`${styles.navArrow} ${styles.navPrev}`}
            onClick={prevProject}
            aria-label="Previous project"
          >
            <img className={`${styles.slidingButton} ${styles.slidingBtnRight}`} src={slidingBtn} alt="sliding button" draggable="false" style={{ pointerEvents: 'none' }} />
          </button>

          <button
            className={`${styles.navArrow} ${styles.navNext}`}
            onClick={nextProject}
            aria-label="Next project"
          >
            <img className={styles.slidingButton} src={slidingBtn} alt="sliding button" draggable="false" style={{ pointerEvents: 'none' }} />
          </button>

          <FadeInOnScroll delay={0.7} yOffset={20} className={styles.projectDots}>
            {projects.map((_, index) => (
              <motion.button
                key={index}
                className={`${styles.dot} ${index === currentProject ? styles.dotActive : ''}`}
                onClick={() => goToProject(index)}
                aria-label={`Go to project ${index + 1}`}
                whileHover={{ scale: 1.3 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400 }}
              />
            ))}
          </FadeInOnScroll>
        </FadeInOnScroll>
      </div>
    </section>
  )
}

export default Projects