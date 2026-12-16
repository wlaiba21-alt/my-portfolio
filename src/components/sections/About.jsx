import { motion } from 'framer-motion';
import { FaBullseye, FaUserAlt, FaSearch, FaPenNib, FaLayerGroup } from 'react-icons/fa';

const process = [
  { icon: <FaSearch />, title: 'Research', desc: 'Understanding users, goals and problems before designing.' },
  { icon: <FaPenNib />, title: 'Wireframe', desc: 'Sketching flows and low-fidelity layouts for clarity.' },
  { icon: <FaLayerGroup />, title: 'Design', desc: 'Crafting polished interfaces with strong design principles.' },
];

const About = () => {
  return (
    <section id="about" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">About Me</span>
          <h2 className="section-title">Designing with purpose &amp; clarity</h2>
          <p className="section-subtitle">
            I&apos;m a UI/UX Designer who cares about how interfaces look, feel and function for real people.
          </p>
        </motion.div>

        <div style={styles.grid}>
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
              <div style={styles.iconCircle}><FaBullseye size={20} /></div>
              <h3 style={styles.cardHeading}>Career Objective</h3>
            </div>
            <p style={styles.text}>
              A creative and detail-oriented UI/UX Designer and BSCS graduate seeking an entry-level
              UI/UX role. I design user-friendly, accessible interfaces in Figma — from user research
              and wireframing to high-fidelity prototyping — applying strong design principles,
              auto layout and responsive design to deliver intuitive digital experiences.
            </p>
          </motion.div>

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
              <div style={styles.iconCircle}><FaUserAlt size={18} /></div>
              <h3 style={styles.cardHeading}>Who Am I?</h3>
            </div>
            <p style={styles.text}>
              Hi! I&apos;m <strong>Laiba Waheed</strong>, a fresh BSCS graduate from the University of
              Education, Lahore, with a strong focus on UI/UX design. I enjoy turning complex problems
              into simple, elegant interfaces, and I care deeply about visual detail, usability and
              accessibility.
            </p>
            <div style={styles.infoRow}>
              <span style={styles.infoBadge}>📍 Lahore, Pakistan</span>
              <span style={styles.infoBadge}>🎓 BSCS – University of Education</span>
              <span style={styles.infoBadge}>🌐 English &amp; Urdu</span>
            </div>
          </motion.div>
        </div>

        {/* Design process strip */}
        <div style={styles.processGrid}>
          {process.map((step, i) => (
            <motion.div
              key={step.title}
              className="glass"
              style={styles.processCard}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ y: -6 }}
            >
              <div style={styles.processIcon}>{step.icon}</div>
              <h4 style={styles.processTitle}>{step.title}</h4>
              <p style={styles.processDesc}>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const styles = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '28px', marginBottom: '28px' },
  card: { padding: '36px', transition: 'transform 0.3s ease' },
  iconRow: { display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px' },
  iconCircle: {
    width: '48px', height: '48px', borderRadius: '14px',
    background: 'var(--accent-gradient)', color: '#fff',
    display: 'flex', justifyContent: 'center', alignItems: 'center',
    boxShadow: 'var(--shadow-sm)',
  },
  cardHeading: { fontSize: '21px', fontWeight: '700', color: 'var(--text-primary)' },
  text: { fontSize: '15.5px', color: 'var(--text-secondary)', lineHeight: '1.8' },
  infoRow: { display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '22px' },
  infoBadge: {
    padding: '6px 14px', backgroundColor: 'var(--bg-color)',
    border: '1px solid var(--glass-border)', borderRadius: '20px',
    fontSize: '13px', color: 'var(--text-primary)',
  },
  processGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' },
  processCard: { padding: '28px' },
  processIcon: {
    width: '42px', height: '42px', borderRadius: '12px',
    background: 'rgba(123, 108, 246, 0.12)', color: 'var(--accent-blue)',
    display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '18px', marginBottom: '16px',
  },
  processTitle: { fontSize: '17px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px' },
  processDesc: { fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.65' },
};

export default About;
