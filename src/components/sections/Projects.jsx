import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Tilt from 'react-parallax-tilt';
import {
  FaGithub, FaExternalLinkAlt, FaTimes, FaExpand, FaReact, FaNodeJs,
  FaBootstrap, FaChevronLeft, FaChevronRight, FaHtml5, FaCss3Alt,
  FaUserTie, FaCalendarAlt, FaLayerGroup, FaMobileAlt, FaArrowRight,
  FaCheckCircle, FaLightbulb, FaTools
} from 'react-icons/fa';
import { SiMongodb, SiExpress, SiJavascript, SiPostman, SiFigma } from 'react-icons/si';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';

// ─── Waste2Worth Project Data ──────────────────────────────────────────────────
const projectData = {
  title: 'Waste2Worth',
  tagline: 'AI Powered Smart Recycling Marketplace',
  role: 'Frontend Developer & UI/UX Designer',
  period: '2024 (Completed)',
  platform: 'MERN Stack Web Application',
  github: 'https://github.com/wlaiba21/Waste2Worth', // placeholder or real link if available
  live: '#',
  description:
    'Waste2Worth is a MERN Stack web application that transforms recyclable waste into valuable products through an AI-powered marketplace. The platform connects Users, Vendors, Riders, Buyers, and Admins to promote sustainable recycling, secure transactions, and a circular economy.',
  
  screenshots: [
    { url: '/images/home.png', caption: 'Home Page', desc: 'Modern responsive landing page showcasing the Waste2Worth platform with AI-powered recycling services.' },
    { url: '/images/login.png', caption: 'Login Page', desc: 'Secure authentication system supporting user login and registration.' },
    { url: '/images/userdashboard.png', caption: 'User Dashboard', desc: 'User dashboard for managing recycling requests, orders, wallet, notifications, and profile.' },
    { url: '/images/vendordashbaord.png', caption: 'Vendor Dashboard', desc: 'Vendor dashboard for handling recycling requests, products, earnings, and customer management.' },
    { url: '/images/riderdashbaord.png', caption: 'Rider Dashboard', desc: 'Rider dashboard for assigned pickups, deliveries, and order tracking.' },
    { url: '/images/admindashboard.png', caption: 'Admin Dashboard', desc: 'Comprehensive admin panel for platform management, analytics, users, vendors, riders, and reports.' },
    { url: '/images/marketplace.png', caption: 'Marketplace', desc: 'Eco-friendly marketplace where recycled products are listed, explored, and purchased.' },
    { url: '/images/Aiassistant.png', caption: 'AI Assistant', desc: 'Integrated AI chatbot providing recycling guidance, waste classification assistance, and user support.' },
    { url: '/images/chat.png', caption: 'Real-Time Chat', desc: 'Real-time communication system enabling users and vendors to discuss recycling requests and product details.' },
    { url: '/images/wallet.png', caption: 'Wallet System', desc: 'Digital wallet for balance management, earnings, transactions, and commission distribution.' },
  ],

  techStack: [
    { icon: <FaReact />, label: 'React.js', color: '#61dafb' },
    { icon: <SiJavascript />, label: 'JavaScript', color: '#f7df1e' },
    { icon: <FaHtml5 />, label: 'HTML5', color: '#e34f26' },
    { icon: <FaCss3Alt />, label: 'CSS3', color: '#1572b6' },
    { icon: <FaBootstrap />, label: 'Bootstrap', color: '#7952b3' },
    { icon: <FaNodeJs />, label: 'Node.js', color: '#3c873a' },
    { icon: <SiExpress />, label: 'Express.js', color: '#ffffff' },
    { icon: <SiMongodb />, label: 'MongoDB', color: '#4db33d' },
    { icon: <SiPostman />, label: 'REST APIs', color: '#ff6c37' },
    { icon: <SiFigma />, label: 'Figma (UI/UX)', color: '#f24e1e' },
  ],

  features: [
    { title: 'AI Assistant Chatbot', desc: 'Integrated AI chatbot providing instant guidance, waste classification, and user queries.' },
    { title: 'User, Vendor, Rider & Admin Dashboards', desc: 'Tailored portals for managing recycling requests, product catalogs, earnings, and system reports.' },
    { title: 'Smart Marketplace', desc: 'An eco-friendly store listing recycled goods where buyers buy and vendors sell recyclables.' },
    { title: 'Digital Wallet System', desc: 'Manage balances, verify payment histories, track vendor earnings, and distribute rider commissions.' },
    { title: 'Real-Time Communication', desc: 'Built-in real-time chat interface connecting waste sellers with vendors for order alignment.' },
    { title: 'Seamless Pickups', desc: 'Rider assignments, state tracker updates, and responsive maps for physical recycling collection.' },
  ],

  responsibilities: [
    'Designed the complete UI/UX mockup screens, layouts, and responsive flow using Figma.',
    'Developed the high-performance responsive frontend application using React.js, HTML5, and CSS3.',
    'Built reusable, interactive React components with consistent design tokens.',
    'Integrated backend REST APIs for authentication, dashboards, and live transactions.',
    'Designed and implemented four specific role dashboards: User, Vendor, Rider, and Admin.',
    'Developed marketplace listing, filters, cart interfaces, and order placement flows.',
    'Built a digital wallet UI visualizing balances, deposits, withdrawals, and ledger transactions.',
    'Designed the AI Assistant chatbot interface with responsive input fields and typing states.',
    'Implemented real-time Chat UI with scroll-to-bottom lists, typing indicators, and user avatars.',
    'Optimized frontend responsive behaviors for desktop, tablet, and mobile viewports.',
  ],

  challenges: [
    { issue: 'Managing multiple user states & dashboards', solve: 'Architected modular dashboard layouts using React state hooks to cleanly isolate User, Vendor, Rider, and Admin interfaces.' },
    { issue: 'Making complex tables responsive', solve: 'Utilized custom CSS grid and Bootstrap cards to transform heavy table data into layout-friendly blocks on mobile viewports.' },
    { issue: 'Consistent visual components', solve: 'Established a standardized CSS design system with reusable variables for gradients, glassmorphism borders, and custom buttons.' },
  ],

  enhancements: [
    'IoT Smart Bin Integration — Read smart waste level telemetry directly on user dashboards.',
    'Gamification & Rewards — Introduce recycling badges and points exchangeable for local gift cards.',
    'Advanced GIS Mapping — Optimize rider pick-up route sequences using live routing algorithms.',
  ]
};

// ─── Lightbox Component ─────────────────────────────────────────────────────────
const Lightbox = ({ images, currentIndex, onClose, onPrev, onNext }) => (
  <AnimatePresence>
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={lightboxStyles.overlay}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        style={lightboxStyles.modal}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} style={lightboxStyles.close} aria-label="Close Lightbox">
          <FaTimes />
        </button>
        {images.length > 1 && (
          <button onClick={onPrev} style={{ ...lightboxStyles.arrow, left: '16px' }} aria-label="Previous image">
            <FaChevronLeft />
          </button>
        )}
        <div style={lightboxStyles.mediaContainer}>
          <img src={images[currentIndex].url} alt={images[currentIndex].caption} style={lightboxStyles.img} />
        </div>
        <div style={lightboxStyles.meta}>
          <h4 style={lightboxStyles.title}>{images[currentIndex].caption}</h4>
          <p style={lightboxStyles.desc}>{images[currentIndex].desc}</p>
        </div>
        {images.length > 1 && (
          <button onClick={onNext} style={{ ...lightboxStyles.arrow, right: '16px' }} aria-label="Next image">
            <FaChevronRight />
          </button>
        )}
      </motion.div>
    </motion.div>
  </AnimatePresence>
);

const lightboxStyles = {
  overlay: {
    position: 'fixed', inset: 0, backgroundColor: 'rgba(5, 8, 22, 0.95)',
    zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'center',
    backdropFilter: 'blur(10px)',
  },
  modal: {
    position: 'relative', maxWidth: '1050px', width: '92%',
    borderRadius: '24px', overflow: 'hidden', display: 'flex',
    flexDirection: 'column', alignItems: 'center',
    background: 'rgba(15, 23, 42, 0.8)', border: '1px solid rgba(255, 255, 255, 0.1)',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)', padding: '20px',
  },
  mediaContainer: { width: '100%', display: 'flex', justifyContent: 'center' },
  img: { maxWidth: '100%', maxHeight: '60vh', borderRadius: '14px', objectFit: 'contain', border: '1px solid rgba(255,255,255,0.05)' },
  meta: { textAlign: 'center', marginTop: '16px', maxWidth: '800px' },
  title: { color: '#ffffff', fontSize: '18px', fontWeight: '700', marginBottom: '6px' },
  desc: { color: '#94a3b8', fontSize: '14px', lineHeight: '1.5' },
  close: {
    position: 'absolute', top: '16px', right: '16px',
    width: '40px', height: '40px', borderRadius: '50%',
    backgroundColor: 'rgba(239, 68, 68, 0.2)', border: '1px solid rgba(239, 68, 68, 0.4)',
    color: '#ef4444', fontSize: '16px', cursor: 'pointer', display: 'flex',
    justifyContent: 'center', alignItems: 'center', zIndex: 10, transition: 'all 0.2s',
  },
  arrow: {
    position: 'absolute', top: '45%', transform: 'translateY(-50%)',
    width: '46px', height: '46px', borderRadius: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)',
    color: '#ffffff', fontSize: '18px', cursor: 'pointer',
    display: 'flex', justifyContent: 'center', alignItems: 'center',
    backdropFilter: 'blur(8px)', transition: 'all 0.2s',
  },
};

// ─── Component ──────────────────────────────────────────────────────────────────
const Projects = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [lightboxImages, setLightboxImages] = useState(projectData.screenshots);

  const openLightbox = (images, i) => {
    setLightboxImages(images);
    setLightboxIndex(i);
    setLightboxOpen(true);
  };
  const closeLightbox = () => setLightboxOpen(false);
  const prevImage = () => setLightboxIndex((prev) => (prev - 1 + lightboxImages.length) % lightboxImages.length);
  const nextImage = () => setLightboxIndex((prev) => (prev + 1) % lightboxImages.length);

  return (
    <section id="projects" className="section" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Decorative Blob */}
      <div style={styles.radialBlob} />

      <div className="container">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={styles.headerContainer}
        >
          <h2 className="gradient-text" style={styles.heading}>Featured Project</h2>
          <div style={styles.titleDivider} />
          <p style={styles.subHeading}>Waste2Worth — Case Study & Live Screens Showcase</p>
        </motion.div>

        {/* 3D Tilt Card Main Banner */}
        <motion.div
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ marginBottom: '50px' }}
        >
          <Tilt tiltMaxAngleX={3} tiltMaxAngleY={3} glareEnable glareMaxOpacity={0.06} glareBorderRadius="24px">
            <div className="glass" style={styles.projectHeroCard}>
              <div style={styles.cardHeader}>
                <div style={styles.metaBadges}>
                  <span style={styles.roleBadge}><FaUserTie style={{ marginRight: '6px' }} /> {projectData.role}</span>
                  <span style={styles.timeBadge}><FaCalendarAlt style={{ marginRight: '6px' }} /> {projectData.period}</span>
                  <span style={styles.typeBadge}><FaLayerGroup style={{ marginRight: '6px' }} /> {projectData.platform}</span>
                </div>
                <h3 style={styles.heroTitle}>{projectData.title}</h3>
                <h4 className="gradient-text" style={styles.heroTagline}>{projectData.tagline}</h4>
              </div>

              <div style={styles.heroContent}>
                <div style={styles.heroLeft}>
                  <h4 style={styles.subLabel}>Project Overview</h4>
                  <p style={styles.overviewText}>{projectData.description}</p>
                  <div style={styles.heroActionBtns}>
                    <a href={projectData.github} target="_blank" rel="noreferrer" className="ripple-btn" style={styles.primaryBtn}>
                      <FaGithub size={18} style={{ marginRight: '8px' }} /> GitHub Repository
                    </a>
                    <a href={projectData.live} className="ripple-btn" style={styles.secondaryBtn}>
                      <FaExternalLinkAlt size={16} style={{ marginRight: '8px' }} /> Live Demo
                    </a>
                  </div>
                </div>

                <div style={styles.heroRight}>
                  <h4 style={styles.subLabel}>Key Modules Built</h4>
                  <div style={styles.miniList}>
                    {['User, Vendor, Rider Panels', 'AI Assistant Waste Classifier', 'Secure Wallet & Escrow Ledger', 'Real-Time Transaction Chat'].map((item, idx) => (
                      <div key={idx} style={styles.miniItem}>
                        <FaCheckCircle color="var(--accent-teal)" style={{ marginRight: '10px', marginTop: '3px' }} />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Tilt>
        </motion.div>

        {/* Interactive Responsive Screenshots Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={styles.galleryWrapper}
        >
          <h3 style={styles.sectionTitle}>📸 Project Gallery & Interactive Showcase</h3>
          <p style={styles.sectionDesc}>Browse the real responsive screenshots of Waste2Worth dashboard applications. Click any slide to view details and launch the high-resolution lightbox.</p>
          
          <div style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
            <Swiper
              modules={[Pagination, Navigation, Autoplay, EffectFade]}
              pagination={{ clickable: true, dynamicBullets: true }}
              navigation
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              effect="fade"
              fadeEffect={{ crossFade: true }}
              loop
              style={styles.swiperContainer}
            >
              {projectData.screenshots.map((shot, idx) => (
                <SwiperSlide key={idx}>
                  <div style={styles.slideContent} onClick={() => openLightbox(projectData.screenshots, idx)}>
                    <img src={shot.url} alt={shot.caption} style={styles.slideImage} loading="lazy" />
                    <div style={styles.slideOverlay}>
                      <div style={styles.zoomButton}>
                        <FaExpand size={20} />
                      </div>
                      <h4 style={styles.slideTitle}>{shot.caption}</h4>
                      <p style={styles.slideText}>{shot.desc}</p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          {/* Screenshot Thumbnails Strip */}
          <div style={styles.thumbnailStrip}>
            {projectData.screenshots.map((shot, idx) => (
              <motion.div
                key={idx}
                style={styles.thumbCard}
                onClick={() => openLightbox(projectData.screenshots, idx)}
                whileHover={{ y: -5, borderColor: 'var(--accent-teal)' }}
                transition={{ duration: 0.2 }}
              >
                <img src={shot.url} alt={shot.caption} style={styles.thumbImage} />
                <div style={styles.thumbOverlay}>
                  <span style={styles.thumbLabel}>{shot.caption}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* 2 Column Details Section (Contributions & Features) */}
        <div style={styles.grid2Col}>
          {/* Key Features */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass" style={styles.detailsCard}>
              <h3 style={styles.cardTitleText}>✨ Core System Features</h3>
              <div style={styles.featuresList}>
                {projectData.features.map((feat, i) => (
                  <div key={i} style={styles.featItem}>
                    <div style={styles.featIcon}>0{i+1}</div>
                    <div>
                      <h4 style={styles.featTitle}>{feat.title}</h4>
                      <p style={styles.featDesc}>{feat.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* My Contributions */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass" style={styles.detailsCard}>
              <h3 style={styles.cardTitleText}>🛠 Frontend & UI/UX Contributions</h3>
              <div style={styles.contribList}>
                {projectData.responsibilities.map((resp, i) => (
                  <div key={i} style={styles.contribItem}>
                    <FaCheckCircle color="var(--accent-teal)" style={styles.contribCheck} />
                    <span style={styles.contribText}>{resp}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Technologies Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={styles.techSection}
        >
          <h3 style={styles.sectionTitle}>🛠 Technology Stack & Badges</h3>
          <p style={styles.sectionDesc}>Waste2Worth is built with production-grade web technologies ensuring stable schemas, modular layout designs, and secure transaction endpoints.</p>
          <div style={styles.techGrid}>
            {projectData.techStack.map((tech, idx) => (
              <motion.div
                key={idx}
                style={{ ...styles.techCard, color: tech.color, borderColor: `${tech.color}35` }}
                whileHover={{ y: -8, scale: 1.05, boxShadow: `0 8px 30px ${tech.color}15` }}
                transition={{ duration: 0.2 }}
              >
                <div style={styles.techIconWrap}>{tech.icon}</div>
                <span style={styles.techLabelText}>{tech.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Challenges & Solutions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={styles.challengeSection}
        >
          <h3 style={styles.sectionTitle}>💡 Challenges Solved</h3>
          <div style={styles.challengesGrid}>
            {projectData.challenges.map((c, idx) => (
              <div className="glass" key={idx} style={styles.challengeCard}>
                <div style={styles.challengeHeader}>
                  <FaLightbulb color="#ea580c" size={20} style={{ marginRight: '10px' }} />
                  <h4 style={styles.challengeTitle}>{c.issue}</h4>
                </div>
                <div style={styles.solutionBox}>
                  <FaArrowRight color="var(--accent-teal)" size={14} style={{ marginRight: '10px', marginTop: '4px', flexShrink: 0 }} />
                  <p style={styles.solutionText}><strong>UI/UX Solution:</strong> {c.solve}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Responsive Showcase Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={styles.showcaseSection}
        >
          <h3 style={styles.sectionTitle}><FaMobileAlt style={{ marginRight: '10px' }} /> Fully Responsive Design</h3>
          <p style={styles.sectionDesc}>
            Waste2Worth is designed with a mobile-first approach, ensuring a seamless and consistent experience across desktop, tablet, and mobile devices.
          </p>

          <motion.div 
            className="glass" 
            style={styles.responsiveShowcaseCard}
            whileHover={{ y: -6, boxShadow: '0 20px 40px rgba(0, 0, 0, 0.25)' }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              style={styles.responsiveFloatingImgWrap}
              whileHover="hover"
              onClick={() => openLightbox([{ 
                url: '/images/responsive.png', 
                caption: 'Fully Responsive Design', 
                desc: 'Waste2Worth is designed with a mobile-first approach, ensuring a seamless and consistent experience across desktop, tablet, and mobile devices.' 
              }], 0)}
            >
              <motion.img 
                src="/images/responsive.png" 
                alt="Fully Responsive Design Showcase" 
                style={styles.responsiveImg} 
                variants={{
                  hover: { scale: 1.02 }
                }}
                transition={{ duration: 0.3 }}
              />
              <motion.div 
                style={styles.zoomOverlay}
                variants={{
                  hover: { opacity: 1 }
                }}
                transition={{ duration: 0.3 }}
              >
                <FaExpand size={24} color="#ffffff" />
                <span style={{ color: '#ffffff', fontSize: '14px', marginTop: '8px', fontWeight: '500' }}>Click to Expand</span>
              </motion.div>
            </motion.div>
          </motion.div>

          <div style={styles.badgeRow}>
            {[
              { icon: '📱', text: 'Mobile Friendly', color: '#10b981' },
              { icon: '💻', text: 'Desktop Optimized', color: '#2563eb' },
              { icon: '📲', text: 'Tablet Responsive', color: '#8b5cf6' }
            ].map((badge, index) => (
              <motion.div
                key={index}
                className="glass"
                style={{ ...styles.showcaseBadge, borderColor: `${badge.color}35` }}
                whileHover={{ scale: 1.05, y: -3, borderColor: badge.color }}
                transition={{ duration: 0.2 }}
              >
                <span style={{ marginRight: '8px', fontSize: '16px' }}>{badge.icon}</span>
                <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)' }}>{badge.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Future Enhancements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={styles.enhancementCardWrap}
        >
          <div className="glass" style={styles.enhancementCard}>
            <div style={styles.enhancementHeader}>
              <FaTools color="var(--accent-teal)" size={24} style={{ marginRight: '15px' }} />
              <h3 style={styles.cardTitleText}>🚀 Future Enhancements Roadmap</h3>
            </div>
            <ul style={styles.enhancementList}>
              {projectData.enhancements.map((item, idx) => (
                <li key={idx} style={styles.enhancementItem}>
                  <span style={styles.bulletDot}>✦</span>
                  <span style={styles.enhancementText}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <Lightbox
          images={lightboxImages}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}
    </section>
  );
};

// ─── CSS Styles ──────────────────────────────────────────────────────────────────
const styles = {
  radialBlob: {
    position: 'absolute', top: '30%', right: '-10%', width: '600px', height: '600px',
    background: 'radial-gradient(circle, rgba(13, 148, 136, 0.08) 0%, transparent 65%)',
    zIndex: 0, filter: 'blur(60px)', pointerEvents: 'none'
  },
  headerContainer: { textAlign: 'center', marginBottom: '50px', zIndex: 1, position: 'relative' },
  heading: { fontSize: '42px', fontWeight: '800', marginBottom: '12px' },
  titleDivider: { width: '80px', height: '4px', background: 'var(--accent-gradient)', margin: '0 auto 16px', borderRadius: '2px' },
  subHeading: { color: 'var(--text-secondary)', fontSize: '18px' },

  projectHeroCard: { padding: '40px', borderRadius: '24px', zIndex: 1, position: 'relative', overflow: 'hidden' },
  cardHeader: { borderBottom: '1px solid rgba(255, 255, 255, 0.08)', paddingBottom: '24px', marginBottom: '24px' },
  metaBadges: { display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '16px' },
  roleBadge: {
    padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '600',
    backgroundColor: 'rgba(37, 99, 235, 0.12)', color: 'var(--accent-blue)', border: '1px solid rgba(37, 99, 235, 0.25)',
    display: 'inline-flex', alignItems: 'center'
  },
  timeBadge: {
    padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '600',
    backgroundColor: 'rgba(13, 148, 136, 0.1)', color: 'var(--accent-teal)', border: '1px solid rgba(13, 148, 136, 0.2)',
    display: 'inline-flex', alignItems: 'center'
  },
  typeBadge: {
    padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: '600',
    backgroundColor: 'rgba(139, 92, 246, 0.1)', color: '#8b5cf6', border: '1px solid rgba(139, 92, 246, 0.2)',
    display: 'inline-flex', alignItems: 'center'
  },
  heroTitle: { fontSize: '38px', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '6px' },
  heroTagline: { fontSize: '18px', fontWeight: '600' },

  heroContent: { display: 'flex', flexWrap: 'wrap', gap: '40px', marginTop: '10px' },
  heroLeft: { flex: '2 1 450px' },
  heroRight: { flex: '1 1 300px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start' },
  subLabel: { fontSize: '16px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.8px' },
  overviewText: { color: 'var(--text-secondary)', lineHeight: '1.7', fontSize: '15px', marginBottom: '24px' },
  heroActionBtns: { display: 'flex', gap: '14px', flexWrap: 'wrap' },
  primaryBtn: {
    padding: '12px 24px', backgroundColor: 'var(--text-primary)', color: 'var(--bg-color)',
    borderRadius: '12px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', transition: 'all 0.2s'
  },
  secondaryBtn: {
    padding: '12px 24px', backgroundColor: 'rgba(255,255,255,0.06)', color: 'var(--text-primary)',
    borderRadius: '12px', fontWeight: '600', border: '1px solid var(--glass-border)', cursor: 'pointer', display: 'flex', alignItems: 'center', transition: 'all 0.2s'
  },
  miniList: { display: 'flex', flexDirection: 'column', gap: '12px' },
  miniItem: { display: 'flex', alignItems: 'flex-start', color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.5' },

  galleryWrapper: { marginBottom: '55px', zIndex: 1, position: 'relative' },
  sectionTitle: { fontSize: '24px', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '8px', textAlign: 'center' },
  sectionDesc: { color: 'var(--text-secondary)', fontSize: '15px', textAlign: 'center', maxWidth: '800px', margin: '0 auto 28px', lineHeight: '1.6' },
  swiperContainer: { height: '520px', borderRadius: '16px' },
  slideContent: { position: 'relative', width: '100%', height: '100%', cursor: 'zoom-in', overflow: 'hidden' },
  slideImage: { width: '100%', height: '100%', objectFit: 'cover' },
  slideOverlay: {
    position: 'absolute', bottom: 0, insetX: 0,
    background: 'linear-gradient(to top, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.7) 60%, transparent 100%)',
    padding: '30px 40px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', color: '#fff',
  },
  zoomButton: {
    position: 'absolute', top: '20px', right: '20px', width: '46px', height: '46px', borderRadius: '50%',
    backgroundColor: 'rgba(15, 23, 42, 0.6)', border: '1px solid rgba(255,255,255,0.1)',
    display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#fff', transition: 'all 0.2s',
  },
  slideTitle: { fontSize: '20px', fontWeight: '700', color: '#ffffff', marginBottom: '8px' },
  slideText: { fontSize: '14px', color: '#cbd5e1', lineHeight: '1.5', maxWidth: '850px' },

  thumbnailStrip: { display: 'flex', gap: '10px', overflowX: 'auto', padding: '16px 4px', scrollbarWidth: 'thin' },
  thumbCard: {
    flex: '0 0 110px', height: '70px', borderRadius: '10px', overflow: 'hidden', cursor: 'pointer',
    position: 'relative', border: '2px solid rgba(255,255,255,0.06)', transition: 'all 0.2s'
  },
  thumbImage: { width: '100%', height: '100%', objectFit: 'cover' },
  thumbOverlay: {
    position: 'absolute', inset: 0, backgroundColor: 'rgba(15,23,42,0.4)',
    display: 'flex', alignItems: 'flex-end', padding: '4px'
  },
  thumbLabel: { fontSize: '9px', fontWeight: '600', color: '#ffffff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', width: '100%', textShadow: '0 1px 2px rgba(0,0,0,0.8)' },

  grid2Col: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '30px', marginBottom: '55px' },
  detailsCard: { padding: '32px', borderRadius: '20px', height: '100%' },
  cardTitleText: { fontSize: '20px', fontWeight: '800', color: 'var(--text-primary)', marginBottom: '22px', borderLeft: '4px solid var(--accent-teal)', paddingLeft: '12px' },
  featuresList: { display: 'flex', flexDirection: 'column', gap: '16px' },
  featItem: { display: 'flex', gap: '14px', alignItems: 'flex-start' },
  featIcon: {
    width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'rgba(13, 148, 136, 0.1)',
    color: 'var(--accent-teal)', fontWeight: '700', fontSize: '13px', display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0
  },
  featTitle: { fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '4px' },
  featDesc: { fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5' },

  contribList: { display: 'flex', flexDirection: 'column', gap: '12px' },
  contribItem: { display: 'flex', alignItems: 'flex-start' },
  contribCheck: { marginRight: '10px', marginTop: '4px', flexShrink: 0 },
  contribText: { fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.5' },

  techSection: { marginBottom: '55px', zIndex: 1, position: 'relative' },
  techGrid: { display: 'flex', flexWrap: 'wrap', gap: '14px', justifyContent: 'center', marginTop: '20px' },
  techCard: {
    display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 20px', borderRadius: '14px',
    border: '1px solid', backgroundColor: 'var(--bg-color)', cursor: 'default',
  },
  techIconWrap: { fontSize: '20px', display: 'flex', alignItems: 'center' },
  techLabelText: { fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)' },

  challengeSection: { marginBottom: '55px', zIndex: 1, position: 'relative' },
  challengesGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' },
  challengeCard: { padding: '24px', borderRadius: '18px' },
  challengeHeader: { display: 'flex', alignItems: 'center', marginBottom: '14px' },
  challengeTitle: { fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)' },
  solutionBox: { display: 'flex', alignItems: 'flex-start', borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '12px' },
  solutionText: { fontSize: '13px', color: 'var(--text-secondary)', lineHeight: '1.5' },

  showcaseSection: { marginBottom: '55px', zIndex: 1, position: 'relative' },
  responsiveShowcaseCard: {
    maxWidth: '850px',
    margin: '0 auto 20px',
    padding: '24px',
    borderRadius: '20px',
    position: 'relative',
    overflow: 'hidden',
    border: '1px solid var(--glass-border)',
    background: 'var(--glass-bg)',
  },
  responsiveFloatingImgWrap: {
    position: 'relative',
    borderRadius: '12px',
    overflow: 'hidden',
    cursor: 'zoom-in',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  responsiveImg: {
    width: '100%',
    maxHeight: '400px',
    objectFit: 'contain',
    borderRadius: '12px',
    display: 'block',
    transition: 'transform 0.4s ease',
  },
  zoomOverlay: {
    position: 'absolute',
    inset: 0,
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    opacity: 0,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    transition: 'opacity 0.3s ease',
  },
  badgeRow: {
    display: 'flex',
    justifyContent: 'center',
    gap: '16px',
    flexWrap: 'wrap',
    marginTop: '24px',
  },
  showcaseBadge: {
    display: 'flex',
    alignItems: 'center',
    padding: '10px 20px',
    borderRadius: '30px',
    border: '1px solid var(--glass-border)',
    backgroundColor: 'var(--glass-bg)',
    boxShadow: 'var(--shadow-sm)',
    cursor: 'default',
  },

  enhancementCardWrap: { zIndex: 1, position: 'relative' },
  enhancementCard: { padding: '32px', borderRadius: '24px' },
  enhancementHeader: { display: 'flex', alignItems: 'center', marginBottom: '20px' },
  enhancementList: { display: 'flex', flexDirection: 'column', gap: '14px' },
  enhancementItem: { display: 'flex', gap: '12px', alignItems: 'flex-start' },
  bulletDot: { color: 'var(--accent-teal)', fontSize: '16px', lineHeight: '1', marginTop: '2px' },
  enhancementText: { fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6' }
};

export default Projects;
