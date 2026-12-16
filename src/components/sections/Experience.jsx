import { motion } from 'framer-motion';
import { FaBriefcase, FaCheckCircle, FaAward } from 'react-icons/fa';

const experienceData = [
  {
    role: 'UI/UX Design Intern',
    company: 'DEVLOGIX',
    duration: '3 Months',
    status: 'Completed',
    description:
      'Successfully completed a 3-month UI/UX Design internship at DEVLOGIX, contributing to interface design work within a professional design team.',
    certificate:
      'Received a professional internship certificate on successful completion of the internship.',
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">Experience</span>
          <h2 className="section-title">Internship Experience</h2>
          <p className="section-subtitle">Hands-on design experience gained through professional internships.</p>
        </motion.div>

        <div style={styles.grid}>
          {experienceData.map((item, idx) => (
            <motion.div
              key={item.company}
              className="glass"
              style={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
            >
              <div style={styles.left}>
                <div style={styles.iconWrap}><FaBriefcase /></div>
              </div>
              <div style={styles.right}>
                <div style={styles.badgeRow}>
                  <span style={styles.tag}>Internship</span>
                  <span style={styles.statusTag}>
                    <FaCheckCircle style={{ marginRight: 6 }} />
                    {item.status}
                  </span>
                </div>
                <h3 style={styles.title}>{item.role}</h3>
                <span style={styles.company}>{item.company}</span>
                <p style={styles.desc}>{item.description}</p>
                <div style={styles.certificateRow}>
                  <FaAward color="var(--accent-teal)" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span style={styles.certificateText}>{item.certificate}</span>
                </div>
                <span style={styles.duration}>{item.duration}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const styles = {
  grid: { display: 'grid', gridTemplateColumns: '1fr', gap: '24px', maxWidth: '820px', margin: '0 auto' },
  card: { padding: '32px', display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'flex-start' },
  left: { flexShrink: 0 },
  iconWrap: {
    width: '60px', height: '60px', borderRadius: '16px',
    background: 'rgba(123, 108, 246, 0.1)', color: 'var(--accent-blue)',
    border: '1px solid rgba(123, 108, 246, 0.22)',
    display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '24px',
  },
  right: { flex: '1 1 320px' },
  badgeRow: { display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '12px' },
  tag: {
    display: 'inline-block', padding: '4px 12px', borderRadius: '20px',
    background: 'var(--bg-tertiary)', border: '1px solid var(--glass-border)',
    fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)',
    letterSpacing: '0.04em', textTransform: 'uppercase',
  },
  statusTag: {
    display: 'inline-flex', alignItems: 'center', padding: '4px 12px', borderRadius: '20px',
    background: 'rgba(47, 214, 196, 0.1)', border: '1px solid rgba(47, 214, 196, 0.22)',
    fontSize: '12px', fontWeight: '600', color: 'var(--accent-teal)',
    letterSpacing: '0.04em', textTransform: 'uppercase',
  },
  title: { fontSize: '20px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '4px' },
  company: {
    display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--accent-teal)',
    letterSpacing: '0.04em', marginBottom: '14px',
  },
  desc: { fontSize: '15px', color: 'var(--text-secondary)', lineHeight: '1.75', marginBottom: '16px' },
  certificateRow: { display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '16px' },
  certificateText: { fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6' },
  duration: {
    display: 'inline-block', padding: '5px 16px',
    backgroundColor: 'rgba(123, 108, 246, 0.12)', color: 'var(--accent-blue)',
    border: '1px solid rgba(123, 108, 246, 0.22)',
    borderRadius: '20px', fontSize: '13px', fontWeight: '600',
  },
};

export default Experience;
