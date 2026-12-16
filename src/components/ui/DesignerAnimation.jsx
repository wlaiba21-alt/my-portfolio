import { motion } from 'framer-motion';

/* UI/UX design-themed animated visual used inside the hero profile frame */
const DesignerAnimation = () => {
  return (
    <div style={styles.wrapper}>
      <div style={styles.bgGlow} />

      <motion.div
        style={styles.stack}
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Back card — wireframe layout */}
        <motion.div
          className="glass"
          style={{ ...styles.card, ...styles.wireCard }}
          animate={{ rotate: [-4, -2, -4], y: [0, 3, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div style={styles.wireRow}>
            <div style={styles.wireBlock} />
            <div style={{ ...styles.wireLine, width: 26 }} />
            <div style={{ ...styles.wireLine, width: 34 }} />
          </div>
          <div style={styles.wireBody}>
            <div style={{ ...styles.wireLine, width: '80%' }} />
            <div style={{ ...styles.wireLine, width: '60%' }} />
            <div style={{ ...styles.wireLine, width: '70%' }} />
          </div>
          <div style={styles.wireGrid}>
            <div style={styles.wireTile} />
            <div style={styles.wireTile} />
            <div style={styles.wireTile} />
          </div>
        </motion.div>

        {/* Middle card — UI mockup */}
        <motion.div
          className="glass"
          style={{ ...styles.card, ...styles.uiCard }}
          animate={{ rotate: [2, 0, 2], y: [0, -2, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div style={styles.uiNav}>
            <div style={styles.uiLogo} />
            <div style={styles.uiLinks}>
              <div style={{ ...styles.uiLink, width: 24 }} />
              <div style={{ ...styles.uiLink, width: 30 }} />
              <div style={{ ...styles.uiLink, width: 34, background: 'var(--accent-gradient-1)' }} />
            </div>
          </div>
          <div style={styles.uiHero}>
            <div style={{ ...styles.uiLine, width: '74%' }} />
            <div style={{ ...styles.uiLine, width: '52%', height: 5 }} />
            <div style={styles.uiBtns}>
              <div style={{ ...styles.uiBtn, background: 'var(--accent-gradient-1)', width: 52 }} />
              <div style={{ ...styles.uiBtn, width: 40 }} />
            </div>
          </div>
        </motion.div>

        {/* Top card — Figma frame + layers */}
        <motion.div
          className="glass"
          style={{ ...styles.card, ...styles.figmaCard }}
          animate={{ rotate: [-2, 2, -2], y: [0, -5, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div style={styles.figmaBar}>
            <div style={{ ...styles.figmaDot, background: '#F24E1E' }} />
            <div style={{ ...styles.figmaDot, background: '#A259FF', left: 13 }} />
            <div style={{ ...styles.figmaDot, background: '#1ABCFE', left: 26 }} />
          </div>
          <div style={styles.frameGrid}>
            <div style={{ ...styles.frameBlock, background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))' }} />
            <div style={{ ...styles.frameBlock, background: 'linear-gradient(135deg, var(--accent-teal), var(--accent-cyan))' }} />
          </div>
          <div style={styles.layerRow}>
            <div style={styles.layerIcon} />
            <div style={{ ...styles.uiLine, width: '55%' }} />
          </div>
        </motion.div>
      </motion.div>

      {/* Floating badges */}
      <motion.div
        className="glass"
        style={{ ...styles.badge, ...styles.paletteBadge }}
        animate={{ y: [0, -9, 0], x: [0, 5, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div style={{ ...styles.palDot, background: 'var(--accent-blue)' }} />
        <div style={{ ...styles.palDot, background: 'var(--accent-teal)' }} />
        <div style={{ ...styles.palDot, background: 'var(--accent-purple)' }} />
      </motion.div>

      <motion.div
        className="glass"
        style={{ ...styles.badge, ...styles.typeBadge }}
        animate={{ y: [0, 8, 0], x: [0, -5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span style={styles.typeAa}>Aa</span>
      </motion.div>

      <motion.div
        className="glass"
        style={{ ...styles.badge, ...styles.autoBadge }}
        animate={{ y: [0, -7, 0], x: [0, 6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--accent-teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M9 21V9" />
        </svg>
      </motion.div>

      <motion.div
        style={styles.cursorBadge}
        animate={{ y: [0, 10, 0], x: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="var(--accent-blue)" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round">
          <path d="M5 3l14 8-6 1.6L10 19 5 3z" />
        </svg>
      </motion.div>

      {/* Particles */}
      {[
        { top: '16%', left: '24%', c: 'var(--accent-teal)', s: 7 },
        { top: '70%', left: '18%', c: 'var(--accent-blue)', s: 5 },
        { top: '26%', left: '78%', c: 'var(--accent-purple)', s: 8 },
        { top: '66%', left: '82%', c: 'var(--accent-pink)', s: 6 },
      ].map((p, i) => (
        <motion.span
          key={i}
          style={{ ...styles.particle, top: p.top, left: p.left, background: p.c, width: p.s, height: p.s }}
          animate={{ opacity: [0.3, 1, 0.3], scale: [1, 1.5, 1], y: [0, -9, 0] }}
          transition={{ duration: 3.5 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
        />
      ))}
    </div>
  );
};

const styles = {
  wrapper: {
    width: '100%',
    height: '100%',
    borderRadius: '50%',
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'radial-gradient(circle at 30% 30%, rgba(123,108,246,0.12) 0%, rgba(47,214,196,0.08) 55%, transparent 100%)',
  },
  bgGlow: {
    position: 'absolute',
    inset: '16%',
    background: 'radial-gradient(circle, rgba(123,108,246,0.18) 0%, rgba(47,214,196,0.12) 45%, transparent 72%)',
    filter: 'blur(22px)',
    zIndex: 0,
  },
  stack: { position: 'relative', width: '56%', height: '58%', zIndex: 2 },
  card: {
    position: 'absolute',
    borderRadius: '14px',
    padding: '11px 13px',
    backdropFilter: 'blur(10px)',
    border: '1px solid var(--glass-border)',
    boxShadow: '0 10px 26px rgba(0,0,0,0.28)',
  },
  wireCard: { width: '100%', top: '58%', left: '-1%', background: 'rgba(12,13,18,0.88)', zIndex: 3 },
  wireRow: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 9 },
  wireBlock: { width: 20, height: 12, borderRadius: 3, background: 'var(--accent-gradient-1)', opacity: 0.85 },
  wireLine: { height: 5, borderRadius: 3, background: 'rgba(255,255,255,0.14)' },
  wireBody: { display: 'flex', flexDirection: 'column', gap: 5, marginBottom: 9 },
  wireGrid: { display: 'flex', gap: 5 },
  wireTile: { flex: 1, height: 14, borderRadius: 4, border: '1px dashed rgba(255,255,255,0.25)' },

  uiCard: { width: '92%', top: '27%', left: '7%', background: 'rgba(18,19,26,0.9)', zIndex: 4 },
  uiNav: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 11 },
  uiLogo: { width: 22, height: 13, borderRadius: 4, background: 'var(--accent-gradient-1)', opacity: 0.9 },
  uiLinks: { display: 'flex', gap: 6 },
  uiLink: { height: 6, borderRadius: 3, background: 'rgba(255,255,255,0.14)' },
  uiHero: { display: 'flex', flexDirection: 'column', gap: 6 },
  uiLine: { height: 7, borderRadius: 4, background: 'rgba(255,255,255,0.13)' },
  uiBtns: { display: 'flex', gap: 6, marginTop: 4 },
  uiBtn: { height: 14, borderRadius: 7, background: 'rgba(255,255,255,0.1)', border: '1px solid var(--glass-border)' },

  figmaCard: { width: '80%', top: '0%', left: '15%', background: 'rgba(12,13,18,0.9)', zIndex: 5 },
  figmaBar: { position: 'relative', height: 15, marginBottom: 8 },
  figmaDot: { position: 'absolute', top: 0, left: 0, width: 15, height: 15, borderRadius: '50%', opacity: 0.92 },
  frameGrid: { display: 'flex', gap: 6, marginBottom: 7 },
  frameBlock: { flex: 1, height: 18, borderRadius: 5, opacity: 0.9 },
  layerRow: { display: 'flex', alignItems: 'center', gap: 7 },
  layerIcon: { width: 11, height: 11, borderRadius: 3, border: '1.5px solid var(--accent-purple)' },

  badge: {
    position: 'absolute',
    zIndex: 6,
    display: 'flex',
    alignItems: 'center',
    padding: '7px 10px',
    borderRadius: 12,
  },
  paletteBadge: { top: '12%', left: '14%', borderRadius: 20, gap: 5 },
  palDot: { width: 10, height: 10, borderRadius: '50%', boxShadow: '0 0 6px currentColor' },
  typeBadge: { top: '34%', left: '2%', borderRadius: 9 },
  typeAa: { fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 15, color: 'var(--text-primary)' },
  autoBadge: { top: '78%', left: '58%', borderRadius: 10 },

  cursorBadge: { position: 'absolute', top: '10%', left: '60%', zIndex: 7, filter: 'drop-shadow(0 0 8px rgba(123,108,246,0.5))' },
  particle: { position: 'absolute', borderRadius: '50%', zIndex: 7, boxShadow: '0 0 10px currentColor, 0 0 18px currentColor' },
};

export default DesignerAnimation;
