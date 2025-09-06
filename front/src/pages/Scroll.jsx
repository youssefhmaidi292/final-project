import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

function Scroll({ children, stagger = 0.2 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: stagger }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const childrenArray = Array.isArray(children) ? children : [children];

return (
  <motion.div
    ref={ref}
    className="products" 
    variants={container}
    initial="hidden"
    animate={inView ? 'visible' : 'hidden'}
  >
    {childrenArray.map((child, i) => (
      <motion.div key={i} variants={item}>
        {child}
      </motion.div>
    ))}
  </motion.div>
);
}

export default Scroll;
