import React from 'react';
import { motion } from 'framer-motion';
import { FaTrophy, FaCertificate, FaMedal, FaStar } from 'react-icons/fa';

const achievementsData = [
  { icon: <FaTrophy />, title: 'Best Final Year Project', description: 'Awarded for Waste2Worth smart recycling platform.' },
  { icon: <FaCertificate />, title: 'Frontend Certification', description: 'Certified React Developer from an accredited institution.' },
  { icon: <FaMedal />, title: 'Hackathon Winner', description: 'Secured 1st place in the university annual coding hackathon.' },
  { icon: <FaStar />, title: 'Top Performer', description: 'Recognized for excellent performance as a Computer & IT Instructor.' }
];

const Achievements = () => {
  return (
    <section id="achievements" className="section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="gradient-text" style={styles.heading}>Achievements</h2>
          
          <div style={styles.grid}>
            {achievementsData.map((item, index) => (
              <div key={index} className="glass" style={styles.card}>
                <div style={styles.icon}>{item.icon}</div>
                <div>
                  <h3 style={styles.title}>{item.title}</h3>
                  <p style={styles.description}>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const styles = {
  heading: {
    fontSize: '40px',
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: '50px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '30px',
  },
  card: {
    padding: '30px',
    borderRadius: 'var(--border-radius)',
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    transition: 'transform 0.3s ease',
  },
  icon: {
    fontSize: '40px',
    color: 'var(--accent-teal)',
  },
  title: {
    fontSize: '20px',
    color: 'var(--text-primary)',
    marginBottom: '8px',
  },
  description: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    lineHeight: '1.5',
  }
};

export default Achievements;
