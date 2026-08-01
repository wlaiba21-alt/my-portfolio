import React from 'react';
import { motion } from 'framer-motion';
import { FaCode, FaLaptopCode, FaMobileAlt, FaPaintBrush, FaFigma, FaServer } from 'react-icons/fa';

const servicesData = [
  { icon: <FaCode />, title: 'Frontend Development', description: 'Building scalable and maintainable frontend architectures using modern frameworks.' },
  { icon: <FaLaptopCode />, title: 'React Development', description: 'Creating interactive, dynamic, and high-performance Single Page Applications with React.' },
  { icon: <FaMobileAlt />, title: 'Responsive Design', description: 'Ensuring your website looks and works perfectly on desktops, tablets, and mobile devices.' },
  { icon: <FaPaintBrush />, title: 'UI/UX Design', description: 'Designing intuitive, user-centric interfaces that provide exceptional user experiences.' },
  { icon: <FaFigma />, title: 'Figma Design', description: 'Creating high-fidelity wireframes, interactive prototypes, and design systems in Figma.' },
  { icon: <FaServer />, title: 'API Integration', description: 'Connecting frontend applications seamlessly with backend RESTful APIs and databases.' }
];

const Services = () => {
  return (
    <section id="services" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="gradient-text" style={styles.heading}>Services I Offer</h2>
          
          <div style={styles.grid}>
            {servicesData.map((service, index) => (
              <motion.div
                key={index}
                className="glass"
                style={styles.card}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div style={styles.iconContainer}>{service.icon}</div>
                <h3 style={styles.title}>{service.title}</h3>
                <p style={styles.description}>{service.description}</p>
              </motion.div>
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
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '30px',
  },
  card: {
    padding: '40px 30px',
    borderRadius: 'var(--border-radius)',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    transition: 'all 0.3s ease',
  },
  iconContainer: {
    width: '70px',
    height: '70px',
    borderRadius: '50%',
    backgroundColor: 'var(--bg-color)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '30px',
    color: 'var(--accent-blue)',
    marginBottom: '20px',
    boxShadow: 'var(--shadow-sm)',
  },
  title: {
    fontSize: '20px',
    color: 'var(--text-primary)',
    marginBottom: '15px',
  },
  description: {
    fontSize: '15px',
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
  }
};

export default Services;
