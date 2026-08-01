import React from 'react';
import { motion } from 'framer-motion';
import { FaUserAlt, FaBullseye } from 'react-icons/fa';

const About = () => {
  return (
    <section id="about" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="gradient-text" style={styles.heading}>About Me</h2>

          <div style={styles.grid}>
            {/* Career Objective */}
            <motion.div
              className="glass"
              style={styles.card}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={{ y: -6 }}
            >
              <div style={styles.iconRow}>
                <div style={styles.iconCircle}><FaBullseye size={22} /></div>
                <h3 style={styles.cardHeading}>Career Objective</h3>
              </div>
              <p style={styles.text}>
                A passionate and creative BSCS graduate seeking an opportunity as a Frontend Developer
                and UI/UX Designer. Skilled in designing user-friendly interfaces using Figma and Canva,
                developing responsive web applications using React.js, HTML, CSS, JavaScript, and
                integrating backend APIs. Passionate about creating modern, interactive, and accessible
                user experiences while continuously learning new technologies.
              </p>
            </motion.div>

            {/* Who am I */}
            <motion.div
              className="glass"
              style={styles.card}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={{ y: -6 }}
            >
              <div style={styles.iconRow}>
                <div style={styles.iconCircle}><FaUserAlt size={20} /></div>
                <h3 style={styles.cardHeading}>Who Am I?</h3>
              </div>
              <p style={styles.text}>
                Hi! I'm <strong>Laiba Waheed</strong>, a fresh BSCS graduate from the University of
                Education, Lahore. I have a strong foundation in both frontend development and UI/UX
                design. My unique blend of technical skills and design sensibilities lets me build polished,
                end-to-end digital products — from Figma wireframes all the way to deployed React applications.
              </p>
              <div style={styles.infoRow}>
                <span style={styles.infoBadge}>📍 Lahore, Pakistan</span>
                <span style={styles.infoBadge}>🎓 BSCS – University of Education</span>
                <span style={styles.infoBadge}>🌐 English & Urdu</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const styles = {
  heading: { fontSize: '40px', fontWeight: '700', textAlign: 'center', marginBottom: '50px' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
    gap: '30px',
  },
  card: { padding: '35px', transition: 'transform 0.3s ease' },
  iconRow: { display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px' },
  iconCircle: {
    width: '50px', height: '50px', borderRadius: '50%',
    background: 'var(--accent-gradient)', color: '#fff',
    display: 'flex', justifyContent: 'center', alignItems: 'center',
    boxShadow: 'var(--shadow-sm)',
  },
  cardHeading: { fontSize: '22px', fontWeight: '600', color: 'var(--text-primary)' },
  text: { fontSize: '16px', color: 'var(--text-secondary)', lineHeight: '1.8' },
  infoRow: { display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '20px' },
  infoBadge: {
    padding: '6px 14px', backgroundColor: 'var(--bg-color)',
    border: '1px solid var(--glass-border)', borderRadius: '20px',
    fontSize: '13px', color: 'var(--text-primary)',
  },
};

export default About;
