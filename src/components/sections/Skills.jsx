import React from 'react';
import { motion } from 'framer-motion';

const skillsData = [
  {
    category: 'Frontend Development',
    items: [
      { name: 'HTML5', level: 95 },
      { name: 'CSS3', level: 90 },
      { name: 'JavaScript', level: 82 },
      { name: 'React.js', level: 80 },
      { name: 'Bootstrap', level: 88 },
      { name: 'Responsive Web Design', level: 92 },
    ],
  },
  {
    category: 'UI/UX Design',
    items: [
      { name: 'Figma', level: 90 },
      { name: 'Canva', level: 95 },
      { name: 'Wireframing', level: 88 },
      { name: 'Prototyping', level: 85 },
      { name: 'User Interface Design', level: 90 },
    ],
  },
  {
    category: 'Backend & Tools',
    items: [
      { name: 'Node.js', level: 65 },
      { name: 'Express.js', level: 60 },
      { name: 'MongoDB', level: 68 },
      { name: 'REST APIs', level: 72 },
      { name: 'Git & GitHub', level: 85 },
      { name: 'VS Code / Postman', level: 90 },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="gradient-text" style={styles.heading}>Technical Skills</h2>

          <div style={styles.grid}>
            {skillsData.map((group, idx) => (
              <motion.div
                key={idx}
                className="glass"
                style={styles.card}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <h3 style={styles.category}>{group.category}</h3>
                <div style={styles.skillsList}>
                  {group.items.map((skill, i) => (
                    <div key={i} style={styles.skillItem}>
                      <div style={styles.skillHeader}>
                        <span style={styles.skillName}>{skill.name}</span>
                        <span style={styles.skillLevel}>{skill.level}%</span>
                      </div>
                      <div style={styles.progressBarBg}>
                        <motion.div
                          style={styles.progressBarFill}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: i * 0.1 }}
                        />
                      </div>
                    </div>
                  ))}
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
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' },
  card: { padding: '35px', transition: 'transform 0.3s ease' },
  category: {
    fontSize: '20px', fontWeight: '600', marginBottom: '24px', color: 'var(--text-primary)',
    paddingBottom: '12px', borderBottom: '2px solid var(--accent-blue)',
    display: 'inline-block',
  },
  skillsList: { display: 'flex', flexDirection: 'column', gap: '18px' },
  skillItem: { width: '100%' },
  skillHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: '8px' },
  skillName: { fontWeight: '500', color: 'var(--text-primary)', fontSize: '14px' },
  skillLevel: { color: 'var(--text-secondary)', fontSize: '13px' },
  progressBarBg: { width: '100%', height: '8px', backgroundColor: 'var(--glass-border)', borderRadius: '4px', overflow: 'hidden' },
  progressBarFill: { height: '100%', background: 'var(--accent-gradient)', borderRadius: '4px' },
};

export default Skills;
