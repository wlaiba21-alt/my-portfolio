import React from 'react';
import { motion } from 'framer-motion';

const educationData = [
  {
    year: '2022 – 2026',
    degree: 'Bachelor of Science in Computer Science (BSCS)',
    institution: 'University of Education, Lahore',
    description: 'Fresh Graduate. Focus on software engineering, web technologies, and UI/UX design.',
  },
  {
    year: '2020 – 2022',
    degree: 'Intermediate – ICS (Physics)',
    institution: 'BISE Lahore',
    description: 'Completed Intermediate with Computer Science, Mathematics, and Physics.',
  },
  {
    year: '2018 – 2020',
    degree: 'Matric – Computer Science',
    institution: 'BISE Lahore',
    description: 'Completed Matriculation with Computer Science as a major subject.',
  },
];

const Education = () => {
  return (
    <section id="education" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="gradient-text" style={styles.heading}>Education Timeline</h2>

          <div style={styles.timeline}>
            {educationData.map((item, index) => (
              <motion.div
                key={index}
                style={styles.timelineItem}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                <div style={styles.timelineDot} />
                <div className="glass" style={styles.timelineContent}>
                  <span style={styles.year}>{item.year}</span>
                  <h3 style={styles.degree}>{item.degree}</h3>
                  <h4 style={styles.institution}>{item.institution}</h4>
                  <p style={styles.description}>{item.description}</p>
                </div>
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
  timeline: {
    position: 'relative', maxWidth: '800px', margin: '0 auto',
    paddingLeft: '35px', borderLeft: '2px solid var(--accent-blue)',
  },
  timelineItem: { position: 'relative', marginBottom: '40px' },
  timelineDot: {
    position: 'absolute', left: '-43px', top: '14px',
    width: '16px', height: '16px', borderRadius: '50%',
    backgroundColor: 'var(--accent-teal)', border: '3px solid var(--bg-secondary)',
  },
  timelineContent: { padding: '28px' },
  year: {
    display: 'inline-block', padding: '5px 16px',
    backgroundColor: 'var(--accent-blue)', color: '#fff',
    borderRadius: '20px', fontSize: '13px', fontWeight: '600', marginBottom: '14px',
  },
  degree: { fontSize: '20px', color: 'var(--text-primary)', marginBottom: '6px', fontWeight: '600' },
  institution: { fontSize: '15px', color: 'var(--accent-teal)', marginBottom: '12px', fontWeight: '500' },
  description: { color: 'var(--text-secondary)', lineHeight: '1.7', fontSize: '15px' },
};

export default Education;
