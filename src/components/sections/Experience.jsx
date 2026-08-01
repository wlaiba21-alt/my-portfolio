import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCheckCircle, FaAward, FaCalendarAlt, FaBriefcase } from 'react-icons/fa';

const Experience = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const responsibilities = [
    'Taught students from primary to Intermediate level.',
    'Specialized in Computer Science, Mathematics, English, and Basic IT.',
    'Prepared students for school board examinations and assessments.',
    'Created personalized lesson plans according to each student\'s learning needs.',
    'Assisted with homework, assignments, presentations, and exam preparation.',
    'Improved students\' analytical, problem-solving, and communication skills.',
    'Maintained regular progress tracking and provided constructive feedback to students and parents.'
  ];

  const achievements = [
    'Successfully taught multiple students over 4+ years.',
    'Helped students achieve better academic performance and confidence.',
    'Built strong communication and mentoring skills through one-on-one teaching.'
  ];

  return (
    <section id="experience" className="section" style={{ backgroundColor: 'var(--bg-secondary)', position: 'relative' }}>
      <div className="container">
        
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={styles.headerContainer}
        >
          <h2 className="gradient-text" style={styles.heading}>Professional Experience</h2>
          <div style={styles.titleDivider} />
          <p style={styles.subHeading}>My teaching career timeline and contributions</p>
        </motion.div>

        {/* Timeline Container */}
        <motion.div 
          style={styles.timelineWrapper}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Vertical central timeline line */}
          <div style={styles.timelineLine} />

          {/* Experience Item Card */}
          <motion.div style={styles.timelineItem} variants={itemVariants}>
            {/* Timeline node */}
            <div style={styles.timelineNode}>
              <FaGraduationCap size={16} color="#ffffff" />
            </div>

            {/* Glassmorphism Card */}
            <div className="glass" style={styles.card}>
              <div style={styles.cardHeader}>
                <div style={styles.headerLeft}>
                  <div style={styles.roleRow}>
                    <FaBriefcase color="var(--accent-blue)" style={{ marginRight: '8px', marginTop: '4px' }} />
                    <h3 style={styles.title}>Home Tutor</h3>
                  </div>
                  <h4 style={styles.company}>Private Teaching  •  Lahore, Pakistan</h4>
                </div>
                <div style={styles.headerRight}>
                  <span style={styles.typeBadge}>Part-Time</span>
                  <span style={styles.dateBadge}>
                    <FaCalendarAlt style={{ marginRight: '6px' }} /> 2022 – Present (4+ Years)
                  </span>
                </div>
              </div>

              <p style={styles.desc}>
                Experienced Home Tutor with over 4 years of teaching experience, providing personalized academic support to students from primary level to Intermediate (ICS, FSC, FA, and ICom). Skilled in simplifying complex concepts, improving academic performance, and creating a positive learning environment.
              </p>

              {/* Responsibilities list */}
              <div style={styles.sectionDivider} />
              <h4 style={styles.subTitle}>🔑 Key Responsibilities</h4>
              <ul style={styles.list}>
                {responsibilities.map((item, i) => (
                  <li key={i} style={styles.listItem}>
                    <FaCheckCircle color="var(--accent-teal)" style={styles.listIcon} />
                    <span style={styles.listText}>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Achievements list */}
              <div style={styles.sectionDivider} />
              <h4 style={styles.subTitle}>🏆 Major Achievements</h4>
              <ul style={styles.list}>
                {achievements.map((item, i) => (
                  <li key={i} style={styles.listItem}>
                    <FaAward color="#f59e0b" style={styles.listIcon} />
                    <span style={styles.listText}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

const styles = {
  headerContainer: { textAlign: 'center', marginBottom: '60px' },
  heading: { fontSize: '42px', fontWeight: '800', marginBottom: '10px' },
  titleDivider: { width: '80px', height: '4px', background: 'var(--accent-gradient)', margin: '0 auto 16px', borderRadius: '2px' },
  subHeading: { color: 'var(--text-secondary)', fontSize: '18px' },

  timelineWrapper: {
    maxWidth: '900px',
    margin: '0 auto',
    position: 'relative',
    padding: '20px 0',
  },
  timelineLine: {
    position: 'absolute',
    left: '30px',
    top: '0',
    bottom: '0',
    width: '4px',
    background: 'linear-gradient(to bottom, var(--accent-blue), var(--accent-teal), transparent)',
    borderRadius: '2px',
    zIndex: 0,
  },
  timelineItem: {
    position: 'relative',
    paddingLeft: '70px',
    marginBottom: '40px',
    zIndex: 1,
  },
  timelineNode: {
    position: 'absolute',
    left: '12px',
    top: '32px',
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    backgroundColor: 'var(--accent-blue)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    boxShadow: '0 0 15px rgba(0, 113, 227, 0.4)',
    border: '4px solid var(--bg-color)',
    zIndex: 2,
  },
  card: {
    padding: '36px',
    borderRadius: '24px',
    transition: 'all 0.3s ease',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: '16px',
    marginBottom: '20px',
  },
  headerLeft: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  roleRow: {
    display: 'flex',
    alignItems: 'flex-start',
  },
  title: {
    fontSize: '24px',
    fontWeight: '800',
    color: 'var(--text-primary)',
    lineHeight: '1.2',
  },
  company: {
    fontSize: '15px',
    fontWeight: '600',
    color: 'var(--text-secondary)',
  },
  headerRight: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '8px',
  },
  typeBadge: {
    padding: '6px 14px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '700',
    backgroundColor: 'rgba(13, 148, 136, 0.1)',
    color: 'var(--accent-teal)',
    border: '1px solid rgba(13, 148, 136, 0.2)',
    textTransform: 'uppercase',
  },
  dateBadge: {
    padding: '6px 14px',
    borderRadius: '20px',
    fontSize: '12px',
    fontWeight: '600',
    backgroundColor: 'rgba(0, 113, 227, 0.1)',
    color: 'var(--accent-blue)',
    border: '1px solid rgba(0, 113, 227, 0.2)',
    display: 'inline-flex',
    alignItems: 'center',
  },
  desc: {
    color: 'var(--text-secondary)',
    fontSize: '15px',
    lineHeight: '1.75',
    marginBottom: '24px',
  },
  sectionDivider: {
    height: '1px',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    margin: '24px 0',
  },
  subTitle: {
    fontSize: '16px',
    fontWeight: '700',
    color: 'var(--text-primary)',
    marginBottom: '16px',
    textTransform: 'uppercase',
    letterSpacing: '0.8px',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  listItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
  },
  listIcon: {
    marginTop: '4px',
    flexShrink: 0,
  },
  listText: {
    fontSize: '14px',
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
  }
};

export default Experience;
