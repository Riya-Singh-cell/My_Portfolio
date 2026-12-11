import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import StarField from './StarField';

// ─── SVG: Nebula clouds ────────────────────────────────────────────────────
const NebulaClouds = () => (
  <svg
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
    viewBox="0 0 1440 900"
    preserveAspectRatio="xMidYMid slice"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <radialGradient id="neb1" cx="20%" cy="30%">
        <stop offset="0%" stopColor="#8C4DFF" stopOpacity="0.18" />
        <stop offset="100%" stopColor="transparent" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="neb2" cx="80%" cy="20%">
        <stop offset="0%" stopColor="#39DDF2" stopOpacity="0.12" />
        <stop offset="100%" stopColor="transparent" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="neb3" cx="60%" cy="70%">
        <stop offset="0%" stopColor="#C6A7FF" stopOpacity="0.1" />
        <stop offset="100%" stopColor="transparent" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="neb4" cx="10%" cy="80%">
        <stop offset="0%" stopColor="#8C4DFF" stopOpacity="0.1" />
        <stop offset="100%" stopColor="transparent" stopOpacity="0" />
      </radialGradient>
      <filter id="nebBlur">
        <feGaussianBlur stdDeviation="40" />
      </filter>
    </defs>
    <ellipse cx="290" cy="270" rx="380" ry="260" fill="url(#neb1)" filter="url(#nebBlur)" />
    <ellipse cx="1150" cy="180" rx="320" ry="220" fill="url(#neb2)" filter="url(#nebBlur)" />
    <ellipse cx="850" cy="630" rx="300" ry="200" fill="url(#neb3)" filter="url(#nebBlur)" />
    <ellipse cx="150" cy="720" rx="250" ry="180" fill="url(#neb4)" filter="url(#nebBlur)" />

    {/* Distant small planets */}
    <circle cx="120" cy="140" r="18" fill="rgba(140,77,255,0.25)" />
    <circle cx="120" cy="140" r="22" fill="none" stroke="rgba(140,77,255,0.15)" strokeWidth="2" />
    <circle cx="1310" cy="260" r="12" fill="rgba(57,221,242,0.2)" />
    <circle cx="1310" cy="260" r="16" fill="none" stroke="rgba(57,221,242,0.1)" strokeWidth="2" />
    <circle cx="80" cy="400" r="8" fill="rgba(198,167,255,0.2)" />
    <circle cx="1370" cy="500" r="10" fill="rgba(255,138,101,0.15)" />
    <circle cx="1380" cy="490" r="30" fill="none" stroke="rgba(255,138,101,0.08)" strokeWidth="3" />

    {/* Star clusters */}
    {[...Array(12)].map((_, i) => (
      <circle
        key={i}
        cx={[70, 130, 1300, 1360, 1400, 50, 200, 1250, 1100, 300, 900, 1050][i]}
        cy={[50, 90, 60, 100, 300, 600, 700, 700, 150, 500, 80, 400][i]}
        r={[1.5, 1, 1.5, 1, 1.2, 1, 1.5, 1, 1.2, 1, 1.5, 1][i]}
        fill="rgba(248,247,255,0.6)"
      />
    ))}
  </svg>
);

// ─── SVG: Earth ────────────────────────────────────────────────────────────
const EarthSVG = () => (
  <svg viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    <defs>
      <radialGradient id="earthGrad" cx="38%" cy="32%">
        <stop offset="0%" stopColor="#5DBADB" />
        <stop offset="25%" stopColor="#1E88E5" />
        <stop offset="60%" stopColor="#1565C0" />
        <stop offset="100%" stopColor="#062B6E" />
      </radialGradient>
      <radialGradient id="earthGlow" cx="50%" cy="50%">
        <stop offset="55%" stopColor="transparent" />
        <stop offset="100%" stopColor="rgba(57,221,242,0.4)" />
      </radialGradient>
      <radialGradient id="earthAtmo" cx="50%" cy="50%">
        <stop offset="82%" stopColor="transparent" />
        <stop offset="100%" stopColor="rgba(100,200,255,0.3)" />
      </radialGradient>
      <clipPath id="earthClip">
        <circle cx="160" cy="160" r="150" />
      </clipPath>
      <filter id="earthSoftBlur">
        <feGaussianBlur stdDeviation="1.5" />
      </filter>
    </defs>

    {/* Deep glow halos */}
    <circle cx="160" cy="160" r="168" fill="none" stroke="rgba(57,221,242,0.08)" strokeWidth="12" />
    <circle cx="160" cy="160" r="158" fill="none" stroke="rgba(140,77,255,0.12)" strokeWidth="6" />
    <circle cx="160" cy="160" r="154" fill="none" stroke="rgba(57,221,242,0.2)" strokeWidth="3" />

    {/* Earth base */}
    <circle cx="160" cy="160" r="150" fill="url(#earthGrad)" />

    <g clipPath="url(#earthClip)">
      {/* Ocean base */}
      <circle cx="160" cy="160" r="150" fill="#1976D2" />

      {/* Ocean depth variation */}
      <ellipse cx="160" cy="160" rx="150" ry="90" fill="rgba(13,71,161,0.4)" transform="rotate(15,160,160)" />

      {/* Africa + Europe */}
      <ellipse cx="178" cy="142" rx="28" ry="44" fill="#2E7D32" transform="rotate(-8,178,142)" />
      <ellipse cx="162" cy="112" rx="20" ry="25" fill="#388E3C" transform="rotate(6,162,112)" />
      <ellipse cx="200" cy="128" rx="13" ry="20" fill="#43A047" />
      {/* Sahara highlight */}
      <ellipse cx="175" cy="128" rx="12" ry="8" fill="#C8A96B" opacity="0.5" transform="rotate(-5,175,128)" />

      {/* Americas */}
      <ellipse cx="96" cy="130" rx="24" ry="38" fill="#2E7D32" transform="rotate(14,96,130)" />
      <ellipse cx="104" cy="175" rx="16" ry="30" fill="#388E3C" transform="rotate(-8,104,175)" />
      <ellipse cx="88" cy="118" rx="10" ry="12" fill="#43A047" />

      {/* Asia */}
      <ellipse cx="228" cy="118" rx="40" ry="30" fill="#388E3C" />
      <ellipse cx="244" cy="140" rx="22" ry="22" fill="#2E7D32" />
      <ellipse cx="258" cy="125" rx="18" ry="12" fill="#43A047" />

      {/* Australia */}
      <ellipse cx="244" cy="198" rx="24" ry="16" fill="#43A047" />
      <ellipse cx="244" cy="198" rx="10" ry="6" fill="#C8A96B" opacity="0.4" />

      {/* Antarctica */}
      <ellipse cx="160" cy="295" rx="50" ry="20" fill="rgba(240,248,255,0.75)" />

      {/* North pole ice */}
      <ellipse cx="160" cy="20" rx="58" ry="24" fill="rgba(240,248,255,0.8)" />

      {/* Ocean shimmer streaks */}
      <ellipse cx="135" cy="158" rx="45" ry="8" fill="rgba(255,255,255,0.07)" transform="rotate(-22,135,158)" />
      <ellipse cx="210" cy="180" rx="32" ry="6" fill="rgba(255,255,255,0.05)" transform="rotate(12,210,180)" />

      {/* Atmospheric glow overlay */}
      <circle cx="160" cy="160" r="150" fill="url(#earthGlow)" />
    </g>

    {/* Atmospheric rim light */}
    <circle cx="160" cy="160" r="150" fill="url(#earthAtmo)" />
    <circle cx="160" cy="160" r="150" fill="none" stroke="rgba(100,200,255,0.5)" strokeWidth="2" />
  </svg>
);

// ─── SVG: Astronaut with laptop ────────────────────────────────────────────
const AstronautSVG = ({ laptopGlow, onLaptopClick }) => (
  <svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
    <defs>
      <radialGradient id="helmetGrad" cx="38%" cy="33%">
        <stop offset="0%" stopColor="#ECEFF1" />
        <stop offset="55%" stopColor="#B0BEC5" />
        <stop offset="100%" stopColor="#607D8B" />
      </radialGradient>
      <radialGradient id="visorGrad" cx="33%" cy="28%">
        <stop offset="0%" stopColor="rgba(57,221,242,0.95)" />
        <stop offset="45%" stopColor="rgba(140,77,255,0.75)" />
        <stop offset="100%" stopColor="rgba(8,13,43,0.9)" />
      </radialGradient>
      <radialGradient id="suitGrad" cx="38%" cy="30%">
        <stop offset="0%" stopColor="#ECEFF1" />
        <stop offset="60%" stopColor="#B0BEC5" />
        <stop offset="100%" stopColor="#78909C" />
      </radialGradient>
      <radialGradient id="laptopScreenGrad" cx="50%" cy="50%">
        <stop offset="0%" stopColor={laptopGlow ? '#39DDF2' : '#1E3A5F'} />
        <stop offset="60%" stopColor={laptopGlow ? '#8C4DFF' : '#0D2137'} />
        <stop offset="100%" stopColor={laptopGlow ? '#17052F' : '#050D1A'} />
      </radialGradient>
      <filter id="laptopGlowFilter">
        <feGaussianBlur stdDeviation={laptopGlow ? '4' : '2'} result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>

    {/* Backpack */}
    <rect x="82" y="94" width="22" height="28" rx="4" fill="#78909C" />
    <rect x="85" y="97" width="16" height="6" rx="2" fill="#607D8B" />

    {/* Body / suit torso */}
    <ellipse cx="100" cy="140" rx="34" ry="38" fill="url(#suitGrad)" />
    {/* Suit seams */}
    <line x1="100" y1="104" x2="100" y2="174" stroke="rgba(96,125,139,0.5)" strokeWidth="1.5" />
    <ellipse cx="100" cy="140" rx="20" ry="22" fill="none" stroke="rgba(96,125,139,0.4)" strokeWidth="1" />

    {/* Suit chest panel */}
    <rect x="88" y="120" width="24" height="16" rx="4" fill="#607D8B" />
    <rect x="91" y="123" width="6" height="4" rx="1" fill="rgba(57,221,242,0.6)" />
    <rect x="99" y="123" width="4" height="4" rx="1" fill="rgba(255,138,101,0.5)" />
    <rect x="105" y="123" width="4" height="4" rx="1" fill="rgba(198,167,255,0.4)" />

    {/* Left arm — holding laptop bottom */}
    <ellipse cx="66" cy="140" rx="12" ry="24" fill="url(#suitGrad)" transform="rotate(20,66,140)" />
    <ellipse cx="58" cy="160" rx="8" ry="8" fill="#B0BEC5" />

    {/* Right arm */}
    <ellipse cx="134" cy="138" rx="12" ry="24" fill="url(#suitGrad)" transform="rotate(-15,134,138)" />
    <ellipse cx="143" cy="156" rx="8" ry="8" fill="#B0BEC5" />

    {/* Legs */}
    <ellipse cx="86" cy="186" rx="16" ry="14" fill="url(#suitGrad)" />
    <ellipse cx="114" cy="186" rx="16" ry="14" fill="url(#suitGrad)" />
    {/* Boots */}
    <rect x="72" y="195" width="28" height="12" rx="6" fill="#546E7A" />
    <rect x="100" y="195" width="28" height="12" rx="6" fill="#546E7A" />

    {/* Helmet */}
    <circle cx="100" cy="76" r="38" fill="url(#helmetGrad)" />
    {/* Helmet inner rim */}
    <circle cx="100" cy="76" r="34" fill="none" stroke="rgba(176,190,197,0.5)" strokeWidth="1.5" />

    {/* Visor */}
    <ellipse cx="100" cy="76" rx="26" ry="22" fill="url(#visorGrad)" />
    {/* Visor reflection */}
    <ellipse cx="92" cy="66" rx="8" ry="6" fill="rgba(255,255,255,0.15)" transform="rotate(-15,92,66)" />
    <ellipse cx="96" cy="62" rx="3" ry="2" fill="rgba(255,255,255,0.3)" transform="rotate(-15,96,62)" />

    {/* Helmet details */}
    <ellipse cx="68" cy="78" rx="8" ry="10" fill="#78909C" />
    <ellipse cx="132" cy="78" rx="8" ry="10" fill="#78909C" />
    <circle cx="68" cy="78" r="4" fill="#607D8B" />
    <circle cx="132" cy="78" r="4" fill="#607D8B" />

    {/* Antenna */}
    <line x1="108" y1="40" x2="112" y2="28" stroke="#78909C" strokeWidth="2" strokeLinecap="round" />
    <circle cx="112" cy="26" r="3" fill={laptopGlow ? '#39DDF2' : '#B0BEC5'} />

    {/* ─── Laptop (clickable) ─── */}
    <g
      onClick={onLaptopClick}
      style={{ cursor: 'pointer' }}
      filter={laptopGlow ? 'url(#laptopGlowFilter)' : ''}
    >
      {/* Laptop screen */}
      <rect x="54" y="162" width="52" height="34" rx="3" fill="#2C3E50" />
      <rect x="56" y="164" width="48" height="30" rx="2" fill="url(#laptopScreenGrad)" />

      {/* Screen content lines */}
      {laptopGlow ? (
        <>
          <rect x="60" y="168" width="24" height="2" rx="1" fill="rgba(57,221,242,0.9)" />
          <rect x="60" y="173" width="18" height="2" rx="1" fill="rgba(198,167,255,0.7)" />
          <rect x="60" y="178" width="22" height="2" rx="1" fill="rgba(57,221,242,0.6)" />
          <rect x="60" y="183" width="14" height="2" rx="1" fill="rgba(255,255,255,0.5)" />
          {/* Glow aura */}
          <rect x="54" y="162" width="52" height="34" rx="3" fill="none"
            stroke="rgba(57,221,242,0.8)" strokeWidth="2" />
        </>
      ) : (
        <>
          <rect x="60" y="170" width="22" height="2" rx="1" fill="rgba(255,255,255,0.3)" />
          <rect x="60" y="175" width="16" height="2" rx="1" fill="rgba(255,255,255,0.2)" />
          <rect x="60" y="180" width="20" height="2" rx="1" fill="rgba(255,255,255,0.15)" />
        </>
      )}

      {/* Laptop base / keyboard */}
      <rect x="50" y="196" width="60" height="6" rx="2" fill="#34495E" />
      <rect x="52" y="197" width="56" height="4" rx="1" fill="#2C3E50" />

      {/* Keyboard detail */}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={54 + i * 11} y="198" width="9" height="2" rx="0.5"
          fill="rgba(255,255,255,0.1)" />
      ))}
    </g>
  </svg>
);

// ─── Floating orbs decorations ─────────────────────────────────────────────
const FloatingOrbs = () => (
  <>
    {[
      { x: '8%', y: '25%', size: 6, color: 'rgba(57,221,242,0.6)', delay: 0 },
      { x: '92%', y: '18%', size: 5, color: 'rgba(140,77,255,0.5)', delay: 0.8 },
      { x: '15%', y: '65%', size: 4, color: 'rgba(198,167,255,0.4)', delay: 1.4 },
      { x: '88%', y: '70%', size: 7, color: 'rgba(57,221,242,0.4)', delay: 0.3 },
      { x: '50%', y: '8%', size: 3, color: 'rgba(255,255,255,0.5)', delay: 0.6 },
      { x: '78%', y: '45%', size: 5, color: 'rgba(140,77,255,0.3)', delay: 1.1 },
      { x: '5%', y: '45%', size: 4, color: 'rgba(255,138,101,0.3)', delay: 1.7 },
    ].map((orb, i) => (
      <motion.div
        key={i}
        animate={{ y: [0, -12, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: orb.delay }}
        style={{
          position: 'absolute',
          left: orb.x,
          top: orb.y,
          width: orb.size * 2,
          height: orb.size * 2,
          borderRadius: '50%',
          background: orb.color,
          boxShadow: `0 0 ${orb.size * 4}px ${orb.color}`,
          pointerEvents: 'none',
          zIndex: 2,
        }}
      />
    ))}
  </>
);

// ─── LandingPage ────────────────────────────────────────────────────────────
const LandingPage = ({ onEnter }) => {
  const [laptopGlow, setLaptopGlow] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const glowTimerRef = useRef(null);

  // Pulse laptop glow every few seconds to draw attention
  useEffect(() => {
    const pulse = () => {
      setLaptopGlow(true);
      setTimeout(() => setLaptopGlow(false), 1200);
    };
    const id = setInterval(pulse, 4500);
    return () => clearInterval(id);
  }, []);

  const handleLaptopClick = () => {
    if (transitioning) return;
    setLaptopGlow(true);
    setTransitioning(true);
    setTimeout(() => {
      onEnter();
    }, 1200);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'linear-gradient(170deg, #04010F 0%, #080D2B 35%, #17052F 65%, #0A0520 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'space-between',
        overflow: 'hidden',
        fontFamily: 'var(--font-body)',
      }}
    >
      {/* Starfield canvas */}
      <StarField count={280} shooting={true} />

      {/* Nebula background */}
      <NebulaClouds />

      {/* Floating orbs */}
      <FloatingOrbs />

      {/* Top text section */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        style={{
          position: 'relative',
          zIndex: 10,
          textAlign: 'center',
          paddingTop: 'clamp(28px, 5vh, 56px)',
          paddingLeft: '20px',
          paddingRight: '20px',
        }}
      >
        {/* Small label */}
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.3em' }}
          animate={{ opacity: 1, letterSpacing: '0.4em' }}
          transition={{ duration: 1.2, delay: 0.5 }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(9px, 1vw, 12px)',
            color: 'rgba(57,221,242,0.75)',
            letterSpacing: '0.4em',
            marginBottom: '12px',
            textTransform: 'uppercase',
          }}
        >
          ✦ A Message From Earth ✦
        </motion.p>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(18px, 3.5vw, 48px)',
            fontWeight: 900,
            color: '#F8F7FF',
            letterSpacing: 'clamp(0.05em, 0.5vw, 0.15em)',
            lineHeight: 1.1,
            marginBottom: '8px',
            textShadow: '0 0 40px rgba(140,77,255,0.5), 0 0 80px rgba(57,221,242,0.2)',
          }}
        >
          HELLO, FELLOW
          <br />
          <span style={{
            background: 'linear-gradient(90deg, #39DDF2, #8C4DFF, #C6A7FF)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            GALAXY EXPLORER
          </span>
        </motion.h1>

        {/* Name */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(12px, 1.6vw, 20px)',
            color: 'rgba(198,167,255,0.9)',
            letterSpacing: '0.3em',
            marginBottom: '14px',
            textShadow: '0 0 20px rgba(198,167,255,0.4)',
          }}
        >
          I AM <span style={{ color: '#F8F7FF' }}>RIYA SINGH</span>
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(12px, 1.1vw, 15px)',
            color: 'rgba(248,247,255,0.6)',
            lineHeight: 1.7,
            maxWidth: '480px',
            margin: '0 auto',
          }}
        >
          An AI/ML Engineer &amp; Full-Stack Developer building
          <br />
          intelligent solutions for real-world problems.
        </motion.p>
      </motion.div>

      {/* Middle: Earth + Astronaut */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.4 }}
        style={{
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          flex: 1,
          justifyContent: 'flex-end',
          zIndex: 10,
          width: '100%',
        }}
      >
        {/* Earth */}
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
          style={{
            position: 'absolute',
            bottom: 'clamp(-100px, -15vw, -140px)',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 'clamp(280px, 55vw, 620px)',
            height: 'clamp(280px, 55vw, 620px)',
          }}
        >
          <EarthSVG />
        </motion.div>

        {/* Astronaut */}
        <motion.div
          animate={{ y: [0, -16, 0], rotate: [0, 1.5, -1.5, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            position: 'relative',
            zIndex: 20,
            width: 'clamp(140px, 24vw, 260px)',
            marginBottom: 'clamp(70px, 11vw, 130px)',
            cursor: 'pointer',
          }}
          onClick={handleLaptopClick}
          title="Click the laptop to enter the galaxy!"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleLaptopClick(); }}
          aria-label="Click astronaut's laptop to explore the portfolio"
        >
          <AstronautSVG laptopGlow={laptopGlow} onLaptopClick={handleLaptopClick} />

          {/* Click hint text */}
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5], y: [0, -5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            style={{
              position: 'absolute',
              bottom: '-32px',
              left: '50%',
              transform: 'translateX(-50%)',
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(8px, 0.9vw, 11px)',
              color: 'rgba(57,221,242,0.9)',
              letterSpacing: '0.2em',
              whiteSpace: 'nowrap',
              textShadow: '0 0 12px rgba(57,221,242,0.7)',
            }}
          >
            ▼ CLICK TO EXPLORE ▼
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Bottom controls */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        style={{
          position: 'relative',
          zIndex: 20,
          display: 'flex',
          gap: '14px',
          paddingBottom: 'clamp(16px, 3vh, 32px)',
          alignItems: 'center',
          flexWrap: 'wrap',
          justifyContent: 'center',
          paddingLeft: '20px',
          paddingRight: '20px',
        }}
      >
        <button
          onClick={handleLaptopClick}
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(9px, 1vw, 12px)',
            color: '#F8F7FF',
            background: 'linear-gradient(135deg, rgba(140,77,255,0.5), rgba(57,221,242,0.3))',
            border: '1px solid rgba(140,77,255,0.5)',
            borderRadius: '50px',
            padding: '10px 28px',
            cursor: 'pointer',
            letterSpacing: '0.15em',
            transition: 'all 0.3s',
            backdropFilter: 'blur(8px)',
            boxShadow: '0 0 20px rgba(140,77,255,0.2)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'linear-gradient(135deg, rgba(140,77,255,0.8), rgba(57,221,242,0.5))';
            e.currentTarget.style.boxShadow = '0 0 30px rgba(140,77,255,0.5)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'linear-gradient(135deg, rgba(140,77,255,0.5), rgba(57,221,242,0.3))';
            e.currentTarget.style.boxShadow = '0 0 20px rgba(140,77,255,0.2)';
          }}
        >
          ✦ Enter Galaxy
        </button>

        <a
          href="/Riya%20Singh%20Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(9px, 1vw, 12px)',
            color: 'rgba(198,167,255,0.8)',
            background: 'transparent',
            border: '1px solid rgba(198,167,255,0.3)',
            borderRadius: '50px',
            padding: '10px 24px',
            cursor: 'pointer',
            letterSpacing: '0.15em',
            textDecoration: 'none',
            transition: 'all 0.3s',
            backdropFilter: 'blur(4px)',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = 'rgba(198,167,255,0.7)';
            e.currentTarget.style.color = '#C6A7FF';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = 'rgba(198,167,255,0.3)';
            e.currentTarget.style.color = 'rgba(198,167,255,0.8)';
          }}
        >
          Resume ↗
        </a>
      </motion.div>

      {/* Laptop click zoom overlay */}
      <AnimatePresence>
        {transitioning && (
          <motion.div
            initial={{ scale: 0, opacity: 0, borderRadius: '50%' }}
            animate={{ scale: 50, opacity: 1, borderRadius: '0%' }}
            transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
            style={{
              position: 'fixed',
              zIndex: 100,
              width: '80px',
              height: '80px',
              background: 'radial-gradient(circle, #39DDF2, #8C4DFF, #17052F)',
              left: '50%',
              top: '50%',
              marginLeft: '-40px',
              marginTop: '-40px',
              pointerEvents: 'none',
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default LandingPage;
