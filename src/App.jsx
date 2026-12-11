import { useState, lazy, Suspense } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import LandingPage from './components/LandingPage';
import GalaxyMap from './components/GalaxyMap';

// Lazy-load planet pages for better performance
const OriginPage = lazy(() => import('./pages/OriginPage'));
const CreationsPage = lazy(() => import('./pages/CreationsPage'));
const AchievementsPage = lazy(() => import('./pages/AchievementsPage'));
const AcademiaPage = lazy(() => import('./pages/AcademiaPage'));
const TechnologiesPage = lazy(() => import('./pages/TechnologiesPage'));
const ExperiencePage = lazy(() => import('./pages/ExperiencePage'));
const CertificationsPage = lazy(() => import('./pages/CertificationsPage'));
const BeyondPage = lazy(() => import('./pages/BeyondPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

const PLANET_PAGES = {
  origin: OriginPage,
  creations: CreationsPage,
  achievements: AchievementsPage,
  academia: AcademiaPage,
  technologies: TechnologiesPage,
  experience: ExperiencePage,
  certifications: CertificationsPage,
  beyond: BeyondPage,
  contact: ContactPage,
};

// Loading fallback
const PageLoader = () => (
  <div style={{
    position: 'fixed', inset: 0,
    background: '#080D2B',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '16px',
  }}>
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
      style={{
        width: '40px', height: '40px',
        borderRadius: '50%',
        border: '3px solid rgba(140,77,255,0.2)',
        borderTopColor: '#8C4DFF',
      }}
    />
    <p style={{
      fontFamily: 'var(--font-display)',
      fontSize: '12px',
      color: 'rgba(198,167,255,0.5)',
      letterSpacing: '0.2em',
    }}>
      LOADING...
    </p>
  </div>
);

// ─── Quick Portfolio View ──────────────────────────────────────────────────────
const QuickView = ({ onClose }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    style={{
      position: 'fixed', inset: 0,
      background: 'linear-gradient(135deg, #04010F, #080D2B)',
      zIndex: 300,
      overflowY: 'auto',
      padding: '24px',
    }}
  >
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '20px',
          color: '#8C4DFF',
          letterSpacing: '0.08em',
        }}>
          Riya Singh — Portfolio
        </h1>
        <button onClick={onClose} style={{
          background: 'rgba(140,77,255,0.15)',
          border: '1px solid rgba(140,77,255,0.4)',
          borderRadius: '10px',
          color: '#C6A7FF',
          padding: '8px 18px',
          cursor: 'pointer',
          fontFamily: 'var(--font-display)',
          fontSize: '11px',
          letterSpacing: '0.1em',
        }}>
          ✦ Space View
        </button>
      </div>

      {[
        {
          title: 'About',
          content: 'Riya Singh — AI/ML Engineer & Full-Stack Developer. CSE student at SRM University AP (Cloud Computing specialization, graduating Aug 2027). Passionate about Generative AI, LLMs, RAG, and full-stack intelligent systems.',
        },
        {
          title: 'Projects',
          items: ['GradientHarbor — AI Business Intelligence + MCP', 'ModelWatch — ML Monitoring & Drift Detection', 'WanderMind — AI Multi-Agent Travel Planner', 'MediBridge AI — Healthcare RAG Platform', 'RealTimeChatSystem — Real-Time Communication', 'PrepWithGenie — AI Interview Preparation', 'Face Re-ID Platform — Computer Vision'],
        },
        {
          title: 'Experience',
          items: ['Labmentix — AI/ML Intern (Jun–Sep 2025)', 'Next Tech Lab — McCarthy Lab Associate (Apr 2025 – Jan 2026)', 'ACM Student Chapter — Webmaster (2024–2025)'],
        },
        {
          title: 'Education',
          items: ['B.Tech CSE, SRM University AP (Cloud Computing Specialization)', 'Expected Graduation: August 2027'],
        },
        {
          title: 'Tech Stack',
          content: 'Python, JavaScript, TypeScript, React, FastAPI, LangChain, LangGraph, FAISS, RAG, LLMs, TensorFlow, PyTorch, AWS, Docker, MLflow, MongoDB, PostgreSQL',
        },
      ].map((section) => (
        <div key={section.title} style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid rgba(140,77,255,0.2)',
          borderRadius: '14px',
          padding: '20px 24px',
          marginBottom: '16px',
        }}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '13px',
            color: '#8C4DFF',
            letterSpacing: '0.15em',
            marginBottom: '12px',
          }}>{section.title.toUpperCase()}</h2>
          {section.content && (
            <p style={{ fontSize: '14px', color: 'rgba(248,247,255,0.75)', lineHeight: 1.7 }}>
              {section.content}
            </p>
          )}
          {section.items && (
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {section.items.map(item => (
                <li key={item} style={{
                  fontSize: '14px',
                  color: 'rgba(248,247,255,0.75)',
                  display: 'flex',
                  gap: '8px',
                }}>
                  <span style={{ color: '#8C4DFF' }}>▸</span> {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}

      <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', marginTop: '24px' }}>
        <a href="https://github.com/Riya-Singh-cell" target="_blank" rel="noopener noreferrer"
          style={{ color: '#39DDF2', textDecoration: 'none', fontSize: '14px', border: '1px solid rgba(57,221,242,0.3)', padding: '8px 20px', borderRadius: '20px' }}>
          GitHub ↗
        </a>
        <a href="https://linkedin.com/in/riya-singh" target="_blank" rel="noopener noreferrer"
          style={{ color: '#80DEEA', textDecoration: 'none', fontSize: '14px', border: '1px solid rgba(128,222,234,0.3)', padding: '8px 20px', borderRadius: '20px' }}>
          LinkedIn ↗
        </a>
        <a href="/Riya%20Singh%20Resume.pdf" target="_blank" rel="noopener noreferrer"
          style={{ color: '#CE93D8', textDecoration: 'none', fontSize: '14px', border: '1px solid rgba(206,147,216,0.3)', padding: '8px 20px', borderRadius: '20px' }}>
          Resume ↗
        </a>
      </div>
    </div>
  </motion.div>
);

// ─── App ───────────────────────────────────────────────────────────────────────
function App() {
  const [screen, setScreen] = useState('landing'); // 'landing' | 'galaxy' | planet id
  const [showQuickView, setShowQuickView] = useState(false);

  const ActivePlanetPage = PLANET_PAGES[screen];

  return (
    <>
      <AnimatePresence mode="wait">
        {screen === 'landing' && (
          <motion.div key="landing" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <LandingPage onEnter={() => setScreen('galaxy')} />
          </motion.div>
        )}

        {screen === 'galaxy' && (
          <motion.div key="galaxy" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <GalaxyMap
              onPlanetClick={(id) => setScreen(id)}
              onHome={() => setScreen('landing')}
            />
          </motion.div>
        )}

        {ActivePlanetPage && screen !== 'landing' && screen !== 'galaxy' && (
          <motion.div key={screen} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Suspense fallback={<PageLoader />}>
              <ActivePlanetPage onBack={() => setScreen('galaxy')} />
            </Suspense>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Portfolio View toggle — always accessible */}
      {screen !== 'landing' && !showQuickView && (
        <motion.button
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1 }}
          onClick={() => setShowQuickView(true)}
          title="Quick Portfolio View for recruiters"
          style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            zIndex: 60,
            fontFamily: 'var(--font-display)',
            fontSize: '10px',
            color: 'rgba(198,167,255,0.6)',
            background: 'rgba(8,13,43,0.85)',
            border: '1px solid rgba(140,77,255,0.25)',
            borderRadius: '20px',
            padding: '8px 16px',
            cursor: 'pointer',
            letterSpacing: '0.1em',
            backdropFilter: 'blur(8px)',
          }}
        >
          Quick View
        </motion.button>
      )}

      <AnimatePresence>
        {showQuickView && (
          <QuickView onClose={() => setShowQuickView(false)} />
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
