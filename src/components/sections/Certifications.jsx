import { motion } from 'framer-motion';
import { FaCode, FaCheckCircle } from 'react-icons/fa';

const certifications = [
  {
    icon: <FaCode />,
    title: 'Full Stack Development Course',
    issuer: 'UET',
    tag: 'Additional Learning',
    description:
      'Completed a Full Stack Development course at UET covering web application fundamentals. This supporting technical background helps me design interfaces with a clear understanding of how they are built.',
    highlights: ['Frontend & backend fundamentals', 'Web application development', 'Supporting design hand-off knowledge'],
  },
];

const Certifications = () => {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">Certifications</span>
          <h2 className="section-title">Certifications &amp; Additional Learning</h2>
          <p className="section-subtitle">
            Extra learning that supports my design practice — kept separate from my core UI/UX focus.
          </p>
        </motion.div>

        <div style={styles.grid}>
          {certifications.map((item, idx) => (
            <motion.div
              key={item.title}
              className="glass"
              style={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
            >
              <div style={styles.left}>
                <div style={styles.iconWrap}>{item.icon}</div>
              </div>
              <div style={styles.right}>
                <span style={styles.tag}>{item.tag}</span>
                <h3 style={styles.title}>{item.title}</h3>
                {item.issuer && <span style={styles.issuer}>{item.issuer}</span>}
                <p style={styles.desc}>{item.description}</p>
                <div style={styles.list}>
                  {item.highlights.map((h, i) => (
                    <span key={i} style={styles.listItem}>
                      <FaCheckCircle color="var(--accent-teal)" style={{ marginRight: 8, flexShrink: 0 }} />
                      {h}
                    </span>
                  ))}
                </div>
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
    background: 'rgba(47, 214, 196, 0.1)', color: 'var(--accent-teal)',
    border: '1px solid rgba(47, 214, 196, 0.22)',
    display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '26px',
  },
  right: { flex: '1 1 320px' },
  tag: {
    display: 'inline-block', padding: '4px 12px', borderRadius: '20px',
    background: 'var(--bg-tertiary)', border: '1px solid var(--glass-border)',
    fontSize: '12px', fontWeight: '600', color: 'var(--text-secondary)',
    letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: '12px',
  },
  title: { fontSize: '20px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '4px' },
  issuer: {
    display: 'block', fontSize: '13px', fontWeight: '600', color: 'var(--accent-teal)',
    letterSpacing: '0.04em', marginBottom: '14px',
  },
  desc: { fontSize: '15px', color: 'var(--text-secondary)', lineHeight: '1.75', marginBottom: '18px' },
  list: { display: 'flex', flexDirection: 'column', gap: '10px' },
  listItem: { display: 'flex', alignItems: 'center', fontSize: '14px', color: 'var(--text-secondary)' },
};

export default Certifications;
