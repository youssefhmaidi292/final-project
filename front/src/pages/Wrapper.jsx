import React from 'react'
import { motion } from 'framer-motion';

    const pageVariants = {
  initial: {
    opacity: 0,
    rotateY: -90,
    transformOrigin: 'left center',
  },
  in: {
    opacity: 1,
    rotateY: 0,
    transformOrigin: 'left center',
  },
  out: {
    opacity: 0,
    rotateY: 90,
    transformOrigin: 'right center',
  },
};

const pageTransition = {
  type: 'tween',
  ease: 'easeInOut',
  duration: 0.8,
};

 function Wrapper({ children }) {

      return (
     <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      style={{ width: '100%',
        height: '100%',
        transformStyle: 'preserve-3d',
        position: 'relative',
        overflow: 'visible', }}
    >
      {children}
    </motion.div>
  )
}

export default Wrapper