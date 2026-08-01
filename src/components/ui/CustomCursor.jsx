import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('a') || e.target.closest('button')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <motion.div
        style={styles.cursorGlow}
        animate={{ 
          x: mousePosition.x - 150, 
          y: mousePosition.y - 150,
          scale: isHovering ? 1.5 : 1
        }}
        transition={{ type: 'tween', ease: 'easeOut', duration: 0.4 }}
      />
      <motion.div
        style={styles.cursorDot}
        animate={{ x: mousePosition.x - 4, y: mousePosition.y - 4 }}
        transition={{ type: 'tween', ease: 'backOut', duration: 0 }}
      />
      <motion.div
        style={styles.cursorOutline}
        animate={{ 
          x: mousePosition.x - 20, 
          y: mousePosition.y - 20,
          scale: isHovering ? 1.5 : 1,
          borderColor: isHovering ? 'var(--accent-teal)' : 'var(--accent-blue)'
        }}
        transition={{ type: 'tween', ease: 'easeOut', duration: 0.15 }}
      />
    </>
  );
};

const styles = {
  cursorGlow: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '300px',
    height: '300px',
    background: 'radial-gradient(circle, rgba(37,99,235,0.15) 0%, rgba(255,255,255,0) 70%)',
    borderRadius: '50%',
    pointerEvents: 'none',
    zIndex: 9997,
    mixBlendMode: 'screen',
  },
  cursorDot: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '8px',
    height: '8px',
    backgroundColor: 'var(--accent-teal)',
    borderRadius: '50%',
    pointerEvents: 'none',
    zIndex: 9999,
  },
  cursorOutline: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '40px',
    height: '40px',
    border: '2px solid var(--accent-blue)',
    borderRadius: '50%',
    pointerEvents: 'none',
    zIndex: 9998,
    opacity: 0.6,
  }
};

export default CustomCursor;
