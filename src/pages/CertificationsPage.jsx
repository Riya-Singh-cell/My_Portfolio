import { motion } from 'framer-motion';
import PlanetPage, { StaggerContainer, FadeItem } from '../components/PlanetPage';

const CERTIFICATIONS = [
  {
    id: 1,
    name: 'Code for Connection Hackathon',
    issuer: 'Coding Club, SRM University AP',
    date: '14 February 2026',
    color: '#FFD54F',
    icon: '🏆',
    credentialUrl: '/certificates/image1.png',
  },
  {
    id: 2,
    name: 'INFINITUS Hackathon Participation',
    issuer: 'Student Council, SRM University AP',
    date: '25–26 February 2026',
    color: '#80DEEA',
    icon: '💻',
    credentialUrl: '/certificates/image2.jpeg',
  },
  {
    id: 3,
    name: 'CODE4HER Mini Hackathon',
    issuer: 'Google Developer Groups, SRM University AP',
    date: '13 March 2026',
    color: '#90CAF9',
    icon: '👩‍💻',
    credentialUrl: '/certificates/image3.png',
  },
  {
    id: 4,
    name: 'ACM India Research Opportunities',
    issuer: 'ACM Student Chapter, SRM University AP',
    date: '21 February 2026',
    color: '#CE93D8',
    icon: '🔬',
    credentialUrl: '/certificates/image4.jpeg',
  },
  {
    id: 5,
    name: 'ACM Student Chapter Inauguration',
    issuer: 'ACM Student Chapter, SRM University AP',
    date: '21 February 2026',
    color: '#F48FB1',
    icon: '🎓',
    credentialUrl: '/certificates/image5.png',
  },
  {
    id: 6,
    name: 'Cyber Crime Awareness Appreciation',
    issuer: 'Delhi Public School Amaravati',
    date: '2023',
    color: '#A5D6A7',
    icon: '🛡️',
    credentialUrl: '/certificates/image6.jpeg',
  },
  {
    id: 7,
    name: 'AI/ML Internship',
    issuer: 'Labmentix Pvt. Ltd.',
    date: '15 June – 15 September 2025',
    color: '#FF8A65',
    icon: '🧪',
    credentialUrl: '/certificates/image7.png',
  },
  {
    id: 8,
    name: 'Poem Recitation Competition',
    issuer: 'SRM University AP',
    date: '9 November 2025',
    color: '#CE93D8',
    icon: '🎤',
    credentialUrl: '/certificates/image8.png',
  },
  {
    id: 9,
    name: 'Dynamic Programming Camp',
    issuer: 'AlgoUniversity',
    date: '2026',
    color: '#80DEEA',
    icon: '🧩',
    credentialUrl: '/certificates/image9.jpeg',
  },
];

const CertCard = ({ cert, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
    whileHover={{ y: -6, scale: 1.02 }}
    style={{
      background: 'linear-gradient(145deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))',
      border: `1px solid ${cert.color}28`,
      borderRadius: '20px',
      padding: 'clamp(18px, 2vw, 26px)',
      position: 'relative',
      overflow: 'hidden',
      transition: 'box-shadow 0.3s',
      cursor: 'default',
    }}
    onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 0 25px ${cert.color}20`; }}
    onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; }}
  >
    {/* Decorative corner glow */}
    <div style={{
      position: 'absolute',
      top: 0, right: 0,
      width: '80px',
      height: '80px',
      background: `radial-gradient(circle at 100% 0%, ${cert.color}22, transparent 70%)`,
      pointerEvents: 'none',
    }} />
    {/* Top accent line */}
    <div style={{
      position: 'absolute',
      top: 0, left: 0, right: 0,
      height: '2px',
      background: `linear-gradient(90deg, ${cert.color}70, transparent)`,
    }} />

    {/* Certificate seal decoration */}
    <div style={{
      position: 'absolute',
      bottom: '16px',
      right: '16px',
      width: '36px',
      height: '36px',
      borderRadius: '50%',
      border: `2px solid ${cert.color}30`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '14px',
      color: `${cert.color}50`,
      fontFamily: 'var(--font-display)',
    }}>
      ✦
    </div>

    {/* Icon */}
    <div style={{
      width: '54px',
      height: '54px',
      borderRadius: '14px',
      background: `${cert.color}15`,
      border: `1px solid ${cert.color}40`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '26px',
      marginBottom: '18px',
      boxShadow: `0 0 18px ${cert.color}20`,
    }}>
      {cert.icon}
    </div>

    <h3 style={{
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(12px, 1.1vw, 15px)',
      color: cert.color,
      marginBottom: '10px',
      lineHeight: 1.4,
      letterSpacing: '0.03em',
    }}>
      {cert.name}
    </h3>

    <p style={{
      fontSize: 'clamp(12px, 0.9vw, 13px)',
      color: 'rgba(198,167,255,0.6)',
      marginBottom: '10px',
      lineHeight: 1.5,
    }}>
      {cert.issuer}
    </p>

    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{
        fontFamily: 'var(--font-display)',
        fontSize: '11px',
        color: `${cert.color}90`,
        letterSpacing: '0.1em',
        background: `${cert.color}10`,
        padding: '3px 10px',
        borderRadius: '10px',
      }}>
        {cert.date}
      </span>

      {cert.credentialUrl ? (
        <a
          href={cert.credentialUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '11px',
            color: cert.color,
            textDecoration: 'none',
            letterSpacing: '0.08em',
          }}
        >
          View Certificate ↗
        </a>
      ) : (
        <span style={{
          fontFamily: 'var(--font-display)',
          fontSize: '11px',
          color: 'rgba(198,167,255,0.3)',
          letterSpacing: '0.08em',
        }}>
          Credential pending
        </span>
      )}
    </div>
  </motion.div>
);

const CertificationsPage = ({ onBack }) => (
  <PlanetPage
    onBack={onBack}
    accentColor="#F48FB1"
    title="📜 Planet Certifications"
    subtitle="Knowledge Acquired"
  >
    <StaggerContainer delay={0.2}>
      <FadeItem>
        <p style={{
          textAlign: 'center',
          fontSize: 'clamp(13px, 1.1vw, 15px)',
          color: 'rgba(248,247,255,0.6)',
          marginBottom: '40px',
          lineHeight: 1.8,
          maxWidth: '580px',
          margin: '0 auto 44px',
        }}>
          Formal recognitions of continuous learning — each one a step further into the frontier of knowledge.
        </p>
      </FadeItem>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(240px, 28vw, 300px), 1fr))',
        gap: '18px',
        marginBottom: '32px',
      }}>
        {CERTIFICATIONS.map((cert, i) => (
          <CertCard key={cert.id} cert={cert} index={i} />
        ))}
      </div>

      <FadeItem>
        <div style={{
          textAlign: 'center',
          padding: '24px',
          border: '1px dashed rgba(244,143,177,0.2)',
          borderRadius: '16px',
          color: 'rgba(198,167,255,0.4)',
          fontSize: '13px',
          lineHeight: 1.7,
        }}>
          <p>🛸 More certifications are in progress. This section will be updated as new credentials are earned.</p>
          <p style={{ marginTop: '8px', fontSize: '12px' }}>
            Credential verification links will be added once available.
          </p>
        </div>
      </FadeItem>
    </StaggerContainer>
  </PlanetPage>
);

export default CertificationsPage;
