import React from 'react';
import { motion } from 'framer-motion';

const Loader = () => {
  return (
    <div style={styles.container}>
      <motion.div
        style={styles.spinner}
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
      />
      <motion.h2
        style={styles.text}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
      >
        Laiba Waheed
      </motion.h2>
    </div>
  );
};

const styles = {
  container: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'var(--bg-color)',
    zIndex: 9999,
  },
  spinner: {
    width: '50px',
    height: '50px',
    border: '4px solid var(--accent-teal)',
    borderTop: '4px solid transparent',
    borderRadius: '50%',
    marginBottom: '20px',
  },
  text: {
    color: 'var(--text-primary)',
    fontSize: '24px',
    fontWeight: '600',
    letterSpacing: '2px',
  }
};

export default Loader;
