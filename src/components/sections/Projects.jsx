import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaFigma, FaTimes, FaChevronLeft, FaChevronRight,
  FaCheckCircle, FaLayerGroup, FaGithub, FaUserTie, FaCalendarAlt, FaExpand,
} from 'react-icons/fa';
import { FaReact, FaNodeJs, FaBootstrap, FaHtml5, FaCss3Alt, FaMobileAlt } from 'react-icons/fa';
import { SiJavascript, SiMongodb, SiExpress, SiTailwindcss } from 'react-icons/si';

/* ───────────────────────────────────────────────────────────────────────────
   UI/UX PROJECTS
   Each card/modal previews the live Figma design and links to it.
   To show your own screenshots instead, drop image files into /public/images
   and set:
     thumbnail: '/images/your-file.png',
     screenshots: [{ url: '/images/your-file.png', caption: 'Screen name' }],
─────────────────────────────────────────────────────────────────────────── */
const figmaEmbed = (url) =>
  url ? `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}` : null;

const uiuxProjects = [
  {
    id: 'skillora',
    title: 'Skillora App',
    tagline: 'Educational & Learning App UI/UX Design',
    role: 'UI/UX Designer',
    period: '',
    platform: 'Figma',
    figma: 'https://www.figma.com/design/s288XZHilBJ6Fbhnax4meO/Untitled?node-id=49-6',
    description:
      'Skillora is an educational and learning app UI/UX design project, designed in Figma.',
    thumbnail: '/images/skill1.png',
    screenshots: [
      { url: '/images/skill1.png', caption: 'Skillora — Screen 1' },
      { url: '/images/skill2.png', caption: 'Skillora — Screen 2' },
    ],
    tools: ['Figma', 'UI/UX Design'],
    features: [],
    responsibilities: [],
  },
  {
    id: 'food-app',
    title: 'Food App',
    tagline: 'Food Ordering App UI/UX Design',
    role: 'UI/UX Designer',
    period: '',
    platform: 'Figma',
    figma: 'https://www.figma.com/design/s288XZHilBJ6Fbhnax4meO/Untitled?node-id=19-6',
    description:
      'Food App is a food ordering app UI/UX design project, designed in Figma.',
    thumbnail: '/images/food1.png',
    screenshots: [
      { url: '/images/food1.png', caption: 'Food App — Screen 1' },
      { url: '/images/food2.png', caption: 'Food App — Screen 2' },
    ],
    tools: ['Figma', 'UI/UX Design'],
    features: [],
    responsibilities: [],
  },
  {
    id: 'albore',
    title: 'Alboré',
    tagline: 'Client Portal UI/UX Design',
    role: 'UI/UX Designer',
    period: '',
    platform: 'Figma',
    figma: 'https://www.figma.com/design/s288XZHilBJ6Fbhnax4meO/Untitled?node-id=100-7',
    description:
      'Alboré is a client portal UI/UX design project, designed in Figma.',
    thumbnail: '/images/albore1.png',
    screenshots: [
      { url: '/images/albore1.png', caption: 'Alboré — Screen 1' },
      { url: '/images/albore2.png', caption: 'Alboré — Screen 2' },
    ],
    tools: ['Figma', 'UI/UX Design'],
    features: [],
    responsibilities: [],
  },
];

/* ───────────────────────────────────────────────────────────────────────────
   EXISTING PROJECTS (kept from your portfolio, presented as design work)
─────────────────────────────────────────────────────────────────────────── */
const webProjects = [
  {
    id: 'waste2worth',
    title: 'Waste2Worth',
    tagline: 'AI Powered Smart Recycling Marketplace',
    role: 'UI/UX Designer',
    period: '2024',
    platform: 'MERN Stack Web Application',
    figma: null,
    github: 'https://github.com/wlaiba21-alt/waste2worth',
    description:
      'Waste2Worth is a MERN Stack web application that transforms recyclable waste into valuable products through an AI-powered marketplace. The platform connects Users, Vendors, Riders, Buyers, and Admins to promote sustainable recycling, secure transactions, and a circular economy.',
    thumbnail: '/images/home.png',
    screenshots: [
      { url: '/images/home.png', caption: 'Home Page' },
      { url: '/images/login.png', caption: 'Login Page' },
      { url: '/images/userdashboard.png', caption: 'User Dashboard' },
      { url: '/images/vendordashbaord.png', caption: 'Vendor Dashboard' },
      { url: '/images/riderdashbaord.png', caption: 'Rider Dashboard' },
      { url: '/images/admindashboard.png', caption: 'Admin Dashboard' },
      { url: '/images/marketplace.png', caption: 'Marketplace' },
      { url: '/images/Aiassistant.png', caption: 'AI Assistant' },
      { url: '/images/chat.png', caption: 'Real-Time Chat' },
      { url: '/images/wallet.png', caption: 'Wallet System' },
    ],
    tools: [
      { icon: <FaFigma />, label: 'Figma', color: '#F24E1E' },
      { icon: <FaReact />, label: 'React.js', color: '#61dafb' },
      { icon: <SiJavascript />, label: 'JavaScript', color: '#f7df1e' },
      { icon: <FaBootstrap />, label: 'Bootstrap', color: '#7952b3' },
      { icon: <FaNodeJs />, label: 'Node.js', color: '#3c873a' },
      { icon: <SiExpress />, label: 'Express.js', color: '#9ca3af' },
      { icon: <SiMongodb />, label: 'MongoDB', color: '#4db33d' },
    ],
    features: [
      { title: 'AI Assistant Chatbot', desc: 'Integrated AI chatbot providing instant guidance, waste classification, and user queries.' },
      { title: 'User, Vendor, Rider & Admin Dashboards', desc: 'Tailored portals for managing recycling requests, product catalogs, earnings, and system reports.' },
      { title: 'Smart Marketplace', desc: 'An eco-friendly store listing recycled goods where buyers buy and vendors sell recyclables.' },
      { title: 'Digital Wallet System', desc: 'Manage balances, verify payment histories, track vendor earnings, and distribute rider commissions.' },
      { title: 'Real-Time Communication', desc: 'A real-time chat interface connecting waste sellers with vendors for order alignment.' },
      { title: 'Seamless Pickups', desc: 'Rider assignments, state tracker updates, and responsive maps for recycling collection.' },
    ],
    responsibilities: [
      'Designed the complete UI/UX mockups, layouts, and responsive flows in Figma.',
      'Maintained strict visual consistency, modern typography and a curated colour system.',
      'Designed four role-specific dashboards: User, Vendor, Rider and Admin.',
      'Designed the marketplace listing, filters and order placement flows.',
      'Designed the digital wallet UI visualising balances and transactions.',
      'Optimised responsive behaviours for desktop, tablet, and mobile viewports.',
    ],
  },
  {
    id: 'shopsphere',
    title: 'ShopSphere',
    tagline: 'Modern E-Commerce Shopping Website',
    role: 'UI/UX Designer',
    period: '2024',
    platform: 'Responsive Web Application',
    figma: null,
    github: 'https://github.com/wlaiba21-alt/shopsphere',
    description:
      'ShopSphere is a modern, responsive e-commerce shopping website designed to provide a smooth and engaging online shopping experience. It includes product browsing, categories, product details, shopping cart, checkout interface, responsive layouts, and a modern interactive UI.',
    thumbnail: '/images/shopsphere/home.png',
    screenshots: [
      { url: '/images/shopsphere/home.png', caption: 'Home Page' },
      { url: '/images/shopsphere/products.png', caption: 'Product Listings' },
      { url: '/images/shopsphere/product-detail.png', caption: 'Product Details' },
      { url: '/images/shopsphere/cart.png', caption: 'Shopping Cart' },
      { url: '/images/shopsphere/checkout.png', caption: 'Checkout Flow' },
      { url: '/images/shopsphere/auth.png', caption: 'Authentication' },
      { url: '/images/shopsphere/about.png', caption: 'About Page' },
      { url: '/images/shopsphere/contact.png', caption: 'Contact Us' },
    ],
    tools: [
      { icon: <FaFigma />, label: 'Figma', color: '#F24E1E' },
      { icon: <FaReact />, label: 'React.js', color: '#61dafb' },
      { icon: <SiJavascript />, label: 'JavaScript', color: '#f7df1e' },
      { icon: <FaHtml5 />, label: 'HTML5', color: '#e34f26' },
      { icon: <FaCss3Alt />, label: 'CSS3', color: '#1572b6' },
      { icon: <SiTailwindcss />, label: 'Tailwind CSS', color: '#38bdf8' },
      { icon: <FaMobileAlt />, label: 'Responsive Design', color: '#a855f7' },
    ],
    features: [
      { title: 'Responsive E-Commerce Design', desc: 'Mobile-first approach for a seamless experience across desktop, tablet and mobile.' },
      { title: 'Product Listing & Details', desc: 'Catalog filters, live searching, and clean detail layouts with product specs.' },
      { title: 'Categories & Search', desc: 'Intuitive search filters with dynamic category tabs for effortless browsing.' },
      { title: 'Shopping Cart', desc: 'Interactive cart state synchronized instantly across components.' },
      { title: 'Checkout Interface', desc: 'Polished checkout flow with clear billing and shipping fields.' },
      { title: 'Modern Product Cards', desc: 'Beautiful spacing, typography, hover zooms and smooth transitions.' },
    ],
    responsibilities: [
      'Designed the complete interface with visual consistency, modern typography and curated colours.',
      'Created responsive layouts for desktop, tablet, and mobile viewports.',
      'Designed interactive product cards, category navigation, and checkout UI elements.',
      'Focused on UI/UX detail: spacing, letter spacing, shadows and hover interactions.',
    ],
  },
];

/* ─── Lightbox ─────────────────────────────────────────────────────────────── */
const Lightbox = ({ images, index, onClose, onPrev, onNext }) => (
  <AnimatePresence>
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={lb.overlay} onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
        style={lb.modal} onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} style={lb.close} aria-label="Close"><FaTimes /></button>
        {images.length > 1 && (
          <button onClick={onPrev} style={{ ...lb.arrow, left: 14 }} aria-label="Previous"><FaChevronLeft /></button>
        )}
        <img src={images[index].url} alt={images[index].caption} style={lb.img} />
        <p style={lb.caption}>{images[index].caption}</p>
        {images.length > 1 && (
          <button onClick={onNext} style={{ ...lb.arrow, right: 14 }} aria-label="Next"><FaChevronRight /></button>
        )}
      </motion.div>
    </motion.div>
  </AnimatePresence>
);

const lb = {
  overlay: {
    position: 'fixed', inset: 0, background: 'rgba(5,6,12,0.94)', zIndex: 9999,
    display: 'flex', justifyContent: 'center', alignItems: 'center', backdropFilter: 'blur(10px)',
  },
  modal: {
    position: 'relative', maxWidth: '1000px', width: '92%', background: 'var(--bg-secondary)',
    borderRadius: '20px', padding: '18px', border: '1px solid var(--glass-border)',
    display: 'flex', flexDirection: 'column', alignItems: 'center',
  },
  img: { maxWidth: '100%', maxHeight: '74vh', borderRadius: '12px', objectFit: 'contain' },
  caption: { color: 'var(--text-secondary)', fontSize: '14px', marginTop: '14px' },
  close: {
    position: 'absolute', top: 14, right: 14, width: 38, height: 38, borderRadius: '50%',
    background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.35)', color: '#ef4444',
    cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 10,
  },
  arrow: {
    position: 'absolute', top: '47%', transform: 'translateY(-50%)', width: 44, height: 44, borderRadius: '50%',
    background: 'rgba(255,255,255,0.06)', border: '1px solid var(--glass-border)', color: 'var(--text-primary)',
    cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', backdropFilter: 'blur(8px)',
  },
};

/* ─── Design preview for UI/UX cards (shown until you add screenshots) ──────── */
const DesignPreview = ({ title = '', small }) => (
  <div style={{ ...ph.frame, ...(small ? ph.frameSmall : {}) }}>
    <div style={ph.glow} />
    <div style={ph.bar}>
      <span style={{ ...ph.dot, background: '#F24E1E' }} />
      <span style={{ ...ph.dot, background: '#A259FF' }} />
      <span style={{ ...ph.dot, background: '#1ABCFE' }} />
      <span style={ph.barLabel}>Figma</span>
    </div>
    <div style={ph.center}>
      <span style={ph.initial}>{title ? title.trim().charAt(0).toUpperCase() : 'U'}</span>
      <span style={ph.hint}><FaFigma /> View design on Figma</span>
    </div>
  </div>
);

const ph = {
  frame: {
    width: '100%', height: '100%', position: 'relative', overflow: 'hidden',
    background: 'linear-gradient(150deg, #16182a 0%, #0d0e13 62%)',
    borderRadius: '14px', padding: '16px', display: 'flex', flexDirection: 'column',
    border: '1px solid var(--glass-border)',
  },
  frameSmall: { padding: '12px' },
  glow: {
    position: 'absolute', top: '-40%', right: '-20%', width: '70%', height: '120%',
    background: 'radial-gradient(circle, rgba(123,108,246,0.35), transparent 70%)',
    filter: 'blur(20px)', pointerEvents: 'none',
  },
  bar: { display: 'flex', alignItems: 'center', gap: 6, position: 'relative', zIndex: 1 },
  dot: { width: 9, height: 9, borderRadius: '50%', opacity: 0.9 },
  barLabel: {
    marginLeft: 'auto', fontSize: '10.5px', fontWeight: '600', letterSpacing: '0.08em',
    textTransform: 'uppercase', color: 'var(--text-muted)',
  },
  center: {
    flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
    justifyContent: 'center', gap: 12, position: 'relative', zIndex: 1,
  },
  initial: {
    fontFamily: "'Space Grotesk', sans-serif", fontSize: '52px', fontWeight: '700', lineHeight: 1,
    background: 'var(--accent-gradient-1)', WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent', backgroundClip: 'text',
  },
  hint: {
    display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: '11.5px', fontWeight: '600',
    color: 'var(--text-secondary)', padding: '6px 12px', borderRadius: '20px',
    background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)',
  },
};

/* ─── Project Card ─────────────────────────────────────────────────────────── */
const ProjectCard = ({ project, onOpen, index }) => (
  <motion.div
    className="glass"
    style={styles.card}
    initial={{ opacity: 0, y: 34 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
    whileHover={{ y: -8 }}
  >
    <div style={styles.thumb}>
      {project.thumbnail ? (
        <img src={project.thumbnail} alt={project.title} style={styles.thumbImg} loading="lazy" />
      ) : (
        <DesignPreview title={project.title} />
      )}
      <span style={styles.roleChip}>{project.role}</span>
    </div>

    <div style={styles.cardBody}>
      <h3 style={styles.cardTitle}>{project.title}</h3>
      <p style={styles.cardTagline}>{project.tagline}</p>
      <p style={styles.cardDesc}>{project.description.slice(0, 118)}{project.description.length > 118 ? '…' : ''}</p>

      <div style={styles.cardActions}>
        <button className="ripple-btn" style={styles.openBtn} onClick={() => onOpen(project)}>
          View Case Study
        </button>
        {project.figma && (
          <a href={project.figma} target="_blank" rel="noreferrer" style={styles.figmaBtn} title="Open Figma prototype">
            <FaFigma /> Figma
          </a>
        )}
      </div>
    </div>
  </motion.div>
);

/* ─── Project Detail Modal ─────────────────────────────────────────────────── */
const ProjectModal = ({ project, onClose }) => {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  const shots = project.screenshots || [];
  const hasShots = shots.length > 0 && shots[0].url;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        style={styles.modalOverlay}
        onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      >
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.97 }}
          transition={{ duration: 0.3 }}
          style={styles.modal}
        >
          <div style={styles.modalTopBar}>
            <span style={styles.modalTopTitle}>{project.title}</span>
            <div style={styles.modalTopActions}>
              {project.figma && (
                <a href={project.figma} target="_blank" rel="noreferrer" style={styles.figmaBtnSolid}>
                  <FaFigma /> Open in Figma
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" style={styles.ghostBtn}>
                  <FaGithub /> Code
                </a>
              )}
              <button style={styles.modalClose} onClick={onClose} aria-label="Close"><FaTimes /></button>
            </div>
          </div>

          <div style={styles.modalScroll}>
            {/* Meta + overview */}
            <div style={styles.modalHeader}>
              <div style={styles.metaRow}>
                <span style={styles.metaBadge}><FaUserTie style={{ marginRight: 6 }} />{project.role}</span>
                {project.period && <span style={styles.metaBadge}><FaCalendarAlt style={{ marginRight: 6 }} />{project.period}</span>}
                {project.platform && <span style={styles.metaBadge}><FaLayerGroup style={{ marginRight: 6 }} />{project.platform}</span>}
              </div>
              <h3 style={styles.modalTitle}>{project.title}</h3>
              <h4 className="gradient-text" style={styles.modalTagline}>{project.tagline}</h4>
              <p style={styles.modalDesc}>{project.description}</p>
            </div>

            {/* Gallery */}
            <div style={styles.galleryWrap}>
              {hasShots ? (
                <>
                  <div style={styles.mainShot} onClick={() => setZoom(true)}>
                    <img src={shots[active].url} alt={shots[active].caption} style={styles.mainShotImg} />
                    <div style={styles.zoomHint}><FaExpand /></div>
                  </div>
                  {shots.length > 1 && (
                    <div style={styles.thumbStrip}>
                      {shots.map((s, i) => (
                        <button
                          key={i}
                          onClick={() => setActive(i)}
                          style={{ ...styles.thumbBtn, borderColor: i === active ? 'var(--accent-blue)' : 'transparent' }}
                          aria-label={s.caption}
                        >
                          <img src={s.url} alt={s.caption} style={styles.thumbBtnImg} />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div style={styles.embedWrap}>
                  {project.figma ? (
                    <iframe
                      title={`${project.title} — live Figma preview`}
                      src={figmaEmbed(project.figma)}
                      style={styles.embedFrame}
                      loading="lazy"
                      allowFullScreen
                    />
                  ) : (
                    <div style={styles.emptyGallery}>
                      <DesignPreview title={project.title} />
                    </div>
                  )}
                  {project.figma && (
                    <p style={styles.embedNote}>
                      Live preview from Figma. If it doesn&apos;t load, use “Open in Figma”.
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Features */}
            {project.features && project.features.length > 0 && (
              <div style={styles.block}>
                <h4 style={styles.blockTitle}>Key Features</h4>
                <div style={styles.featuresGrid}>
                  {project.features.map((f, i) => (
                    <div key={i} className="glass" style={styles.featureCard}>
                      <div style={styles.featureNum}>0{i + 1}</div>
                      <h5 style={styles.featureTitle}>{f.title}</h5>
                      <p style={styles.featureDesc}>{f.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Contributions */}
            {project.responsibilities && project.responsibilities.length > 0 && (
              <div style={styles.block}>
                <h4 style={styles.blockTitle}>My Contributions</h4>
                <div style={styles.contribList}>
                  {project.responsibilities.map((r, i) => (
                    <div key={i} style={styles.contribItem}>
                      <FaCheckCircle color="var(--accent-teal)" style={{ marginRight: 10, marginTop: 4, flexShrink: 0 }} />
                      <span style={styles.contribText}>{r}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tools */}
            {project.tools && project.tools.length > 0 && (
              <div style={styles.block}>
                <h4 style={styles.blockTitle}>Tools</h4>
                <div style={styles.toolsRow}>
                  {project.tools.map((t, i) => (
                    typeof t === 'string'
                      ? <span key={i} className="chip"><FaFigma /> {t}</span>
                      : <span key={i} className="chip" style={{ color: t.color }}>
                          <span style={{ display: 'flex' }}>{t.icon}</span> {t.label}
                        </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>

      {zoom && hasShots && (
        <Lightbox
          images={shots} index={active}
          onClose={() => setZoom(false)}
          onPrev={() => setActive((active - 1 + shots.length) % shots.length)}
          onNext={() => setActive((active + 1) % shots.length)}
        />
      )}
    </AnimatePresence>
  );
};

/* ─── Section ──────────────────────────────────────────────────────────────── */
const Projects = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="section" style={{ backgroundColor: 'var(--bg-secondary)', position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        <motion.div
          className="section-head"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-badge">Selected Projects</span>
          <h2 className="section-title">Case studies &amp; interface work</h2>
          <p className="section-subtitle">
            A selection of UI/UX case studies and product interfaces — from research and wireframes to polished screens.
          </p>
        </motion.div>

        {/* UI/UX case studies */}
        <h3 style={styles.groupTitle}>UI/UX Case Studies</h3>
        <div style={styles.grid}>
          {uiuxProjects.map((p, i) => <ProjectCard key={p.id} project={p} onOpen={setSelected} index={i} />)}
        </div>

        {/* Existing projects */}
        <h3 style={{ ...styles.groupTitle, marginTop: '56px' }}>Product Interfaces</h3>
        <div style={styles.grid}>
          {webProjects.map((p, i) => <ProjectCard key={p.id} project={p} onOpen={setSelected} index={i} />)}
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
};

const styles = {
  groupTitle: {
    fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-secondary)',
    textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: '22px',
  },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '26px' },
  card: { overflow: 'hidden', display: 'flex', flexDirection: 'column' },
  thumb: { position: 'relative', height: '196px', background: '#0d0e13', overflow: 'hidden' },
  thumbImg: { width: '100%', height: '100%', objectFit: 'cover' },
  roleChip: {
    position: 'absolute', top: 12, left: 12, padding: '5px 12px', borderRadius: '20px',
    background: 'rgba(12,13,18,0.72)', border: '1px solid var(--glass-border)',
    backdropFilter: 'blur(8px)', fontSize: '11.5px', fontWeight: '600', color: '#fff',
  },
  cardBody: { padding: '24px', display: 'flex', flexDirection: 'column', flexGrow: 1 },
  cardTitle: { fontSize: '19px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '4px' },
  cardTagline: { fontSize: '13.5px', color: 'var(--accent-teal)', fontWeight: '600', marginBottom: '12px' },
  cardDesc: { fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.65', marginBottom: '20px', flexGrow: 1 },
  cardActions: { display: 'flex', gap: '10px', alignItems: 'center' },
  openBtn: {
    flex: 1, padding: '11px 16px', borderRadius: '12px', border: 'none',
    background: 'var(--accent-gradient)', color: '#fff', fontWeight: '600', fontSize: '14px',
  },
  figmaBtn: {
    display: 'inline-flex', alignItems: 'center', gap: 7, padding: '11px 16px', borderRadius: '12px',
    background: 'var(--bg-tertiary)', border: '1px solid var(--glass-border)',
    color: 'var(--text-primary)', fontWeight: '600', fontSize: '14px',
  },
  modalOverlay: {
    position: 'fixed', inset: 0, zIndex: 9998, background: 'rgba(5,6,12,0.8)',
    backdropFilter: 'blur(10px)', display: 'flex', justifyContent: 'center', alignItems: 'flex-start',
    padding: '22px 16px 44px', overflowY: 'auto',
  },
  modal: {
    width: '100%', maxWidth: '940px', background: 'var(--bg-color)',
    borderRadius: '22px', border: '1px solid var(--glass-border)',
    boxShadow: 'var(--shadow-lg)', overflow: 'hidden', display: 'flex', flexDirection: 'column',
    maxHeight: '92vh',
  },
  modalTopBar: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap',
    padding: '14px 20px', background: 'var(--bg-secondary)', borderBottom: '1px solid var(--glass-border)', flexShrink: 0,
  },
  modalTopTitle: { fontWeight: '700', fontSize: '15px', color: 'var(--text-primary)' },
  modalTopActions: { display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' },
  figmaBtnSolid: {
    display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 16px', borderRadius: '30px',
    background: 'var(--accent-gradient)', color: '#fff', fontWeight: '600', fontSize: '13px',
  },
  ghostBtn: {
    display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 16px', borderRadius: '30px',
    background: 'var(--bg-tertiary)', border: '1px solid var(--glass-border)',
    color: 'var(--text-primary)', fontWeight: '600', fontSize: '13px',
  },
  modalClose: {
    width: 36, height: 36, borderRadius: '50%', background: 'rgba(239,68,68,0.14)',
    border: '1px solid rgba(239,68,68,0.32)', color: '#ef4444', cursor: 'pointer',
    display: 'flex', justifyContent: 'center', alignItems: 'center',
  },
  modalScroll: { overflowY: 'auto', padding: '30px 26px 40px' },
  modalHeader: { marginBottom: '26px' },
  metaRow: { display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16 },
  metaBadge: {
    display: 'inline-flex', alignItems: 'center', padding: '6px 14px', borderRadius: '20px',
    background: 'var(--bg-tertiary)', border: '1px solid var(--glass-border)',
    fontSize: '12.5px', fontWeight: '600', color: 'var(--text-secondary)',
  },
  modalTitle: { fontSize: '30px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '6px' },
  modalTagline: { fontSize: '17px', fontWeight: '600', marginBottom: '16px' },
  modalDesc: { fontSize: '15.5px', color: 'var(--text-secondary)', lineHeight: '1.8', maxWidth: '760px' },
  galleryWrap: { marginBottom: '30px' },
  mainShot: {
    position: 'relative', borderRadius: '16px', overflow: 'hidden', cursor: 'zoom-in',
    border: '1px solid var(--glass-border)', background: '#0d0e13',
  },
  mainShotImg: { width: '100%', maxHeight: '460px', objectFit: 'contain', display: 'block' },
  zoomHint: {
    position: 'absolute', top: 14, right: 14, width: 40, height: 40, borderRadius: '50%',
    background: 'rgba(12,13,18,0.6)', border: '1px solid var(--glass-border)', color: '#fff',
    display: 'flex', justifyContent: 'center', alignItems: 'center',
  },
  thumbStrip: { display: 'flex', gap: 10, overflowX: 'auto', padding: '14px 2px 4px' },
  thumbBtn: {
    flex: '0 0 96px', height: 62, borderRadius: 10, overflow: 'hidden', padding: 0,
    border: '2px solid transparent', cursor: 'pointer', background: '#0d0e13',
  },
  thumbBtnImg: { width: '100%', height: '100%', objectFit: 'cover' },
  emptyGallery: { height: '260px' },
  embedWrap: { display: 'flex', flexDirection: 'column', gap: '10px' },
  embedFrame: {
    width: '100%', height: '560px', border: '1px solid var(--glass-border)',
    borderRadius: '16px', display: 'block', background: '#0d0e13',
  },
  embedNote: { fontSize: '12.5px', color: 'var(--text-muted)', textAlign: 'center' },
  block: { marginBottom: '30px' },
  blockTitle: {
    fontSize: '16px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: '18px',
    paddingLeft: '12px', borderLeft: '3px solid var(--accent-teal)',
  },
  featuresGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 },
  featureCard: { padding: '20px' },
  featureNum: { fontSize: '12px', fontWeight: '700', color: 'var(--accent-blue)', marginBottom: 8 },
  featureTitle: { fontSize: '15px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: 6 },
  featureDesc: { fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: '1.6' },
  contribList: { display: 'flex', flexDirection: 'column', gap: 12 },
  contribItem: { display: 'flex', alignItems: 'flex-start' },
  contribText: { fontSize: '14.5px', color: 'var(--text-secondary)', lineHeight: '1.55' },
  toolsRow: { display: 'flex', flexWrap: 'wrap', gap: 10 },
};

export default Projects;
