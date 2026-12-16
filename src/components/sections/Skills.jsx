import { motion } from 'framer-motion';
import {
  FaFigma, FaPencilAlt, FaProjectDiagram, FaUsers, FaThLarge,
  FaRegLightbulb, FaObjectGroup, FaMobileAlt, FaLayerGroup,
} from 'react-icons/fa';

const skills = [
  { icon: <FaFigma />, name: 'Figma', desc: 'My primary tool for interface design and clickable prototypes.' },
  { icon: <FaPencilAlt />, name: 'Wireframing', desc: 'Structuring layouts and user flows before visual design.' },
  { icon: <FaProjectDiagram />, name: 'Prototyping', desc: 'Turning static screens into interactive, testable flows.' },
  { icon: <FaUsers />, name: 'User Research', desc: 'Understanding user needs, goals and pain points.' },
  { icon: <FaThLarge />, name: 'User Interface Design', desc: 'Designing clean, consistent and accessible screens.' },
  { icon: <FaRegLightbulb />, name: 'User Experience Design', desc: 'Shaping smooth and intuitive end-to-end journeys.' },
  { icon: <FaObjectGroup />, name: 'Auto Layout', desc: 'Building flexible, responsive components in Figma.' },
  { icon: <FaMobileAlt />, name: 'Responsive Design', desc: 'Designs that adapt across desktop, tablet and mobile.' },
  { icon: <FaLayerGroup />, name: 'Design Principles', desc: 'Applying hierarchy, spacing, colour and typography.' },
];

const Skills = () => {
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">Skills</span>
          <h2 className="section-title">What I design with</h2>
          <p className="section-subtitle">
            A focused UI/UX toolkit spanning research, wireframing, prototyping and interface design.
          </p>
        </motion.div>

        <div style={styles.grid}>
          {skills.map((skill, idx) => (
            <motion.div
              key={skill.name}
              className="glass"
              style={styles.card}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.08 }}
              whileHover={{ y: -8 }}
            >
              <div style={styles.iconWrap}>{skill.icon}</div>
              <h3 style={styles.name}>{skill.name}</h3>
              <p style={styles.desc}>{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const styles = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' },
  card: { padding: '30px', position: 'relative', overflow: 'hidden' },
  iconWrap: {
    width: '52px', height: '52px', borderRadius: '14px',
    display: 'flex', justifyContent: 'center', alignItems: 'center',
    fontSize: '22px', marginBottom: '18px',
    color: 'var(--accent-blue)',
    background: 'rgba(123, 108, 246, 0.1)',
    border: '1px solid rgba(123, 108, 246, 0.2)',
  },
  name: { fontSize: '17px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '8px' },
  desc: { fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.65' },
};

export default Skills;
