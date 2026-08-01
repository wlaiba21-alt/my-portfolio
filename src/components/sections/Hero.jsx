import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import Typewriter from 'typewriter-effect';
import Tilt from 'react-parallax-tilt';
import { FaGithub, FaLinkedin, FaEnvelope, FaChevronDown } from 'react-icons/fa';
import InteractiveParticles from '../ui/InteractiveParticles.jsx';

const Hero = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section 
      id="home" 
      style={styles.section}
      onMouseMove={handleMouseMove}
    >
      {/* Background Interactive Particles */}
      <InteractiveParticles />

      {/* Mouse Following Glow Overlay */}
      <div 
        style={{
          ...styles.mouseGlow,
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(37, 99, 235, 0.08), transparent 80%)`
        }} 
      />

      {/* Background Decorative Blobs */}
      <motion.div
        style={styles.bgBlob1}
        animate={{ scale: [1, 1.15, 1], x: [0, 40, 0], y: [0, 20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        style={styles.bgBlob2}
        animate={{ scale: [1, 1.25, 1], x: [0, -30, 0], y: [0, -40, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container" style={styles.container}>
        <div className="hero-content-wrapper">
          
          {/* ── Left Side: Text Info ── */}
          <motion.div
            className="hero-text-align"
            style={styles.contentLeft}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Available for Work Badge */}
            <motion.div
              className="glass"
              style={styles.availableBadge}
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
            >
              <span className="pulse-dot" />
              <span style={styles.badgeText}>Available for Work</span>
            </motion.div>

            <motion.p
              style={styles.greeting}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
            >
              Hello, I'm
            </motion.p>

            <motion.h1
              style={styles.name}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
            >
              Laiba Waheed
            </motion.h1>

            <motion.div
              style={styles.roles}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <span className="gradient-text">
                <Typewriter
                  options={{
                    strings: [
                      'Frontend Developer',
                      'UI/UX Designer',
                      'React JS Specialist',
                      'Figma Wireframe Designer'
                    ],
                    autoStart: true,
                    loop: true,
                    delay: 50,
                    deleteSpeed: 30,
                  }}
                />
              </span>
            </motion.div>

            <motion.p
              style={styles.summary}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
            >
              A passionate and creative BSCS graduate seeking opportunities as a Frontend Developer and UI/UX Designer. Focused on designing accessible user interfaces in Figma and coding interactive web solutions with React.js, JavaScript, and Tailwind/Bootstrap CSS.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="hero-btn-group"
              style={styles.btnGroup}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75 }}
            >
              <a
                href="/assets/Laiba_Waheed_CV.pdf"
                download="Laiba_Waheed_CV.pdf"
                className="ripple-btn"
                style={styles.primaryBtn}
              >
                Download CV
              </a>
              <a
                href="/assets/Laiba_Waheed_CV.pdf"
                target="_blank"
                rel="noreferrer"
                className="ripple-btn"
                style={styles.secondaryBtn}
              >
                View CV
              </a>
              <Link 
                to="contact" 
                spy 
                smooth 
                duration={500} 
                className="ripple-btn" 
                style={styles.outlineBtn}
              >
                Contact Me
              </Link>
            </motion.div>

            {/* Floating Social Media Icons */}
            <motion.div
              className="hero-socials"
              style={styles.socials}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              {[
                { icon: <FaGithub size={20} />, url: 'https://github.com/wlaiba21' },
                { icon: <FaLinkedin size={20} />, url: 'https://www.linkedin.com/in/laiba-waheed' },
                { icon: <FaEnvelope size={20} />, url: 'mailto:wlaiba21@gmail.com' }
              ].map((item, idx) => (
                <motion.a
                  key={idx}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  style={styles.socialIcon}
                  whileHover={{ y: -4, scale: 1.15, color: 'var(--accent-blue)' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                >
                  {item.icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* ── Right Side: Animated Profile Picture ── */}
          <motion.div
            style={styles.contentRight}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <Tilt 
              tiltMaxAngleX={8} 
              tiltMaxAngleY={8} 
              glareEnable 
              glareMaxOpacity={0.12} 
              glareBorderRadius="50%" 
              style={styles.tiltWrapper}
            >
              {/* Floating Container */}
              <motion.div
                style={styles.floatingContainer}
                animate={{ 
                  y: [0, -15, 0],
                  scale: [1, 1.02, 1] 
                }}
                transition={{ 
                  duration: 6, 
                  repeat: Infinity, 
                  ease: 'easeInOut' 
                }}
              >
                {/* Outer Rotating Gradient Border Ring */}
                <motion.div
                  style={styles.rotatingRing}
                  animate={{ rotate: 360 }}
                  transition={{ 
                    duration: 15, 
                    repeat: Infinity, 
                    ease: 'linear' 
                  }}
                />

                {/* Second Glow Ring */}
                <div style={styles.glowRing} />

                {/* Profile Circle Frame (Glassmorphism Frame) */}
                <div className="glass" style={styles.profileCircleFrame}>
                  <img 
                    src="/images/profile.jpeg" 
                    alt="Laiba Waheed" 
                    style={styles.profileImg} 
                  />
                </div>

                {/* Floating Particles Around Profile Image */}
                <motion.span 
                  style={{ ...styles.floatingDot, top: '10%', left: '5%', background: '#0071e3' }}
                  animate={{ y: [0, -8, 0], x: [0, 8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.span 
                  style={{ ...styles.floatingDot, bottom: '15%', right: '8%', background: '#0d9488' }}
                  animate={{ y: [0, 10, 0], x: [0, -10, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.span 
                  style={{ ...styles.floatingDot, top: '40%', right: '-4%', background: '#8b5cf6' }}
                  animate={{ y: [0, -6, 0], x: [0, -8, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                />
              </motion.div>
            </Tilt>
          </motion.div>

        </div>
      </div>

      {/* Scroll Down Indicator */}
      <div style={styles.scrollDownWrap}>
        <Link to="about" spy smooth duration={500} style={styles.scrollLink}>
          <p style={styles.scrollText}>Scroll Down</p>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <FaChevronDown size={14} color="var(--text-secondary)" />
          </motion.div>
        </Link>
      </div>
    </section>
  );
};

// ─── Inline CSS Styles ───
const styles = {
  section: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    position: 'relative',
    paddingTop: 'var(--nav-height)',
    overflow: 'hidden',
    backgroundColor: 'var(--bg-color)',
  },
  mouseGlow: {
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
    zIndex: 1,
  },
  bgBlob1: {
    position: 'absolute', 
    top: '10%', 
    left: '-10%',
    width: '450px', 
    height: '450px',
    background: 'radial-gradient(circle, rgba(0, 113, 227, 0.12) 0%, transparent 65%)',
    borderRadius: '50%', 
    zIndex: 0, 
    filter: 'blur(55px)',
  },
  bgBlob2: {
    position: 'absolute', 
    bottom: '8%', 
    right: '-10%',
    width: '500px', 
    height: '500px',
    background: 'radial-gradient(circle, rgba(13, 148, 136, 0.12) 0%, transparent 65%)',
    borderRadius: '50%', 
    zIndex: 0, 
    filter: 'blur(65px)',
  },
  container: {
    position: 'relative',
    zIndex: 2,
    width: '100%',
    paddingTop: '40px',
    paddingBottom: '60px',
  },
  contentLeft: {
    flex: '1 1 540px',
  },
  contentRight: {
    flex: '1 1 380px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  availableBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '8px 18px',
    borderRadius: '30px',
    marginBottom: '24px',
    backgroundColor: 'var(--glass-bg)',
    border: '1px solid var(--glass-border)',
    boxShadow: 'var(--shadow-sm)',
    cursor: 'default',
  },
  badgeText: {
    fontSize: '13px',
    fontWeight: '600',
    color: 'var(--text-secondary)',
    letterSpacing: '0.5px',
  },
  greeting: {
    fontSize: '18px',
    color: 'var(--text-secondary)',
    marginBottom: '6px',
    fontWeight: '600',
    letterSpacing: '0.8px',
  },
  name: {
    fontSize: '64px',
    fontWeight: '800',
    marginBottom: '10px',
    color: 'var(--text-primary)',
    lineHeight: '1.05',
    letterSpacing: '-1.5px',
  },
  roles: {
    fontSize: '28px',
    fontWeight: '700',
    marginBottom: '22px',
    display: 'flex',
    alignItems: 'center',
    height: '40px',
  },
  summary: {
    fontSize: '16px',
    color: 'var(--text-secondary)',
    marginBottom: '38px',
    maxWidth: '540px',
    lineHeight: '1.75',
  },
  btnGroup: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
    marginBottom: '32px',
  },
  primaryBtn: {
    padding: '14px 28px',
    background: 'linear-gradient(135deg, var(--accent-blue), #005bb7)',
    color: '#ffffff',
    borderRadius: '30px',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '15px',
    boxShadow: '0 8px 20px rgba(0, 113, 227, 0.25)',
    transition: 'all 0.3s ease',
  },
  secondaryBtn: {
    padding: '14px 28px',
    background: 'rgba(255, 255, 255, 0.06)',
    color: 'var(--text-primary)',
    borderRadius: '30px',
    fontWeight: '600',
    border: '1px solid var(--glass-border)',
    cursor: 'pointer',
    fontSize: '15px',
    transition: 'all 0.3s ease',
  },
  outlineBtn: {
    padding: '12px 28px',
    backgroundColor: 'transparent',
    color: 'var(--text-primary)',
    border: '2px solid var(--glass-border)',
    borderRadius: '30px',
    fontWeight: '600',
    cursor: 'pointer',
    fontSize: '15px',
    transition: 'all 0.3s ease',
  },
  socials: {
    display: 'flex',
    gap: '14px',
  },
  socialIcon: {
    width: '42px',
    height: '42px',
    borderRadius: '50%',
    backgroundColor: 'var(--glass-bg)',
    border: '1px solid var(--glass-border)',
    color: 'var(--text-secondary)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    boxShadow: 'var(--shadow-sm)',
    cursor: 'pointer',
  },

  /* Profile Picture styling */
  tiltWrapper: {
    width: '320px',
    height: '320px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  floatingContainer: {
    width: '100%',
    height: '100%',
    position: 'relative',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  rotatingRing: {
    position: 'absolute',
    width: '105%',
    height: '105%',
    borderRadius: '50%',
    background: 'linear-gradient(45deg, var(--accent-blue) 0%, transparent 40%, var(--accent-teal) 70%, transparent 100%)',
    zIndex: 0,
    opacity: 0.8,
  },
  glowRing: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: '50%',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    boxShadow: '0 0 40px rgba(0, 113, 227, 0.3), inset 0 0 20px rgba(13, 148, 136, 0.2)',
    zIndex: 1,
  },
  profileCircleFrame: {
    width: '94%',
    height: '94%',
    borderRadius: '50%',
    overflow: 'hidden',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    border: '4px solid rgba(255, 255, 255, 0.1)',
  },
  profileImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center 20%',
    borderRadius: '50%',
    transition: 'transform 0.4s ease',
  },
  floatingDot: {
    position: 'absolute',
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    boxShadow: '0 0 10px currentColor',
    zIndex: 3,
  },

  /* Scroll indicators */
  scrollDownWrap: {
    position: 'absolute',
    bottom: '30px',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 5,
  },
  scrollLink: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    cursor: 'pointer',
  },
  scrollText: {
    fontSize: '12px',
    color: 'var(--text-secondary)',
    marginBottom: '6px',
    letterSpacing: '1px',
    textTransform: 'uppercase',
  }
};

export default Hero;
