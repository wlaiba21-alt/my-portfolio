import React from 'react';
import { motion } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import {
  FaGraduationCap, FaBriefcase, FaCode, FaLanguage,
  FaUserTie, FaMapMarkerAlt, FaEnvelope, FaPhoneAlt,
  FaBullseye, FaTools, FaPalette, FaHeart
} from 'react-icons/fa';

/* ─── DATA ─────────────────────────────────────────────────────────────────── */
const skillSections = [
  {
    title: 'Frontend Development',
    color: '#2563eb',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap', 'Responsive Web Design'],
  },
  {
    title: 'UI/UX Design',
    color: '#0d9488',
    items: ['Figma', 'Canva', 'Wireframing', 'Prototyping', 'User Interface Design'],
  },
  {
    title: 'Backend Knowledge',
    color: '#7c3aed',
    items: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
  },
  {
    title: 'Tools & Software',
    color: '#ea580c',
    items: ['VS Code', 'Git & GitHub', 'Postman', 'npm', 'MS Word', 'MS Excel', 'MS PowerPoint'],
  },
];

const educationItems = [
  {
    year: '2022 – 2026',
    degree: 'BS Computer Science',
    institution: 'University of Education, Lahore',
    detail: 'Fresh Graduate | Focus: Software Engineering, Web Technologies, UI/UX Design',
  },
  {
    year: '2020 – 2022',
    degree: 'Intermediate – ICS (Physics)',
    institution: 'BISE Lahore',
    detail: 'Computer Science, Mathematics, Physics',
  },
  {
    year: '2018 – 2020',
    degree: 'Matric – Computer Science',
    institution: 'BISE Lahore',
    detail: 'Computer Science major',
  },
];

const experienceItems = [
  {
    role: 'Home Tutor (Part-Time)',
    company: 'Private Teaching, Lahore, Pakistan',
    period: '2022 – Present (4+ Years)',
    detail: 'Providing personalized academic support and simplifying complex concepts for students from primary to Intermediate (ICS, FSC, FA, ICom) levels.',
    bullets: [
      'Taught Computer Science, Mathematics, English, and Basic IT.',
      'Prepared students for school board examinations and assessments.',
      'Created personalized lesson plans tailored to student needs.',
      'Assisted with homework, assignments, and exam preparation.',
      'Improved analytical, problem-solving, and communication skills.',
      'Provided progress tracking and feedback to students & parents.',
    ],
  },
];

const projectsResume = [
  {
    name: 'Waste2Worth – AI Powered Smart Recycling Marketplace',
    role: 'Frontend Developer & UI/UX Designer',
    tech: 'React.js · JavaScript · HTML5 · CSS3 · Bootstrap · Node.js · Express.js · MongoDB',
    bullets: [
      'Designed complete UI/UX in Figma including wireframes and modern interfaces.',
      'Developed frontend using React.js, HTML5, CSS3, JavaScript, and Bootstrap.',
      'Integrated backend APIs and built responsive dashboards & marketplace pages.',
      'Ensured cross-browser compatibility and mobile-first responsive layouts.',
    ],
  },
];

const softSkills = ['Communication', 'Teamwork', 'Problem Solving', 'Creativity', 'Time Management'];
const languages = [{ lang: 'English', level: 'Fluent' }, { lang: 'Urdu', level: 'Native' }];

/* ─── HELPERS ───────────────────────────────────────────────────────────────── */
const SectionCard = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    style={{ height: '100%' }}
  >
    <Tilt tiltMaxAngleX={4} tiltMaxAngleY={4} glareEnable glareMaxOpacity={0.08} glareBorderRadius="20px" style={{ height: '100%' }}>
      <div className="glass" style={styles.card}>{children}</div>
    </Tilt>
  </motion.div>
);

const CardTitle = ({ icon, label }) => (
  <div style={styles.cardTitleRow}>
    <div style={styles.titleIcon}>{icon}</div>
    <h3 style={styles.cardTitle}>{label}</h3>
  </div>
);

const Timeline = ({ items }) => (
  <div style={styles.timeline}>
    {items.map((item, i) => (
      <div key={i} style={styles.tlItem}>
        <div style={styles.tlDot} />
        <span style={styles.dateBadge}>{item.year || item.period}</span>
        <h4 style={styles.tlTitle}>{item.degree || item.role || item.name}</h4>
        <p style={styles.tlSub}>{item.institution || item.company || item.role}</p>
        {item.detail && <p style={styles.tlDetail}>{item.detail}</p>}
        {item.bullets && (
          <ul style={styles.bullets}>
            {item.bullets.map((b, j) => <li key={j} style={styles.bulletItem}>▹ {b}</li>)}
          </ul>
        )}
        {item.tech && <p style={styles.techTag}>{item.tech}</p>}
      </div>
    ))}
  </div>
);

/* ─── COMPONENT ─────────────────────────────────────────────────────────────── */
const Resume = () => {
  return (
    <section id="resume" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="gradient-text" style={styles.heading}>My Resume</h2>

          {/* CV Buttons */}
          <div style={styles.cvBtnRow}>
            <a href="/assets/Laiba_Waheed_CV.pdf" download="Laiba_Waheed_CV.pdf" className="ripple-btn" style={styles.cvBtn}>
              ↓ Download CV
            </a>
            <a href="/assets/Laiba_Waheed_CV.pdf" target="_blank" rel="noreferrer" className="ripple-btn" style={styles.cvBtnOutline}>
              👁 View Full CV
            </a>
          </div>

          {/* ── Row 1: Profile + Contact ──────────────────────────────── */}
          <div style={styles.row}>
            <div style={{ flex: '2 1 400px' }}>
              <SectionCard delay={0.0}>
                <CardTitle icon={<FaBullseye />} label="Career Objective" />
                <p style={styles.bodyText}>
                  A passionate and creative BSCS graduate seeking an opportunity as a Frontend Developer
                  and UI/UX Designer. Skilled in designing user-friendly interfaces using Figma and Canva,
                  developing responsive web applications using React.js, HTML, CSS, JavaScript, and
                  integrating backend APIs. Passionate about creating modern, interactive, and accessible
                  user experiences while continuously learning new technologies.
                </p>
              </SectionCard>
            </div>
            <div style={{ flex: '1 1 260px' }}>
              <SectionCard delay={0.1}>
                <CardTitle icon={<FaUserTie />} label="Contact" />
                <ul style={styles.contactList}>
                  <li style={styles.contactItem}><FaMapMarkerAlt style={styles.cIco}/> Lahore, Pakistan</li>
                  <li style={styles.contactItem}><FaPhoneAlt style={styles.cIco}/> +92 326 8550158</li>
                  <li style={styles.contactItem}><FaEnvelope style={styles.cIco}/> wlaiba21@gmail.com</li>
                </ul>
              </SectionCard>
            </div>
          </div>

          {/* ── Row 2: Education + Experience ────────────────────────── */}
          <div style={styles.row}>
            <div style={{ flex: '1 1 320px' }}>
              <SectionCard delay={0.1}>
                <CardTitle icon={<FaGraduationCap />} label="Education" />
                <Timeline items={educationItems} />
              </SectionCard>
            </div>
            <div style={{ flex: '1 1 380px' }}>
              <SectionCard delay={0.2}>
                <CardTitle icon={<FaBriefcase />} label="Experience" />
                <Timeline items={experienceItems} />
              </SectionCard>
            </div>
          </div>

          {/* ── Row 3: Skills ─────────────────────────────────────────── */}
          <div style={styles.row}>
            {skillSections.map((sec, idx) => (
              <div key={idx} style={{ flex: '1 1 240px' }}>
                <SectionCard delay={idx * 0.08}>
                  <CardTitle icon={idx < 2 ? <FaPalette /> : <FaTools />} label={sec.title} />
                  <div style={styles.badgeWrap}>
                    {sec.items.map((item, i) => (
                      <span key={i} style={{ ...styles.badge, borderColor: sec.color, color: sec.color }}>
                        {item}
                      </span>
                    ))}
                  </div>
                </SectionCard>
              </div>
            ))}
          </div>

          {/* ── Row 4: Projects ────────────────────────────────────────── */}
          <div style={styles.row}>
            {projectsResume.map((p, i) => (
              <div key={i} style={{ flex: '1 1 100%' }}>
                <SectionCard delay={i * 0.1}>
                  <CardTitle icon={<FaCode />} label="Project" />
                  <Timeline items={[p]} />
                </SectionCard>
              </div>
            ))}
          </div>

          {/* ── Row 5: Soft Skills + Languages ───────────────────────── */}
          <div style={styles.row}>
            <div style={{ flex: '1 1 280px' }}>
              <SectionCard delay={0.1}>
                <CardTitle icon={<FaHeart />} label="Soft Skills" />
                <div style={styles.badgeWrap}>
                  {softSkills.map((s, i) => (
                    <span key={i} style={styles.softBadge}>{s}</span>
                  ))}
                </div>
              </SectionCard>
            </div>
            <div style={{ flex: '1 1 240px' }}>
              <SectionCard delay={0.2}>
                <CardTitle icon={<FaLanguage />} label="Languages" />
                {languages.map((l, i) => (
                  <div key={i} style={styles.langRow}>
                    <span style={styles.langName}>{l.lang}</span>
                    <span style={styles.langLevel}>{l.level}</span>
                  </div>
                ))}
              </SectionCard>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

/* ─── STYLES ────────────────────────────────────────────────────────────────── */
const styles = {
  heading: { fontSize: '40px', fontWeight: '700', textAlign: 'center', marginBottom: '20px' },
  cvBtnRow: { display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '50px', flexWrap: 'wrap' },
  cvBtn: {
    padding: '14px 32px', backgroundColor: 'var(--accent-blue)', color: '#fff',
    borderRadius: '30px', fontWeight: '600', cursor: 'pointer', fontSize: '15px',
    boxShadow: 'var(--shadow-md)',
  },
  cvBtnOutline: {
    padding: '12px 32px', backgroundColor: 'transparent', color: 'var(--text-primary)',
    border: '2px solid var(--glass-border)', borderRadius: '30px',
    fontWeight: '600', cursor: 'pointer', fontSize: '15px',
  },
  row: { display: 'flex', gap: '28px', flexWrap: 'wrap', marginBottom: '28px', alignItems: 'stretch' },
  card: { padding: '30px', height: '100%', boxSizing: 'border-box' },
  cardTitleRow: { display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' },
  titleIcon: {
    width: '42px', height: '42px', borderRadius: '50%',
    background: 'var(--accent-gradient)', color: '#fff',
    display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '18px',
  },
  cardTitle: { fontSize: '20px', fontWeight: '700', color: 'var(--text-primary)' },
  bodyText: { fontSize: '15px', color: 'var(--text-secondary)', lineHeight: '1.8' },
  contactList: { display: 'flex', flexDirection: 'column', gap: '14px' },
  contactItem: { display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-primary)', fontSize: '14px' },
  cIco: { color: 'var(--accent-blue)', fontSize: '16px', flexShrink: 0 },
  timeline: { paddingLeft: '22px', borderLeft: '2px solid var(--accent-blue)' },
  tlItem: { position: 'relative', marginBottom: '28px' },
  tlDot: {
    position: 'absolute', left: '-30px', top: '6px',
    width: '13px', height: '13px', borderRadius: '50%',
    backgroundColor: 'var(--accent-teal)', border: '2px solid var(--bg-secondary)',
  },
  dateBadge: {
    display: 'inline-block', padding: '4px 12px', borderRadius: '20px',
    backgroundColor: 'rgba(37,99,235,0.1)', color: 'var(--accent-blue)',
    fontSize: '12px', fontWeight: '600', marginBottom: '8px',
  },
  tlTitle: { fontSize: '16px', color: 'var(--text-primary)', fontWeight: '700', marginBottom: '4px' },
  tlSub: { fontSize: '13px', color: 'var(--accent-teal)', fontWeight: '500', marginBottom: '6px' },
  tlDetail: { fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.6' },
  bullets: { paddingTop: '8px', display: 'flex', flexDirection: 'column', gap: '5px' },
  bulletItem: { fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.6' },
  techTag: { marginTop: '8px', fontSize: '12px', color: 'var(--accent-blue)', fontStyle: 'italic' },
  badgeWrap: { display: 'flex', flexWrap: 'wrap', gap: '10px' },
  badge: {
    padding: '6px 14px', borderRadius: '8px',
    border: '1.5px solid', fontSize: '13px', fontWeight: '500',
    backgroundColor: 'transparent',
  },
  softBadge: {
    padding: '8px 16px', borderRadius: '20px', fontSize: '13px', fontWeight: '500',
    backgroundColor: 'rgba(13,148,136,0.1)', color: 'var(--accent-teal)',
    border: '1px solid rgba(13,148,136,0.3)',
  },
  langRow: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    marginBottom: '16px', padding: '12px 16px', borderRadius: '10px',
    backgroundColor: 'var(--bg-color)', border: '1px solid var(--glass-border)',
  },
  langName: { fontSize: '15px', fontWeight: '600', color: 'var(--text-primary)' },
  langLevel: { fontSize: '13px', color: 'var(--accent-teal)', fontWeight: '500' },
};

export default Resume;
