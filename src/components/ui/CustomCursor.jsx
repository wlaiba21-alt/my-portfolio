import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseOver = (e) => {
      if (
        e.target.tagName === 'A' ||
        e.target.tagName === 'BUTTON' ||
        e.target.getAttribute('role') === 'button' ||
        e.target.closest('a') ||
        e.target.closest('button') ||
        e.target.classList.contains('interactive')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);
    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Background Soft Neon Light Trail */}
      <motion.div
        style={styles.cursorGlow}
        animate={{
          x: mousePosition.x - 175,
          y: mousePosition.y - 175,
          scale: isHovering ? 1.4 : isClicked ? 0.8 : 1,
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 200, mass: 0.5 }}
      />
      {/* Inner Dot */}
      <motion.div
        style={styles.cursorDot}
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          scale: isClicked ? 0.6 : isHovering ? 1.6 : 1,
          backgroundColor: isHovering ? 'var(--accent-pink)' : 'var(--accent-cyan)',
        }}
        transition={{ type: 'spring', damping: 30, stiffness: 400 }}
      />
      {/* Dynamic Glowing Dual Ring */}
      <motion.div
        style={styles.cursorOutline}
        animate={{
          x: mousePosition.x - 22,
          y: mousePosition.y - 22,
          scale: isHovering ? 1.7 : isClicked ? 0.7 : 1,
          borderColor: isHovering ? 'var(--accent-pink)' : 'var(--accent-cyan)',
          boxShadow: isHovering
            ? '0 0 20px rgba(236, 72, 153, 0.6)'
            : '0 0 15px rgba(6, 182, 212, 0.4)',
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 250 }}
      />
    </>
  );
};

const styles = {
  cursorGlow: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '350px',
    height: '350px',
    background: 'radial-gradient(circle, rgba(6, 182, 212, 0.18) 0%, rgba(139, 92, 246, 0.08) 45%, rgba(0,0,0,0) 70%)',
    borderRadius: '50%',
    pointerEvents: 'none',
    zIndex: 9996,
  },
  cursorDot: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    pointerEvents: 'none',
    zIndex: 9999,
  },
  cursorOutline: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '44px',
    height: '44px',
    border: '2px solid var(--accent-cyan)',
    borderRadius: '50%',
    pointerEvents: 'none',
    zIndex: 9998,
  },
};

export default CustomCursor;
