import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ProjectPageLoader = ({ onComplete }) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => {
        if (onComplete) onComplete();
      }, 1000);
    }, 1500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  const boxVariants = {
    initial: { x: '-100%', scaleY: 1 },
    animate: { x: '100vw', transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] } }
  };
  const containerVariants = {
    initial: {},
    animate: { transition: { staggerChildren: 0.12, delayChildren: 0.5 } }
  };

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.3, delay: 0.5 } }}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            zIndex: 9999,
            pointerEvents: 'none',
            overflow: 'hidden'
          }}
        >
          <motion.div
            variants={containerVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ position: 'relative', width: '100%', height: '100%' }}
          >
            {/* First orange box */}
            <motion.div
              variants={boxVariants}
              style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '33.33vh', backgroundColor: '#F3793C', zIndex: 3 }}
            />
            {/* Second orange box */}
            <motion.div
              variants={boxVariants}
              style={{ position: 'absolute', top: '33.33vh', left: 0, width: '100vw', height: '33.33vh', backgroundColor: '#F3793C', zIndex: 2 }}
            />
            {/* Third orange box */}
            <motion.div
              variants={boxVariants}
              style={{ position: 'absolute', top: '66.66vh', left: 0, width: '100vw', height: '33.34vh', backgroundColor: '#F3793C', zIndex: 1 }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectPageLoader;
