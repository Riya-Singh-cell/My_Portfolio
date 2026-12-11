import { motion } from 'framer-motion';
import StarField from './StarField';

// ─── Shared planet page wrapper ────────────────────────────────────────────
const PlanetPage = ({ onBack, children, accentColor = '#8C4DFF', title, subtitle, planetEmoji }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(145deg, #04010F 0%, #080D2B 40%, #17052F 100%)',
        color: 'var(--white)',
        fontFamily: 'var(--font-body)',
        overflowX: 'hidden',
        position: 'relative',
      }}
    >
      {/* Background stars */}
      <StarField count={150} shooting={false} />

      {/* Subtle accent glow in corner */}
      <div style={{
        position: 'fixed',
        top: '-100px',
        right: '-100px',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: `radial-gradient(circle, ${accentColor}12 0%, transparent 70%)`,
        pointerEvents: 'none',
        zIndex: 1,
      }} />
      <div style={{
        position: 'fixed',
        bottom: '-100px',
        left: '-100px',
        width: '350px',
        height: '350px',
        borderRadius: '50%',
        background: `radial-gradient(circle, ${accentColor}08 0%, transparent 70%)`,
        pointerEvents: 'none',
        zIndex: 1,
      }} />

      {/* Top navigation bar */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '12px clamp(16px, 3vw, 32px)',
          background: 'rgba(4,1,15,0.92)',
          backdropFilter: 'blur(14px)',
          borderBottom: `1px solid ${accentColor}25`,
        }}
      >
        <button
          onClick={onBack}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(9px, 0.9vw, 11px)',
            color: accentColor,
            background: 'transparent',
            border: `1px solid ${accentColor}50`,
            borderRadius: '20px',
            padding: '7px 16px',
            cursor: 'pointer',
            letterSpacing: '0.1em',
            transition: 'all 0.25s',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = `${accentColor}20`; e.currentTarget.style.borderColor = accentColor; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = `${accentColor}50`; }}
          aria-label="Return to galaxy map"
        >
          ← Galaxy Map
        </button>

        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(9px, 0.9vw, 11px)',
          color: 'rgba(198,167,255,0.6)',
          letterSpacing: '0.2em',
        }}>
          ✦ RIYA'S UNIVERSE
        </div>

        <a
          href="/Riya%20Singh%20Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(9px, 0.9vw, 11px)',
            color: 'rgba(198,167,255,0.7)',
            background: 'transparent',
            border: '1px solid rgba(198,167,255,0.3)',
            borderRadius: '20px',
            padding: '7px 16px',
            textDecoration: 'none',
            letterSpacing: '0.1em',
            transition: 'all 0.25s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(198,167,255,0.1)'; e.currentTarget.style.borderColor = 'rgba(198,167,255,0.6)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(198,167,255,0.3)'; }}
        >
          Resume ↗
        </a>
      </motion.div>

      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{
          textAlign: 'center',
          padding: 'clamp(32px, 5vh, 56px) 24px clamp(24px, 3vh, 36px)',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Decorative orbit ring */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          border: `1px solid ${accentColor}15`,
          pointerEvents: 'none',
        }} />

        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(20px, 3.5vw, 46px)',
          fontWeight: 900,
          color: accentColor,
          marginBottom: '10px',
          textShadow: `0 0 40px ${accentColor}50, 0 2px 4px rgba(0,0,0,0.5)`,
          letterSpacing: '0.05em',
          lineHeight: 1.1,
        }}>
          {title}
        </h1>

        {subtitle && (
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(12px, 1.1vw, 16px)',
            color: 'rgba(198,167,255,0.65)',
            letterSpacing: '0.15em',
          }}>
            {subtitle}
          </p>
        )}

        <div style={{
          width: 'clamp(60px, 8vw, 100px)',
          height: '2px',
          background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)`,
          margin: '16px auto 0',
          borderRadius: '1px',
          boxShadow: `0 0 10px ${accentColor}60`,
        }} />
      </motion.div>

      {/* Content area */}
      <div style={{
        maxWidth: '1140px',
        margin: '0 auto',
        padding: '0 clamp(16px, 3vw, 36px) clamp(60px, 8vh, 100px)',
        position: 'relative',
        zIndex: 2,
      }}>
        {children}
      </div>
    </motion.div>
  );
};

// ─── Staggered container ───────────────────────────────────────────────────
export const StaggerContainer = ({ children, delay = 0 }) => (
  <motion.div
    initial="hidden"
    animate="visible"
    variants={{
      hidden: {},
      visible: { transition: { staggerChildren: 0.1, delayChildren: delay } },
    }}
  >
    {children}
  </motion.div>
);

// ─── Fade-in item ──────────────────────────────────────────────────────────
export const FadeItem = ({ children }) => (
  <motion.div
    variants={{
      hidden: { opacity: 0, y: 24 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
    }}
  >
    {children}
  </motion.div>
);

// ─── Tech badge ────────────────────────────────────────────────────────────
export const TechBadge = ({ name, color = '#8C4DFF' }) => (
  <span style={{
    display: 'inline-block',
    fontFamily: 'var(--font-body)',
    fontSize: '12px',
    fontWeight: 500,
    color: color,
    background: `${color}18`,
    border: `1px solid ${color}40`,
    borderRadius: '20px',
    padding: '4px 12px',
    margin: '3px',
    whiteSpace: 'nowrap',
    letterSpacing: '0.03em',
  }}>
    {name}
  </span>
);

// ─── Section card ──────────────────────────────────────────────────────────
export const Card = ({ children, accentColor = '#8C4DFF', style: extraStyle }) => (
  <div style={{
    background: 'rgba(255,255,255,0.025)',
    border: `1px solid ${accentColor}22`,
    borderRadius: '18px',
    padding: '24px',
    backdropFilter: 'blur(8px)',
    ...extraStyle,
  }}>
    {children}
  </div>
);

// ─── Section divider ───────────────────────────────────────────────────────
export const SectionDivider = ({ color = '#8C4DFF' }) => (
  <div style={{
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    margin: '32px 0',
  }}>
    <div style={{ flex: 1, height: '1px', background: `linear-gradient(90deg, transparent, ${color}40)` }} />
    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: color, boxShadow: `0 0 8px ${color}` }} />
    <div style={{ flex: 1, height: '1px', background: `linear-gradient(90deg, ${color}40, transparent)` }} />
  </div>
);

export default PlanetPage;
