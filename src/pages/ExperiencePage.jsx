import { motion } from 'framer-motion';
import PlanetPage, { StaggerContainer, FadeItem, TechBadge, SectionDivider } from '../components/PlanetPage';

const EXPERIENCES = [
  {
    id: 1,
    role: 'AI/ML Intern',
    org: 'Labmentix',
    duration: 'June 2025 – September 2025',
    type: 'Internship',
    color: '#FF8A65',
    icon: '🧪',
    responsibilities: [
      'Developed and deployed machine learning pipelines for real-world client projects.',
      'Worked on data preprocessing, feature engineering, and model evaluation tasks.',
      'Collaborated with the engineering team to integrate AI models into production systems.',
      'Contributed to research and experimentation with LLM-based solutions.',
    ],
    tech: ['Python', 'Machine Learning', 'FastAPI', 'Data Analysis', 'LLMs'],
  },
  {
    id: 2,
    role: 'McCarthy Lab Associate',
    org: 'Next Tech Lab',
    duration: 'April 2025 – January 2026',
    type: 'Research Lab',
    color: '#80DEEA',
    icon: '🔬',
    responsibilities: [
      'Conducted applied research in AI, machine learning, and emerging technologies within the McCarthy Lab.',
      'Collaborated with peers on building, testing, and presenting technical projects.',
      'Contributed to lab-driven initiatives exploring Generative AI and language model applications.',
      'Participated in knowledge-sharing sessions and technical workshops within the lab.',
    ],
    tech: ['AI Research', 'Generative AI', 'Python', 'LLMs', 'Multi-Agent Systems'],
  },
  {
    id: 3,
    role: 'Webmaster',
    org: 'ACM Student Chapter, SRM University AP',
    duration: '2024 – 2025',
    type: 'Leadership Role',
    color: '#CE93D8',
    icon: '🌐',
    responsibilities: [
      'Managed and maintained the ACM Student Chapter\'s web presence and digital platforms.',
      'Collaborated with the chapter committee to design and update event pages and announcements.',
      'Supported technical workshops and coding events by handling web-related operations.',
      'Helped grow the chapter\'s online community and engagement across the university.',
    ],
    tech: ['Web Development', 'HTML', 'CSS', 'JavaScript', 'Community Management'],
  },
];

const ExperienceCard = ({ exp, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.55, delay: index * 0.15 + 0.3 }}
    style={{
      background: 'rgba(255,255,255,0.025)',
      border: `1px solid ${exp.color}22`,
      borderRadius: '22px',
      padding: 'clamp(20px, 2.5vw, 32px)',
      marginBottom: '24px',
      position: 'relative',
      overflow: 'hidden',
    }}
  >
    {/* Top accent bar */}
    <div style={{
      position: 'absolute',
      top: 0, left: 0, right: 0,
      height: '3px',
      background: `linear-gradient(90deg, ${exp.color}, transparent)`,
    }} />

    {/* Background glow */}
    <div style={{
      position: 'absolute',
      top: '-50px',
      right: '-50px',
      width: '200px',
      height: '200px',
      borderRadius: '50%',
      background: `radial-gradient(circle, ${exp.color}06, transparent 70%)`,
      pointerEvents: 'none',
    }} />

    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      flexWrap: 'wrap',
      gap: '14px',
      marginBottom: '20px',
    }}>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
        <div style={{
          width: '52px',
          height: '52px',
          borderRadius: '14px',
          background: `${exp.color}18`,
          border: `1px solid ${exp.color}40`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '24px',
          flexShrink: 0,
          boxShadow: `0 0 15px ${exp.color}20`,
        }}>
          {exp.icon}
        </div>
        <div>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(14px, 1.4vw, 18px)',
            color: exp.color,
            marginBottom: '4px',
            letterSpacing: '0.04em',
            textShadow: `0 0 15px ${exp.color}40`,
          }}>
            {exp.role}
          </h3>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(13px, 1.1vw, 15px)',
            color: 'rgba(248,247,255,0.85)',
            fontWeight: 600,
            marginBottom: '4px',
          }}>
            {exp.org}
          </p>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(9px, 0.8vw, 11px)',
            color: `${exp.color}80`,
            letterSpacing: '0.08em',
            background: `${exp.color}12`,
            padding: '3px 10px',
            borderRadius: '20px',
          }}>
            {exp.type}
          </span>
        </div>
      </div>

      <div style={{
        background: `${exp.color}10`,
        border: `1px solid ${exp.color}28`,
        borderRadius: '20px',
        padding: '7px 16px',
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(9px, 0.8vw, 11px)',
        color: `${exp.color}cc`,
        letterSpacing: '0.08em',
        whiteSpace: 'nowrap',
        alignSelf: 'flex-start',
      }}>
        🗓 {exp.duration}
      </div>
    </div>

    {/* Responsibilities */}
    <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
      {exp.responsibilities.map((r) => (
        <li key={r} style={{
          display: 'flex',
          gap: '10px',
          fontSize: 'clamp(13px, 1vw, 14px)',
          color: 'rgba(248,247,255,0.75)',
          lineHeight: 1.7,
        }}>
          <span style={{ color: exp.color, flexShrink: 0 }}>▸</span>
          {r}
        </li>
      ))}
    </ul>

    {/* Tech stack */}
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
      {exp.tech.map((t) => <TechBadge key={t} name={t} color={exp.color} />)}
    </div>
  </motion.div>
);

const ExperiencePage = ({ onBack }) => (
  <PlanetPage
    onBack={onBack}
    accentColor="#A5D6A7"
    title="💼 Planet Experience"
    subtitle="Missions Completed"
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
          Professional missions, research expeditions, and leadership roles — each one
          building a stronger foundation for the journey ahead.
        </p>
      </FadeItem>

      {EXPERIENCES.map((exp, i) => (
        <FadeItem key={exp.id}>
          <ExperienceCard exp={exp} index={i} />
        </FadeItem>
      ))}

      <SectionDivider color="#A5D6A7" />

      <FadeItem>
        <div style={{
          textAlign: 'center',
          padding: '20px',
          border: '1px dashed rgba(165,214,167,0.2)',
          borderRadius: '16px',
          color: 'rgba(198,167,255,0.4)',
          fontSize: '13px',
          lineHeight: 1.7,
        }}>
          🚀 Open to exciting opportunities — internships, research collaborations, and full-time roles in AI/ML and software engineering.
        </div>
      </FadeItem>
    </StaggerContainer>
  </PlanetPage>
);

export default ExperiencePage;
