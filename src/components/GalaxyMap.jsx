import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import StarField from './StarField';

// ─── Planet definitions ────────────────────────────────────────────────────
const PLANETS = [
  {
    id: 'origin',
    name: 'Origin',
    label: 'About Me',
    desc: 'The story behind the explorer',
    color1: '#4FC3F7', color2: '#0277BD', color3: '#01579B',
    ring: true, ringColor: 'rgba(79,195,247,0.5)', ringAngle: -15,
    size: 76, x: 50, y: 42,
    glow: 'rgba(79,195,247,0.6)',
    num: '01',
    surface: ['#4FC3F7', '#29B6F6', '#0288D1', '#0277BD'],
    craters: false, bands: false, icy: true,
  },
  {
    id: 'creations',
    name: 'Creations',
    label: 'Projects',
    desc: 'Worlds I have built',
    color1: '#FF8A65', color2: '#BF360C', color3: '#E64A19',
    ring: false,
    size: 92, x: 20, y: 28,
    glow: 'rgba(255,138,101,0.6)',
    num: '02',
    surface: ['#FF8A65', '#FF7043', '#E64A19', '#BF360C'],
    craters: true, bands: false, icy: false,
  },
  {
    id: 'achievements',
    name: 'Achievements',
    label: 'Milestones',
    desc: 'Victories across galaxies',
    color1: '#FFD54F', color2: '#E65100', color3: '#F57C00',
    ring: true, ringColor: 'rgba(255,213,79,0.4)', ringAngle: 20,
    size: 64, x: 78, y: 22,
    glow: 'rgba(255,213,79,0.6)',
    num: '03',
    surface: ['#FFD54F', '#FFC107', '#FF8F00', '#E65100'],
    craters: false, bands: true, icy: false,
  },
  {
    id: 'academia',
    name: 'Academia',
    label: 'Education',
    desc: 'My learning orbit',
    color1: '#CE93D8', color2: '#6A1B9A', color3: '#7B1FA2',
    ring: false,
    size: 68, x: 35, y: 68,
    glow: 'rgba(206,147,216,0.6)',
    num: '04',
    surface: ['#CE93D8', '#BA68C8', '#9C27B0', '#7B1FA2'],
    craters: true, bands: false, icy: false,
  },
  {
    id: 'technologies',
    name: 'Technologies',
    label: 'Tech Stack',
    desc: 'My technical arsenal',
    color1: '#80DEEA', color2: '#00695C', color3: '#00796B',
    ring: true, ringColor: 'rgba(128,222,234,0.45)', ringAngle: -8,
    size: 84, x: 65, y: 65,
    glow: 'rgba(128,222,234,0.6)',
    num: '05',
    surface: ['#80DEEA', '#4DD0E1', '#00BCD4', '#00897B'],
    craters: false, bands: true, icy: false,
  },
  {
    id: 'experience',
    name: 'Experience',
    label: 'Work History',
    desc: 'Missions completed',
    color1: '#A5D6A7', color2: '#1B5E20', color3: '#2E7D32',
    ring: false,
    size: 60, x: 12, y: 60,
    glow: 'rgba(165,214,167,0.6)',
    num: '06',
    surface: ['#A5D6A7', '#81C784', '#66BB6A', '#4CAF50'],
    craters: true, bands: false, icy: false,
  },
  {
    id: 'certifications',
    name: 'Certifications',
    label: 'Credentials',
    desc: 'Knowledge acquired',
    color1: '#F48FB1', color2: '#880E4F', color3: '#AD1457',
    ring: true, ringColor: 'rgba(244,143,177,0.45)', ringAngle: 25,
    size: 56, x: 85, y: 50,
    glow: 'rgba(244,143,177,0.6)',
    num: '07',
    surface: ['#F48FB1', '#F06292', '#E91E63', '#C2185B'],
    craters: false, bands: false, icy: true,
  },
  {
    id: 'beyond',
    name: 'Beyond',
    label: 'Beyond the Code',
    desc: 'The human behind the engineer',
    color1: '#FFCC80', color2: '#E65100', color3: '#F57C00',
    ring: false,
    size: 58, x: 55, y: 82,
    glow: 'rgba(255,204,128,0.6)',
    num: '08',
    surface: ['#FFCC80', '#FFB74D', '#FFA726', '#FF8F00'],
    craters: true, bands: false, icy: false,
  },
  {
    id: 'contact',
    name: 'Communication',
    label: 'Contact',
    desc: "Let's connect across galaxies",
    color1: '#B39DDB', color2: '#4527A0', color3: '#512DA8',
    ring: true, ringColor: 'rgba(179,157,219,0.45)', ringAngle: -20,
    size: 66, x: 28, y: 85,
    glow: 'rgba(179,157,219,0.6)',
    num: '09',
    surface: ['#B39DDB', '#9575CD', '#7E57C2', '#5E35B1'],
    craters: false, bands: true, icy: false,
  },
];

// ─── Planet SVG renderer ───────────────────────────────────────────────────
const PlanetSVG = ({ planet, size }) => {
  const r = size / 2;
  const id = planet.id;

  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id={`pg-${id}`} cx="38%" cy="32%">
          <stop offset="0%" stopColor={planet.surface[0]} />
          <stop offset="35%" stopColor={planet.surface[1]} />
          <stop offset="70%" stopColor={planet.surface[2]} />
          <stop offset="100%" stopColor={planet.surface[3]} />
        </radialGradient>
        <radialGradient id={`pg-glow-${id}`} cx="50%" cy="50%">
          <stop offset="68%" stopColor="transparent" />
          <stop offset="100%" stopColor={`${planet.color1}55`} />
        </radialGradient>
        <clipPath id={`pc-${id}`}>
          <circle cx={r} cy={r} r={r - 1} />
        </clipPath>
        <radialGradient id={`pg-shine-${id}`} cx="30%" cy="25%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.3)" />
          <stop offset="60%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
        <filter id={`pf-glow-${id}`}>
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Outer glow halo */}
      <circle cx={r} cy={r} r={r - 1} fill="none" stroke={`${planet.color1}30`} strokeWidth="4" />

      {/* Planet body */}
      <circle cx={r} cy={r} r={r - 1} fill={`url(#pg-${id})`} />

      {/* Surface features */}
      <g clipPath={`url(#pc-${id})`}>
        {planet.bands && (
          <>
            <ellipse cx={r} cy={r * 0.65} rx={r} ry={r * 0.14} fill={`${planet.surface[3]}60`} />
            <ellipse cx={r} cy={r * 1.1} rx={r} ry={r * 0.1} fill={`${planet.surface[3]}50`} />
            <ellipse cx={r} cy={r * 1.45} rx={r} ry={r * 0.08} fill={`${planet.surface[3]}40`} />
            <ellipse cx={r} cy={r * 0.4} rx={r} ry={r * 0.08} fill="rgba(255,255,255,0.1)" />
          </>
        )}
        {planet.craters && (
          <>
            <circle cx={r * 0.6} cy={r * 0.75} r={r * 0.12} fill={`${planet.surface[3]}70`} />
            <circle cx={r * 0.6} cy={r * 0.75} r={r * 0.08} fill={`${planet.surface[2]}50`} />
            <circle cx={r * 1.3} cy={r * 1.2} r={r * 0.1} fill={`${planet.surface[3]}60`} />
            <circle cx={r * 1.3} cy={r * 1.2} r={r * 0.06} fill={`${planet.surface[2]}40`} />
            <circle cx={r * 0.8} cy={r * 1.4} r={r * 0.08} fill={`${planet.surface[3]}55`} />
          </>
        )}
        {planet.icy && (
          <>
            <ellipse cx={r} cy={r * 0.15} rx={r * 0.55} ry={r * 0.18} fill="rgba(240,248,255,0.5)" />
            <ellipse cx={r} cy={r * 1.85} rx={r * 0.4} ry={r * 0.14} fill="rgba(240,248,255,0.4)" />
          </>
        )}

        {/* Atmospheric glow overlay */}
        <circle cx={r} cy={r} r={r - 1} fill={`url(#pg-glow-${id})`} />

        {/* Specular shine */}
        <circle cx={r} cy={r} r={r - 1} fill={`url(#pg-shine-${id})`} />
      </g>

      {/* Rim light */}
      <circle cx={r} cy={r} r={r - 1} fill="none" stroke={`${planet.color1}60`} strokeWidth="1.5" />
    </svg>
  );
};

// ─── Planet rings ──────────────────────────────────────────────────────────
const PlanetRing = ({ planet }) => {
  if (!planet.ring) return null;
  const w = planet.size * 2.2;
  const h = planet.size * 0.5;
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      style={{
        position: 'absolute',
        left: '50%',
        top: '50%',
        transform: `translate(-50%, -50%) rotateX(${planet.ringAngle || 0}deg)`,
        pointerEvents: 'none',
        zIndex: 1,
      }}
    >
      <defs>
        <radialGradient id={`rg-${planet.id}`} cx="50%" cy="50%">
          <stop offset="30%" stopColor={planet.ringColor || 'rgba(255,255,255,0.2)'} />
          <stop offset="60%" stopColor={planet.ringColor || 'rgba(255,255,255,0.1)'} />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>
      <ellipse cx={w / 2} cy={h / 2} rx={w * 0.46} ry={h * 0.42}
        fill="none" stroke={planet.ringColor || 'rgba(255,255,255,0.2)'} strokeWidth="4"
        opacity="0.7" />
      <ellipse cx={w / 2} cy={h / 2} rx={w * 0.44} ry={h * 0.37}
        fill="none" stroke={planet.ringColor || 'rgba(255,255,255,0.1)'} strokeWidth="8"
        opacity="0.3" />
    </svg>
  );
};

// ─── Tooltip on hover ──────────────────────────────────────────────────────
const PlanetTooltip = ({ planet }) => (
  <motion.div
    initial={{ opacity: 0, y: 10, scale: 0.9 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, y: 5, scale: 0.9 }}
    transition={{ duration: 0.2 }}
    style={{
      position: 'absolute',
      bottom: '100%',
      left: '50%',
      transform: 'translateX(-50%)',
      marginBottom: '14px',
      background: 'rgba(4,1,15,0.92)',
      border: `1px solid ${planet.color1}50`,
      borderRadius: '12px',
      padding: '10px 16px',
      minWidth: '160px',
      textAlign: 'center',
      pointerEvents: 'none',
      backdropFilter: 'blur(12px)',
      boxShadow: `0 0 20px ${planet.glow}`,
      zIndex: 50,
    }}
  >
    <div style={{
      fontFamily: 'var(--font-display)',
      fontSize: '10px',
      color: planet.color1,
      letterSpacing: '0.15em',
      marginBottom: '4px',
    }}>
      PLANET {planet.num}
    </div>
    <div style={{
      fontFamily: 'var(--font-display)',
      fontSize: '13px',
      color: '#F8F7FF',
      marginBottom: '4px',
      letterSpacing: '0.08em',
    }}>
      {planet.name.toUpperCase()}
    </div>
    <div style={{
      fontSize: '11px',
      color: 'rgba(198,167,255,0.7)',
      lineHeight: 1.4,
    }}>
      {planet.desc}
    </div>
  </motion.div>
);

// ─── Single Planet component ───────────────────────────────────────────────
const Planet = ({ planet, onClick, isHovered, onHover, onLeave }) => {
  const baseDelay = planet.id.length * 0.07;

  return (
    <motion.div
      style={{
        position: 'absolute',
        left: `${planet.x}%`,
        top: `${planet.y}%`,
        transform: 'translate(-50%, -50%)',
        cursor: 'pointer',
        zIndex: isHovered ? 20 : 10,
      }}
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay: baseDelay, type: 'spring', stiffness: 110, damping: 15 }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onClick={onClick}
      tabIndex={0}
      role="button"
      aria-label={`Visit Planet ${planet.name} — ${planet.label}`}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onClick(); }}
    >
      {/* Floating animation wrapper */}
      <motion.div
        animate={{
          y: [0, -(8 + planet.size * 0.08), 0, (5 + planet.size * 0.04), 0],
          rotate: [0, 1.2, -0.8, 0],
        }}
        transition={{
          duration: 5.5 + planet.size * 0.035,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: baseDelay * 0.5,
        }}
        style={{ position: 'relative' }}
      >
        {/* Glow halo when hovered */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              style={{
                position: 'absolute',
                inset: `-${planet.size * 0.4}px`,
                borderRadius: '50%',
                background: `radial-gradient(circle, ${planet.glow} 0%, transparent 70%)`,
                pointerEvents: 'none',
                zIndex: -1,
              }}
            />
          )}
        </AnimatePresence>

        {/* Ring behind planet */}
        {planet.ring && (
          <div style={{
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            pointerEvents: 'none',
          }}>
            <PlanetRing planet={planet} />
          </div>
        )}

        {/* Planet body */}
        <motion.div
          animate={isHovered ? { scale: 1.1 } : { scale: 1 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          style={{ position: 'relative', zIndex: 2 }}
        >
          <PlanetSVG planet={planet} size={planet.size} />
        </motion.div>

        {/* Planet label */}
        <motion.div
          animate={{ opacity: isHovered ? 0 : 1 }}
          transition={{ duration: 0.2 }}
          style={{
            position: 'absolute',
            top: '100%',
            left: '50%',
            transform: 'translateX(-50%)',
            marginTop: '10px',
            textAlign: 'center',
            pointerEvents: 'none',
            whiteSpace: 'nowrap',
          }}
        >
          <div style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(8px, 0.8vw, 11px)',
            color: planet.color1,
            letterSpacing: '0.12em',
            textShadow: `0 0 10px ${planet.color1}80`,
          }}>
            {planet.name.toUpperCase()}
          </div>
          <div style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(7px, 0.7vw, 9px)',
            color: 'rgba(198,167,255,0.5)',
            letterSpacing: '0.08em',
          }}>
            {planet.label}
          </div>
        </motion.div>

        {/* Tooltip on hover */}
        <AnimatePresence>
          {isHovered && <PlanetTooltip planet={planet} />}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
};

// ─── Galactic core decoration ──────────────────────────────────────────────
const GalacticCore = () => (
  <div style={{
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    pointerEvents: 'none',
    zIndex: 1,
  }}>
    {/* Faint spiral arms */}
    <svg viewBox="0 0 600 600" width="600" height="600" style={{ opacity: 0.06 }}>
      <defs>
        <radialGradient id="coreGrad" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#8C4DFF" stopOpacity="0.8" />
          <stop offset="60%" stopColor="#39DDF2" stopOpacity="0.3" />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="300" cy="300" rx="280" ry="120" fill="url(#coreGrad)" transform="rotate(-25,300,300)" />
      <ellipse cx="300" cy="300" rx="250" ry="90" fill="url(#coreGrad)" transform="rotate(20,300,300)" />
    </svg>
  </div>
);

// ─── Floating mini-spaceship ───────────────────────────────────────────────
const FloatingSpaceship = () => (
  <motion.div
    animate={{
      x: ['10vw', '85vw', '60vw', '20vw', '10vw'],
      y: ['80vh', '20vh', '70vh', '40vh', '80vh'],
    }}
    transition={{
      duration: 60,
      repeat: Infinity,
      ease: 'linear',
    }}
    style={{
      position: 'fixed',
      zIndex: 15,
      pointerEvents: 'none',
    }}
  >
    <svg viewBox="0 0 40 24" width="40" height="24" xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <ellipse cx="20" cy="12" rx="16" ry="7" fill="#B0BEC5" />
      <ellipse cx="20" cy="12" rx="16" ry="7" fill="none" stroke="rgba(57,221,242,0.4)" strokeWidth="0.5" />
      {/* Cockpit */}
      <ellipse cx="23" cy="10" rx="7" ry="5" fill="rgba(57,221,242,0.3)" />
      <ellipse cx="23" cy="10" rx="7" ry="5" fill="none" stroke="rgba(57,221,242,0.6)" strokeWidth="0.5" />
      {/* Wings */}
      <polygon points="8,12 2,20 14,15" fill="#78909C" />
      <polygon points="8,12 2,4 14,9" fill="#78909C" />
      {/* Engine glow */}
      <circle cx="4" cy="12" r="3" fill="rgba(255,138,101,0.6)" />
      <circle cx="4" cy="12" r="2" fill="rgba(255,214,0,0.8)" />
      {/* Trail */}
      <ellipse cx="-4" cy="12" rx="6" ry="2" fill="rgba(255,138,101,0.2)" />
    </svg>
  </motion.div>
);

// ─── Nav bar ───────────────────────────────────────────────────────────────
const NavBtn = ({ onClick, label, isLink, href }) => {
  const baseStyle = {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(9px, 0.8vw, 11px)',
    color: 'rgba(198,167,255,0.9)',
    background: 'rgba(140,77,255,0.12)',
    border: '1px solid rgba(140,77,255,0.3)',
    borderRadius: '20px',
    padding: '7px 16px',
    cursor: 'pointer',
    letterSpacing: '0.1em',
    textDecoration: 'none',
    transition: 'all 0.25s',
    display: 'inline-block',
    backdropFilter: 'blur(8px)',
  };
  if (isLink) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" style={baseStyle}
        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(140,77,255,0.3)'; }}
        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(140,77,255,0.12)'; }}
      >{label}</a>
    );
  }
  return (
    <button onClick={onClick} style={baseStyle}
      onMouseEnter={e => { e.currentTarget.style.background = 'rgba(140,77,255,0.3)'; }}
      onMouseLeave={e => { e.currentTarget.style.background = 'rgba(140,77,255,0.12)'; }}
    >{label}</button>
  );
};

const NavBar = ({ onHome }) => (
  <motion.nav
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3 }}
    style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 50,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '14px clamp(16px, 3vw, 32px)',
      background: 'linear-gradient(180deg, rgba(4,1,15,0.9) 0%, transparent 100%)',
      backdropFilter: 'blur(4px)',
    }}
  >
    <div style={{
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(10px, 1vw, 14px)',
      color: 'var(--neon-cyan)',
      letterSpacing: '0.2em',
      textShadow: '0 0 15px rgba(57,221,242,0.5)',
    }}>
      ✦ RIYA'S UNIVERSE
    </div>
    <div style={{ display: 'flex', gap: '10px' }}>
      <NavBtn onClick={onHome} label="🏠 Home" />
      <NavBtn isLink href="/Riya%20Singh%20Resume.pdf" label="📄 Resume" />
    </div>
  </motion.nav>
);

// ─── Mobile planet list (fallback for small screens) ──────────────────────
const MobilePlanetList = ({ onPlanetClick }) => (
  <div style={{
    position: 'fixed',
    inset: 0,
    background: 'linear-gradient(135deg, #04010F 0%, #080D2B 40%, #17052F 100%)',
    overflowY: 'auto',
    paddingTop: '70px',
    paddingBottom: '40px',
    zIndex: 5,
  }}>
    <div style={{
      maxWidth: '500px',
      margin: '0 auto',
      padding: '0 20px',
    }}>
      <p style={{
        fontFamily: 'var(--font-display)',
        fontSize: '11px',
        color: 'rgba(198,167,255,0.5)',
        textAlign: 'center',
        letterSpacing: '0.15em',
        marginBottom: '24px',
      }}>
        ✦ Choose a planet to explore ✦
      </p>
      {PLANETS.map((planet, i) => (
        <motion.button
          key={planet.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08 }}
          onClick={() => onPlanetClick(planet.id)}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            background: 'rgba(255,255,255,0.03)',
            border: `1px solid ${planet.color1}30`,
            borderRadius: '14px',
            padding: '14px 20px',
            marginBottom: '10px',
            cursor: 'pointer',
            textAlign: 'left',
          }}
        >
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            background: `radial-gradient(circle at 35% 35%, ${planet.color1}, ${planet.color2})`,
            flexShrink: 0,
            boxShadow: `0 0 15px ${planet.glow}`,
          }} />
          <div>
            <div style={{
              fontFamily: 'var(--font-display)',
              fontSize: '13px',
              color: planet.color1,
              letterSpacing: '0.08em',
              marginBottom: '3px',
            }}>
              Planet {planet.num} — {planet.name}
            </div>
            <div style={{
              fontSize: '12px',
              color: 'rgba(248,247,255,0.6)',
            }}>
              {planet.label} · {planet.desc}
            </div>
          </div>
        </motion.button>
      ))}
    </div>
  </div>
);

// ─── Galaxy Map ────────────────────────────────────────────────────────────
const GalaxyMap = ({ onPlanetClick, onHome }) => {
  const [hovered, setHovered] = useState(null);
  const [zooming, setZooming] = useState(null);
  const [isMobileList, setIsMobileList] = useState(false);

  const handlePlanetClick = (planet) => {
    setZooming(planet.id);
    setTimeout(() => {
      onPlanetClick(planet.id);
      setZooming(null);
    }, 650);
  };

  // Find zooming planet for color
  const zoomPlanet = PLANETS.find(p => p.id === zooming);

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'linear-gradient(145deg, #04010F 0%, #080D2B 35%, #17052F 65%, #060C2A 100%)',
      overflow: 'hidden',
    }}>
      <StarField count={320} shooting={true} />

      {/* Galactic nebula clouds */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }}>
        <svg style={{ width: '100%', height: '100%' }} viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="gneb1" cx="30%" cy="40%">
              <stop offset="0%" stopColor="#8C4DFF" stopOpacity="0.1" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="gneb2" cx="70%" cy="30%">
              <stop offset="0%" stopColor="#39DDF2" stopOpacity="0.07" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="gneb3" cx="60%" cy="70%">
              <stop offset="0%" stopColor="#C6A7FF" stopOpacity="0.08" />
              <stop offset="100%" stopColor="transparent" stopOpacity="0" />
            </radialGradient>
            <filter id="gnBlur">
              <feGaussianBlur stdDeviation="50" />
            </filter>
          </defs>
          <ellipse cx="430" cy="360" rx="400" ry="280" fill="url(#gneb1)" filter="url(#gnBlur)" />
          <ellipse cx="1010" cy="270" rx="340" ry="240" fill="url(#gneb2)" filter="url(#gnBlur)" />
          <ellipse cx="860" cy="630" rx="360" ry="240" fill="url(#gneb3)" filter="url(#gnBlur)" />
        </svg>
      </div>

      <GalacticCore />
      <NavBar onHome={onHome} />
      <FloatingSpaceship />

      {/* Instruction */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        style={{
          position: 'fixed',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(10px, 0.9vw, 12px)',
          color: 'rgba(198,167,255,0.5)',
          letterSpacing: '0.15em',
          zIndex: 20,
          pointerEvents: 'none',
          whiteSpace: 'nowrap',
        }}
      >
        ✦ Choose a planet to explore ✦
      </motion.p>

      {/* Mobile list toggle */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        onClick={() => setIsMobileList(!isMobileList)}
        style={{
          position: 'fixed',
          bottom: '20px',
          right: '20px',
          zIndex: 25,
          fontFamily: 'var(--font-display)',
          fontSize: '10px',
          color: 'rgba(198,167,255,0.7)',
          background: 'rgba(8,13,43,0.85)',
          border: '1px solid rgba(140,77,255,0.3)',
          borderRadius: '20px',
          padding: '8px 14px',
          cursor: 'pointer',
          letterSpacing: '0.1em',
          backdropFilter: 'blur(8px)',
          display: 'none', // Hidden on desktop, shown via media query override
        }}
        className="galaxy-list-btn"
      >
        {isMobileList ? '🌌 Map View' : '☰ List View'}
      </motion.button>

      {/* Planets floating in space */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 5 }}>
        {PLANETS.map((planet) => (
          <Planet
            key={planet.id}
            planet={planet}
            isHovered={hovered === planet.id}
            onHover={() => setHovered(planet.id)}
            onLeave={() => setHovered(null)}
            onClick={() => handlePlanetClick(planet)}
          />
        ))}
      </div>

      {/* Mobile list overlay */}
      <AnimatePresence>
        {isMobileList && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, zIndex: 30 }}
          >
            <MobilePlanetList onPlanetClick={(id) => {
              setIsMobileList(false);
              const planet = PLANETS.find(p => p.id === id);
              if (planet) handlePlanetClick(planet);
            }} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Zoom transition overlay */}
      <AnimatePresence>
        {zooming && (
          <motion.div
            initial={{ scale: 0, opacity: 0, borderRadius: '50%' }}
            animate={{ scale: 50, opacity: 1 }}
            transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
            style={{
              position: 'fixed',
              zIndex: 100,
              width: '100px',
              height: '100px',
              background: `radial-gradient(circle, ${zoomPlanet?.color1 || '#8C4DFF'}dd, rgba(8,13,43,1))`,
              left: '50%',
              top: '50%',
              marginLeft: '-50px',
              marginTop: '-50px',
              pointerEvents: 'none',
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export { PLANETS };
export default GalaxyMap;
