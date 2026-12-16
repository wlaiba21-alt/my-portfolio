import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import Typewriter from 'typewriter-effect';
import Tilt from 'react-parallax-tilt';
import { FaLinkedin, FaEnvelope, FaChevronDown } from 'react-icons/fa';
import InteractiveParticles from '../ui/InteractiveParticles.jsx';
import DesignerAnimation from '../ui/DesignerAnimation.jsx';

const Hero = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <section id="home" style={styles.section} onMouseMove={handleMouseMove}>
      <InteractiveParticles />

      <div
        style={{
          ...styles.mouseGlow,
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(123, 108, 246, 0.10), transparent 80%)`,
        }}
      />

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
          {/* Left: Intro */}
          <motion.div
            className="hero-text-align"
            style={styles.contentLeft}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <motion.div
              className="glass"
              style={styles.availableBadge}
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
            >
              <span className="pulse-dot" />
              <span style={styles.badgeText}>Open to UI/UX Opportunities</span>
            </motion.div>

            <motion.p style={styles.greeting} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
              Hello, I&apos;m
            </motion.p>

            <motion.h1 style={styles.name} initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
              Laiba Waheed
            </motion.h1>

            <motion.div style={styles.roles} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
              <span className="gradient-text">
                <Typewriter
                  options={{
                    strings: ['UI/UX Designer', 'UX Researcher', 'Product Designer', 'Figma Prototyper'],
                    autoStart: true,
                    loop: true,
                    delay: 55,
                    deleteSpeed: 32,
                  }}
                />
              </span>
            </motion.div>

            <motion.p style={styles.summary} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}>
              A UI/UX Designer and BSCS graduate passionate about crafting intuitive, accessible
              and elegant digital experiences. I turn ideas into clean interfaces — from user
              research, wireframes and high-fidelity prototypes in Figma to responsive,
              detail-driven interface design.
            </motion.p>

            <motion.div
              className="hero-btn-group"
              style={styles.btnGroup}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75 }}
            >
              <Link to="projects" spy smooth duration={500} offset={-70} className="btn-primary ripple-btn">
                View My Work
              </Link>
              <Link to="contact" spy smooth duration={500} offset={-70} className="btn-secondary ripple-btn">
                Contact Me
              </Link>
            </motion.div>

            <motion.div
              className="hero-socials"
              style={styles.socials}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              {[
                { icon: <FaLinkedin size={20} />, url: 'https://www.linkedin.com/in/laiba-waheed' },
                { icon: <FaEnvelope size={19} />, url: 'mailto:wlaiba21@gmail.com' },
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

          {/* Right: Animated design visual */}
          <motion.div
            style={styles.contentRight}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
          >
            <Tilt tiltMaxAngleX={8} tiltMaxAngleY={8} glareEnable glareMaxOpacity={0.1} glareBorderRadius="50%" style={styles.tiltWrapper}>
              <motion.div
                style={styles.floatingContainer}
                animate={{ y: [0, -15, 0], scale: [1, 1.02, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <motion.div
                  style={styles.rotatingRing}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                />
                <div style={styles.glowRing} />
                <div className="glass" style={styles.profileCircleFrame}>
                  <DesignerAnimation />
                </div>

                <motion.span style={{ ...styles.floatingDot, top: '10%', left: '5%', background: 'var(--accent-blue)' }}
                  animate={{ y: [0, -8, 0], x: [0, 8, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} />
                <motion.span style={{ ...styles.floatingDot, bottom: '15%', right: '8%', background: 'var(--accent-teal)' }}
                  animate={{ y: [0, 10, 0], x: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} />
                <motion.span style={{ ...styles.floatingDot, top: '40%', right: '-4%', background: 'var(--accent-purple)' }}
                  animate={{ y: [0, -6, 0], x: [0, -8, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }} />
              </motion.div>
            </Tilt>
          </motion.div>
        </div>
      </div>

      <div style={styles.scrollDownWrap}>
        <Link to="about" spy smooth duration={500} style={styles.scrollLink}>
          <p style={styles.scrollText}>Scroll Down</p>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}>
            <FaChevronDown size={14} color="var(--text-secondary)" />
          </motion.div>
        </Link>
      </div>
    </section>
  );
};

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
  mouseGlow: { position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 },
  bgBlob1: {
    position: 'absolute', top: '10%', left: '-10%', width: '450px', height: '450px',
    background: 'radial-gradient(circle, rgba(123, 108, 246, 0.14) 0%, transparent 65%)',
    borderRadius: '50%', zIndex: 0, filter: 'blur(60px)',
  },
  bgBlob2: {
    position: 'absolute', bottom: '8%', right: '-10%', width: '500px', height: '500px',
    background: 'radial-gradient(circle, rgba(47, 214, 196, 0.12) 0%, transparent 65%)',
    borderRadius: '50%', zIndex: 0, filter: 'blur(70px)',
  },
  container: { position: 'relative', zIndex: 2, width: '100%', paddingTop: '40px', paddingBottom: '60px' },
  contentLeft: { flex: '1 1 540px' },
  contentRight: { flex: '1 1 380px', display: 'flex', justifyContent: 'center', alignItems: 'center' },
  availableBadge: {
    display: 'inline-flex', alignItems: 'center', padding: '8px 18px', borderRadius: '30px',
    marginBottom: '24px', backgroundColor: 'var(--glass-bg)', border: '1px solid var(--glass-border)',
    boxShadow: 'var(--shadow-sm)', cursor: 'default',
  },
  badgeText: { fontSize: '13px', fontWeight: '600', color: 'var(--text-secondary)', letterSpacing: '0.4px' },
  greeting: { fontSize: '18px', color: 'var(--text-secondary)', marginBottom: '6px', fontWeight: '600', letterSpacing: '0.8px' },
  name: { fontSize: 'clamp(2.4rem, 6vw, 4rem)', fontWeight: '700', marginBottom: '10px', color: 'var(--text-primary)', lineHeight: '1.05' },
  roles: { fontSize: 'clamp(1.3rem, 3vw, 1.75rem)', fontWeight: '600', marginBottom: '22px', display: 'flex', alignItems: 'center', height: '44px' },
  summary: { fontSize: '16px', color: 'var(--text-secondary)', marginBottom: '36px', maxWidth: '540px', lineHeight: '1.75' },
  btnGroup: { display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '30px' },
  socials: { display: 'flex', gap: '14px' },
  socialIcon: {
    width: '42px', height: '42px', borderRadius: '50%', backgroundColor: 'var(--glass-bg)',
    border: '1px solid var(--glass-border)', color: 'var(--text-secondary)',
    display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: 'var(--shadow-sm)', cursor: 'pointer',
  },
  tiltWrapper: { width: '330px', height: '330px', display: 'flex', justifyContent: 'center', alignItems: 'center' },
  floatingContainer: { width: '100%', height: '100%', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' },
  rotatingRing: {
    position: 'absolute', width: '105%', height: '105%', borderRadius: '50%',
    background: 'linear-gradient(45deg, var(--accent-blue) 0%, transparent 42%, var(--accent-teal) 72%, transparent 100%)',
    zIndex: 0, opacity: 0.75,
  },
  glowRing: {
    position: 'absolute', width: '100%', height: '100%', borderRadius: '50%',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    boxShadow: '0 0 40px rgba(123, 108, 246, 0.28), inset 0 0 20px rgba(47, 214, 196, 0.16)',
    zIndex: 1,
  },
  profileCircleFrame: {
    width: '94%', height: '94%', borderRadius: '50%', overflow: 'hidden',
    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2,
    border: '4px solid rgba(255, 255, 255, 0.08)',
  },
  floatingDot: { position: 'absolute', width: '12px', height: '12px', borderRadius: '50%', boxShadow: '0 0 10px currentColor', zIndex: 3 },
  scrollDownWrap: { position: 'absolute', bottom: '30px', left: '50%', transform: 'translateX(-50%)', zIndex: 5 },
  scrollLink: { display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' },
  scrollText: { fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '6px', letterSpacing: '1px', textTransform: 'uppercase' },
};

export default Hero;
