import { motion } from 'framer-motion';
import { FaGraduationCap } from 'react-icons/fa';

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
          className="section-head"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">Education</span>
          <h2 className="section-title">Academic background</h2>
          <p className="section-subtitle">My educational journey and qualifications.</p>
        </motion.div>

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
              <div style={styles.timelineDot}><FaGraduationCap size={12} /></div>
              <div className="glass" style={styles.timelineContent}>
                <span style={styles.year}>{item.year}</span>
                <h3 style={styles.degree}>{item.degree}</h3>
                <h4 style={styles.institution}>{item.institution}</h4>
                <p style={styles.description}>{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const styles = {
  timeline: {
    position: 'relative', maxWidth: '820px', margin: '0 auto',
    paddingLeft: '38px', borderLeft: '2px solid var(--glass-border)',
  },
  timelineItem: { position: 'relative', marginBottom: '28px' },
  timelineDot: {
    position: 'absolute', left: '-49px', top: '22px',
    width: '26px', height: '26px', borderRadius: '50%',
    background: 'var(--accent-gradient)', color: '#fff',
    display: 'flex', justifyContent: 'center', alignItems: 'center',
    border: '4px solid var(--bg-secondary)',
    boxShadow: 'var(--shadow-sm)',
  },
  timelineContent: { padding: '28px' },
  year: {
    display: 'inline-block', padding: '5px 16px',
    backgroundColor: 'rgba(123, 108, 246, 0.12)', color: 'var(--accent-blue)',
    border: '1px solid rgba(123, 108, 246, 0.22)',
    borderRadius: '20px', fontSize: '13px', fontWeight: '600', marginBottom: '14px',
  },
  degree: { fontSize: '19px', color: 'var(--text-primary)', marginBottom: '6px', fontWeight: '700' },
  institution: { fontSize: '15px', color: 'var(--accent-teal)', marginBottom: '12px', fontWeight: '600' },
  description: { color: 'var(--text-secondary)', lineHeight: '1.7', fontSize: '15px' },
};

export default Education;
