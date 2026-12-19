import React from 'react';
import { motion } from 'framer-motion';

const OrangeLines = () => {
  // Animation variants for the orange lines
  const boxVariants = {
    initial: { x: '-100%', scaleY: 1 },
    animate: { x: '100vw', transition: { duration: 1.1, ease: [0.76, 0, 0.24, 1] } }
  };
  const containerVariants = {
    initial: {},
    animate: { transition: { staggerChildren: 0.12, delayChildren: 0.5 } }
  };
  return (
    <motion.div
      variants={containerVariants}
      initial="initial"
      animate="animate"
      style={{ position: 'relative', width: '100vw', height: '100px', zIndex: 10, pointerEvents: 'none', overflow: 'hidden' }}
    >
      {/* First orange line */}
      <motion.div
        variants={boxVariants}
        style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '32px', backgroundColor: '#F3793C', zIndex: 3 }}
      />
      {/* Second orange line */}
      <motion.div
        variants={boxVariants}
        style={{ position: 'absolute', top: '34px', left: 0, width: '100vw', height: '32px', backgroundColor: '#F3793C', zIndex: 2 }}
      />
      {/* Third orange line */}
      <motion.div
        variants={boxVariants}
        style={{ position: 'absolute', top: '68px', left: 0, width: '100vw', height: '32px', backgroundColor: '#F3793C', zIndex: 1 }}
      />
    </motion.div>
  );
};

export default OrangeLines;
