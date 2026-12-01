import { motion } from 'framer-motion';
import PlanetPage, { StaggerContainer, FadeItem, TechBadge, Card, SectionDivider } from '../components/PlanetPage';

const interests = [
  { icon: '🧠', label: 'Artificial Intelligence' },
  { icon: '📊', label: 'Machine Learning' },
  { icon: '🤖', label: 'Generative AI' },
  { icon: '💬', label: 'Large Language Models' },
  { icon: '🔍', label: 'Retrieval-Augmented Generation' },
  { icon: '🌐', label: 'Full-Stack Development' },
  { icon: '☁️', label: 'Cloud Computing' },
];

const learningTopics = [
  'Advanced LLM architectures, fine-tuning, and model optimization',
  'Agentic AI workflows and autonomous AI systems',
  'Advanced RAG techniques and GraphRAG',
  'LLM evaluation, observability, and optimization',
  'Cloud deployment and scalable AI infrastructure',
  'Production-ready AI engineering and MLOps',
];

const AvatarIllustration = () => (
  <svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" width="180" height="198">
    <defs>
      <radialGradient id="avatarBg" cx="50%" cy="50%">
        <stop offset="0%" stopColor="#4FC3F7" stopOpacity="0.2" />
        <stop offset="100%" stopColor="#17052F" stopOpacity="0.8" />
      </radialGradient>
      <radialGradient id="skinGrad" cx="40%" cy="35%">
        <stop offset="0%" stopColor="#FDBCB4" />
        <stop offset="100%" stopColor="#E8A598" />
      </radialGradient>
    </defs>
    {/* Background orbit */}
    <circle cx="100" cy="100" r="92" fill="url(#avatarBg)" stroke="rgba(79,195,247,0.35)" strokeWidth="1.5" />
    <circle cx="100" cy="100" r="82" fill="none" stroke="rgba(79,195,247,0.12)" strokeWidth="1" />

    {/* Body */}
    <ellipse cx="100" cy="178" rx="48" ry="34" fill="rgba(140,77,255,0.5)" />
    <ellipse cx="100" cy="175" rx="38" ry="26" fill="rgba(140,77,255,0.35)" />

    {/* Neck */}
    <rect x="90" y="118" width="20" height="14" rx="4" fill="#FDBCB4" />

    {/* Head */}
    <circle cx="100" cy="90" r="38" fill="url(#skinGrad)" />

    {/* Hair */}
    <ellipse cx="100" cy="60" rx="40" ry="22" fill="#2C1810" />
    <ellipse cx="68" cy="78" rx="11" ry="20" fill="#2C1810" />
    <ellipse cx="132" cy="78" rx="11" ry="20" fill="#2C1810" />
    <ellipse cx="100" cy="56" rx="38" ry="12" fill="#3D2314" />
    {/* Hair highlight */}
    <ellipse cx="85" cy="52" rx="12" ry="5" fill="rgba(80,30,10,0.4)" transform="rotate(-10,85,52)" />

    {/* Eyes */}
    <ellipse cx="86" cy="90" rx="6" ry="7" fill="#1A237E" />
    <ellipse cx="114" cy="90" rx="6" ry="7" fill="#1A237E" />
    <circle cx="88" cy="88" r="2.5" fill="white" />
    <circle cx="116" cy="88" r="2.5" fill="white" />
    <circle cx="89" cy="87" r="1" fill="rgba(255,255,255,0.8)" />
    <circle cx="117" cy="87" r="1" fill="rgba(255,255,255,0.8)" />

    {/* Eyebrows */}
    <path d="M80 81 Q86 78 92 81" stroke="#2C1810" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M108 81 Q114 78 120 81" stroke="#2C1810" strokeWidth="2" fill="none" strokeLinecap="round" />

    {/* Nose */}
    <ellipse cx="100" cy="100" rx="4" ry="3" fill="rgba(200,120,100,0.3)" />

    {/* Smile */}
    <path d="M88 108 Q100 118 112 108" stroke="#C97B84" strokeWidth="2.5" fill="none" strokeLinecap="round" />

    {/* Suit/collar */}
    <ellipse cx="100" cy="132" rx="30" ry="13" fill="rgba(140,77,255,0.6)" />
    <ellipse cx="100" cy="130" rx="22" ry="9" fill="rgba(140,77,255,0.4)" />

    {/* Stars decoration */}
    <text x="22" y="40" fontSize="13" fill="rgba(57,221,242,0.7)">✦</text>
    <text x="162" y="52" fontSize="9" fill="rgba(57,221,242,0.5)">✦</text>
    <text x="28" y="162" fontSize="8" fill="rgba(140,77,255,0.5)">✦</text>
    <text x="167" y="150" fontSize="11" fill="rgba(198,167,255,0.6)">✦</text>
    <text x="140" y="30" fontSize="7" fill="rgba(255,255,255,0.4)">★</text>
  </svg>
);

const OriginPage = ({ onBack }) => (
  <PlanetPage
    onBack={onBack}
    accentColor="#4FC3F7"
    title="🌍 Planet Origin"
    subtitle="Meet the Explorer"
  >
    <StaggerContainer delay={0.3}>
      {/* Intro section */}
      <FadeItem>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'auto 1fr',
          gap: 'clamp(20px, 3vw, 44px)',
          alignItems: 'center',
          marginBottom: '40px',
        }}
          className="origin-intro-grid"
        >
          <div style={{ display: 'flex', justifyContent: 'center', flexShrink: 0 }}>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                background: 'radial-gradient(circle, rgba(79,195,247,0.12), rgba(140,77,255,0.08))',
                borderRadius: '50%',
                padding: '14px',
                border: '1px solid rgba(79,195,247,0.25)',
                boxShadow: '0 0 30px rgba(79,195,247,0.15)',
              }}
            >
              <AvatarIllustration />
            </motion.div>
          </div>

          <div>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(22px, 2.8vw, 36px)',
              color: '#4FC3F7',
              marginBottom: '6px',
              textShadow: '0 0 20px rgba(79,195,247,0.4)',
            }}>
              Riya Singh
            </h2>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(10px, 1vw, 13px)',
              color: 'rgba(198,167,255,0.7)',
              letterSpacing: '0.15em',
              marginBottom: '20px',
            }}>
              AI/ML Engineer · Full-Stack Developer
            </p>
            <p style={{
              fontSize: 'clamp(14px, 1.2vw, 16px)',
              color: 'rgba(248,247,255,0.82)',
              lineHeight: 1.8,
              marginBottom: '16px',
            }}>
              I'm a Computer Science and Engineering student at{' '}
              <strong style={{ color: '#4FC3F7' }}>SRM University AP</strong>,
              with a specialization in Cloud Computing. My passion lies in building
              intelligent, scalable, and practical software that solves real-world problems.
            </p>
            <p style={{
              fontSize: 'clamp(14px, 1.2vw, 16px)',
              color: 'rgba(248,247,255,0.7)',
              lineHeight: 1.8,
            }}>
              From developing ML monitoring pipelines to building full-stack AI platforms,
              I operate at the intersection of research and engineering — always asking{' '}
              <em style={{ color: '#C6A7FF' }}>"What can we build, and how do we build it right?"</em>
            </p>
          </div>
        </div>
      </FadeItem>

      {/* Career objective */}
      <FadeItem>
        <Card accentColor="#4FC3F7" style={{ marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
            <div style={{
              fontSize: '28px',
              flexShrink: 0,
              marginTop: '2px',
            }}>🚀</div>
            <div>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '14px',
                color: '#4FC3F7',
                letterSpacing: '0.15em',
                marginBottom: '12px',
              }}>
                MISSION OBJECTIVE
              </h3>
              <p style={{
                fontSize: 'clamp(14px, 1.1vw, 15px)',
                color: 'rgba(248,247,255,0.78)',
                lineHeight: 1.8,
              }}>
                To contribute to cutting-edge AI and software systems as a full-stack developer
                and machine learning engineer — working on products that are intelligent, impactful,
                and built to last. I aspire to be part of organizations where I can grow,
                collaborate, and build meaningful technology for real people.
              </p>
            </div>
          </div>
        </Card>
      </FadeItem>

      <SectionDivider color="#4FC3F7" />

      <FadeItem>
        <Card accentColor="#4FC3F7" style={{ marginBottom: '24px' }}>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '14px',
            color: '#4FC3F7',
            letterSpacing: '0.15em',
            marginBottom: '14px',
          }}>
            📖 CURRENTLY LEARNING
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '10px' }}>
            {learningTopics.map((topic) => (
              <div key={topic} style={{ display: 'flex', gap: '8px', color: 'rgba(248,247,255,0.72)', fontSize: '13px', lineHeight: 1.6 }}>
                <span style={{ color: '#4FC3F7' }}>▸</span>
                {topic}
              </div>
            ))}
          </div>
        </Card>
      </FadeItem>

      {/* Interests */}
      <FadeItem>
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(12px, 1.1vw, 14px)',
          color: 'rgba(198,167,255,0.75)',
          letterSpacing: '0.2em',
          marginBottom: '20px',
          textAlign: 'center',
        }}>
          ✦ AREAS OF EXPLORATION
        </h3>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          justifyContent: 'center',
          marginBottom: '36px',
        }}>
          {interests.map((item) => (
            <motion.div
              key={item.label}
              whileHover={{ scale: 1.06, y: -4 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(79,195,247,0.07)',
                border: '1px solid rgba(79,195,247,0.25)',
                borderRadius: '50px',
                padding: '10px 20px',
                cursor: 'default',
              }}
            >
              <span style={{ fontSize: '18px' }}>{item.icon}</span>
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(12px, 1vw, 14px)',
                color: 'rgba(248,247,255,0.85)',
                fontWeight: 500,
              }}>
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      </FadeItem>

      {/* Currently exploring */}
      <FadeItem>
        <Card accentColor="#4FC3F7">
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '14px',
            color: '#4FC3F7',
            letterSpacing: '0.15em',
            marginBottom: '16px',
          }}>
            🛸 CURRENTLY EXPLORING
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '14px' }}>
            {[
              { icon: '🔗', text: 'MCP (Model Context Protocol) for AI tool integration' },
              { icon: '🧩', text: 'Multi-agent architectures with LangGraph' },
              { icon: '☁️', text: 'Cloud-native deployment patterns on AWS' },
              { icon: '📐', text: 'Production ML systems and drift detection' },
            ].map((item) => (
              <div key={item.text} style={{
                display: 'flex',
                gap: '10px',
                alignItems: 'flex-start',
                padding: '12px',
                background: 'rgba(79,195,247,0.05)',
                borderRadius: '10px',
                border: '1px solid rgba(79,195,247,0.12)',
              }}>
                <span style={{ fontSize: '18px', flexShrink: 0 }}>{item.icon}</span>
                <span style={{ fontSize: '13px', color: 'rgba(248,247,255,0.75)', lineHeight: 1.6 }}>{item.text}</span>
              </div>
            ))}
          </div>
        </Card>
      </FadeItem>
    </StaggerContainer>
  </PlanetPage>
);

export default OriginPage;
