import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PlanetPage, { StaggerContainer, FadeItem, TechBadge } from '../components/PlanetPage';

const PROJECTS = [
  {
    id: 'bulkhead',
    name: 'Bulkhead',
    tagline: 'AI Agent Security & MCP Governance Platform',
    icon: '🛡️',
    color: '#80CBC4',
    description:
      'A centralized security and governance platform for AI agents and MCP-based systems, providing agent authentication, least-privilege tool access, trusted upstream registration, and secure gateway enforcement.',
    tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'MCP', 'OPA/Rego', 'SQLAlchemy', 'Prometheus'],
    features: [
      'Agent authentication and least-privilege tool access',
      'Four information-flow labels—PUBLIC, PRIVATE, UNTRUSTED, and SENSITIVE—to govern data across agent sessions',
      'Server-bound manifest verification with quarantine, administrator approval, revocation, and emergency-disable workflows',
      'Approval workflows and hash-chained audit logs for security decisions and administrative actions',
    ],
    github: 'https://github.com/Riya-Singh-cell/bulkhead',
    demo: null,
  },
  {
    id: 'gradientharbor',
    name: 'GradientHarbor',
    tagline: 'AI-Driven Business Intelligence & DataPilot MCP',
    icon: '📊',
    color: '#4FC3F7',
    description:
      'A full-stack business intelligence platform that turns uploaded CSV datasets into actionable insights with data profiling, quality assessment, anomaly detection, transformations, and AI-assisted analytics. Its DataPilot MCP integration exposes 11 analytical tools so compatible AI assistants can explore datasets and return evidence-grounded insights.',
    tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'MCP Python SDK', 'Pandas', 'SQLite', 'SQL'],
    features: [
      'CSV ingestion, dataset profiling, and data quality assessment',
      'Anomaly detection, date-filtered analytics, and SQL queries',
      'Missing-value imputation, calculated columns, and bulk transformations',
      '11 MCP analytical tools for structured AI interaction',
      'Versioned datasets with up to 100 undo/redo actions',
      'CSV export of transformed datasets',
    ],
    github: 'https://github.com/Riya-Singh-cell/data-pilot-mcp',
    demo: 'https://data-pilot-mcp.vercel.app/',
  },
  {
    id: 'modelwatch',
    name: 'ModelWatch',
    tagline: 'ML Model Monitoring & Drift Detection',
    icon: '📡',
    color: '#80DEEA',
    description:
      'A full-stack machine learning monitoring platform for tracking model performance and detecting shifts between reference and incoming data. Combines statistical drift tests, model evaluation, Evidently analysis, and MLflow experiment tracking in an interactive dashboard.',
    tech: ['Python', 'FastAPI', 'React', 'Scikit-learn', 'Evidently', 'MLflow', 'KS Test', 'PSI'],
    features: [
      'Monitor Accuracy, Precision, Recall, F1-Score, and ROC-AUC',
      'Detect feature distribution drift with Kolmogorov-Smirnov tests and PSI',
      'Evaluate models with Scikit-learn and analyze drift with Evidently',
      'Track experiments and model metrics with MLflow',
      'Dashboard for reviewing model health and monitoring results',
    ],
    github: 'https://github.com/Riya-Singh-cell/ModelWatch',
    demo: 'https://model-watch-gamma.vercel.app/',
  },
  {
    id: 'wandermind',
    name: 'WanderMind',
    tagline: 'AI-Powered Multi-Agent Travel Planner',
    icon: '✈️',
    color: '#FFCC80',
    description:
      'An intelligent travel planning system that uses specialized AI agents to generate personalized itineraries with routes, weather, flights, restaurants, attractions, and events.',
    tech: ['Python', 'FastAPI', 'React', 'LangChain', 'Gemini', 'AI Agents'],
    features: [
      'Specialized agents for coordinated trip planning',
      'Personalized itineraries and route planning',
      'Weather, flight, restaurant, and attraction insights',
      'Event discovery and day-by-day recommendations',
    ],
    github: 'https://github.com/Riya-Singh-cell/WanderMind',
    demo: null,
  },
  {
    id: 'realtimechat',
    name: 'RealTimeChatSystem',
    tagline: 'Real-Time Communication Platform',
    icon: '💬',
    color: '#90CAF9',
    description:
      'A real-time chat application focused on instant message exchange, client-server communication, and concurrent user interactions.',
    tech: ['Java', 'Socket Programming', 'Multithreading', 'MongoDB'],
    features: [
      'Instant client-server messaging',
      'Concurrent user and session handling',
      'Multithreaded communication',
      'Persistent chat data with MongoDB',
    ],
    github: 'https://github.com/Riya-Singh-cell/RealTimeChatSystem',
    demo: null,
  },
  {
    id: 'prepwithgenie',
    name: 'PrepWithGenie',
    tagline: 'AI-Powered Interview Preparation Platform',
    icon: '🎯',
    color: '#CE93D8',
    description:
      'An intelligent interview preparation platform that helps users practice technical interviews, generate learning material, and prepare through AI-assisted interactions.',
    tech: ['Python', 'Generative AI', 'LLMs', 'NLP'],
    features: [
      'AI-assisted technical interview practice',
      'Personalized learning material generation',
      'Conversational interview interactions',
      'LLM and NLP powered preparation workflows',
    ],
    github: 'https://github.com/Riya-Singh-cell/prepwithgenie',
    demo: null,
  },
  {
    id: 'facereid',
    name: 'Face Re-ID Platform',
    tagline: 'Face Re-Identification System',
    icon: '🪪',
    color: '#B39DDB',
    description:
      'A computer vision platform focused on identifying and matching individuals across different images and video frames using facial representations and similarity matching.',
    tech: ['Python', 'Computer Vision', 'Deep Learning', 'OpenCV'],
    features: [
      'Facial representation extraction',
      'Cross-image identity matching',
      'Similarity-based re-identification',
      'OpenCV and deep learning workflows',
    ],
    github: 'https://github.com/Riya-Singh-cell/face-reid-platform',
    demo: null,
  },
  {
    id: 'medibridge',
    name: 'MediBridge AI',
    tagline: 'Intelligent Healthcare Platform',
    icon: '🏥',
    color: '#A5D6A7',
    description:
      'An AI-powered healthcare platform integrating medical document intelligence and RAG-based information retrieval to help users access relevant medical information through an interactive experience.',
    tech: ['Python', 'RAG', 'FAISS', 'Sentence Transformers', 'Streamlit'],
    features: [
      'Medical document intelligence',
      'RAG-based information retrieval',
      'FAISS semantic search',
      'Sentence Transformer embeddings',
      'Interactive Streamlit experience',
    ],
    github: 'https://github.com/Riya-Singh-cell/MediBridge-AI',
    demo: null,
  },
];

// ─── Project Modal ─────────────────────────────────────────────────────────
const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(4,1,15,0.88)',
          zIndex: 200,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          backdropFilter: 'blur(8px)',
          overflowY: 'auto',
        }}
      >
        <motion.div
          initial={{ scale: 0.88, opacity: 0, y: 30 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          onClick={(e) => e.stopPropagation()}
          style={{
            background: 'linear-gradient(145deg, #0A0520, #080D2B)',
            border: `1px solid ${project.color}40`,
            borderRadius: '24px',
            padding: 'clamp(24px, 3vw, 40px)',
            maxWidth: '680px',
            width: '100%',
            position: 'relative',
            boxShadow: `0 0 60px ${project.color}20, 0 20px 60px rgba(0,0,0,0.5)`,
          }}
        >
          {/* Top accent bar */}
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0,
            height: '3px',
            background: `linear-gradient(90deg, transparent, ${project.color}, transparent)`,
            borderRadius: '24px 24px 0 0',
          }} />

          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close modal"
            style={{
              position: 'absolute',
              top: '20px',
              right: '20px',
              background: 'rgba(255,255,255,0.08)',
              border: '1px solid rgba(255,255,255,0.15)',
              borderRadius: '50%',
              width: '34px',
              height: '34px',
              cursor: 'pointer',
              color: 'rgba(248,247,255,0.7)',
              fontSize: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            ×
          </button>

          {/* Header */}
          <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', marginBottom: '20px' }}>
            <div style={{ fontSize: '36px' }}>{project.icon}</div>
            <div>
              <h2 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(18px, 2vw, 26px)',
                color: project.color,
                marginBottom: '5px',
                letterSpacing: '0.05em',
              }}>
                {project.name}
              </h2>
              <p style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(10px, 0.9vw, 12px)',
                color: 'rgba(198,167,255,0.6)',
                letterSpacing: '0.1em',
              }}>
                {project.tagline}
              </p>
            </div>
          </div>

          {/* Description */}
          <p style={{
            fontSize: 'clamp(13px, 1.1vw, 15px)',
            color: 'rgba(248,247,255,0.8)',
            lineHeight: 1.8,
            marginBottom: '24px',
          }}>
            {project.description}
          </p>

          {/* Key features */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '12px',
              color: project.color,
              letterSpacing: '0.15em',
              marginBottom: '12px',
            }}>
              ✦ KEY FEATURES
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {project.features.map((f) => (
                <li key={f} style={{
                  display: 'flex',
                  gap: '10px',
                  fontSize: 'clamp(12px, 1vw, 14px)',
                  color: 'rgba(248,247,255,0.72)',
                  lineHeight: 1.6,
                }}>
                  <span style={{ color: project.color, flexShrink: 0 }}>▸</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Tech stack */}
          <div style={{ marginBottom: '28px' }}>
            <h3 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '12px',
              color: project.color,
              letterSpacing: '0.15em',
              marginBottom: '10px',
            }}>
              🛠 TECH STACK
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {project.tech.map((t) => (
                <TechBadge key={t} name={t} color={project.color} />
              ))}
            </div>
          </div>

          {/* Links */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: 'var(--font-display)',
                fontSize: '12px',
                color: project.color,
                background: `${project.color}15`,
                border: `1px solid ${project.color}50`,
                borderRadius: '50px',
                padding: '10px 24px',
                textDecoration: 'none',
                letterSpacing: '0.1em',
                transition: 'all 0.25s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = `${project.color}30`; }}
              onMouseLeave={e => { e.currentTarget.style.background = `${project.color}15`; }}
            >
              🐙 GitHub →
            </a>
            {project.demo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontFamily: 'var(--font-display)',
                  fontSize: '12px',
                  color: '#39DDF2',
                  background: 'rgba(57,221,242,0.1)',
                  border: '1px solid rgba(57,221,242,0.4)',
                  borderRadius: '50px',
                  padding: '10px 24px',
                  textDecoration: 'none',
                  letterSpacing: '0.1em',
                  transition: 'all 0.25s',
                }}
              >
                🌐 Live Demo →
              </a>
            ) : (
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '11px',
                color: 'rgba(198,167,255,0.3)',
                display: 'flex',
                alignItems: 'center',
                padding: '10px 20px',
                border: '1px dashed rgba(198,167,255,0.15)',
                borderRadius: '50px',
                letterSpacing: '0.08em',
              }}>
                Demo — coming soon
              </span>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// ─── Project Card ──────────────────────────────────────────────────────────
const ProjectCard = ({ project, onView }) => (
  <motion.div
    whileHover={{ y: -8, scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    transition={{ duration: 0.25 }}
    style={{
      background: 'rgba(255,255,255,0.025)',
      border: `1px solid ${project.color}28`,
      borderRadius: '20px',
      padding: '26px',
      display: 'flex',
      flexDirection: 'column',
      gap: '14px',
      cursor: 'pointer',
      position: 'relative',
      overflow: 'hidden',
      transition: 'box-shadow 0.3s',
    }}
    onClick={() => onView(project)}
    tabIndex={0}
    role="button"
    aria-label={`View ${project.name} details`}
    onKeyDown={(e) => { if (e.key === 'Enter') onView(project); }}
    onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 0 30px ${project.color}20`; }}
    onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; }}
  >
    {/* Background accent glow */}
    <div style={{
      position: 'absolute',
      top: '-30%',
      right: '-20%',
      width: '65%',
      height: '90%',
      background: `radial-gradient(ellipse, ${project.color}08 0%, transparent 70%)`,
      pointerEvents: 'none',
    }} />
    {/* Top accent line */}
    <div style={{
      position: 'absolute',
      top: 0, left: 0, right: 0,
      height: '2px',
      background: `linear-gradient(90deg, ${project.color}80, transparent)`,
    }} />

    <div style={{ fontSize: '30px' }}>{project.icon}</div>

    <div>
      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(14px, 1.3vw, 17px)',
        color: project.color,
        marginBottom: '5px',
        letterSpacing: '0.05em',
      }}>
        {project.name}
      </h3>
      <p style={{
        fontSize: 'clamp(10px, 0.9vw, 12px)',
        color: 'rgba(198,167,255,0.6)',
        letterSpacing: '0.08em',
        marginBottom: '12px',
        fontFamily: 'var(--font-display)',
      }}>
        {project.tagline}
      </p>
      <p style={{
        fontSize: 'clamp(12px, 1vw, 14px)',
        color: 'rgba(248,247,255,0.7)',
        lineHeight: 1.7,
        display: '-webkit-box',
        WebkitLineClamp: 3,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
      }}>
        {project.description}
      </p>
    </div>

    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
      {project.tech.slice(0, 4).map(t => <TechBadge key={t} name={t} color={project.color} />)}
      {project.tech.length > 4 && (
        <span style={{
          fontSize: '12px',
          color: 'rgba(198,167,255,0.5)',
          padding: '4px 8px',
          alignSelf: 'center',
          fontFamily: 'var(--font-body)',
        }}>
          +{project.tech.length - 4} more
        </span>
      )}
    </div>

    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 'auto',
      paddingTop: '8px',
      borderTop: `1px solid ${project.color}18`,
    }}>
      <span style={{
        fontFamily: 'var(--font-display)',
        fontSize: '11px',
        color: project.color,
        letterSpacing: '0.1em',
      }}>
        View Details →
      </span>
      <span style={{ fontSize: '14px', opacity: 0.5 }}>🐙</span>
    </div>
  </motion.div>
);

// ─── Creations Page ────────────────────────────────────────────────────────
const CreationsPage = ({ onBack }) => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <PlanetPage
        onBack={onBack}
        accentColor="#FF8A65"
        title="🚀 Planet Creations"
        subtitle="Worlds I Have Built"
      >
        <StaggerContainer delay={0.3}>
          <FadeItem>
            <p style={{
              textAlign: 'center',
              fontSize: 'clamp(13px, 1.1vw, 15px)',
              color: 'rgba(248,247,255,0.6)',
              marginBottom: '40px',
              lineHeight: 1.8,
              maxWidth: '600px',
              margin: '0 auto 40px',
            }}>
              Each project is a small universe — built with intention, powered by AI,
              and designed to solve real problems. Click any project to explore it.
            </p>
          </FadeItem>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(260px, 30vw, 320px), 1fr))',
            gap: '22px',
          }}>
            {PROJECTS.map((project) => (
              <FadeItem key={project.id}>
                <ProjectCard project={project} onView={setSelectedProject} />
              </FadeItem>
            ))}
          </div>
        </StaggerContainer>
      </PlanetPage>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
};

export default CreationsPage;
