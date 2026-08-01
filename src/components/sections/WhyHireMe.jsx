import React from 'react';
import { motion } from 'framer-motion';

const reasons = [
  { title: 'Clean Code', desc: 'I write scalable, well-structured, and maintainable code following industry best practices.' },
  { title: 'Responsive Design', desc: 'My layouts work flawlessly across desktops, tablets, and mobile devices.' },
  { title: 'Creative UI', desc: 'I blend modern aesthetics with smooth animations to craft interfaces that stand out.' },
  { title: 'Fast Learner', desc: 'I adapt quickly to new technologies and thrive in dynamic environments.' },
  { title: 'Team Player', desc: 'Strong communication and collaboration skills honed through group projects and teaching.' },
  { title: 'Problem Solver', desc: 'I approach challenges methodically and find efficient, elegant solutions.' },
];

const WhyHireMe = () => {
  return (
    <section id="why-hire-me" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="gradient-text" style={styles.heading}>Why Hire Me?</h2>

          <div style={styles.grid}>
            {reasons.map((r, i) => (
              <motion.div
                key={i}
                className="glass"
                style={styles.card}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
              >
                <div style={styles.number}>0{i + 1}</div>
                <h3 style={styles.title}>{r.title}</h3>
                <p style={styles.desc}>{r.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const styles = {
  heading: { fontSize: '40px', fontWeight: '700', textAlign: 'center', marginBottom: '50px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '28px' },
  card: { padding: '32px', position: 'relative', overflow: 'hidden', transition: 'transform 0.3s ease' },
  number: {
    position: 'absolute', top: '-10px', right: '10px',
    fontSize: '80px', fontWeight: '800', color: 'var(--text-primary)', opacity: 0.07,
  },
  title: { fontSize: '19px', color: 'var(--text-primary)', marginBottom: '12px', fontWeight: '600', position: 'relative', zIndex: 1 },
  desc: { fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.7', position: 'relative', zIndex: 1 },
};

export default WhyHireMe;
