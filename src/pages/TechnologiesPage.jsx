import { motion } from 'framer-motion';
import PlanetPage, { StaggerContainer, FadeItem } from '../components/PlanetPage';

const TECH_CLUSTERS = [
  {
    id: 'programming',
    label: 'Programming Languages',
    icon: '💻',
    color: '#80DEEA',
    techs: [
      { name: 'Python', icon: '🐍' },
      { name: 'Java', icon: '☕' },
      { name: 'JavaScript', icon: '🟡' },
      { name: 'TypeScript', icon: '🔷' },
      { name: 'SQL', icon: '🗄️' },
    ],
  },
  {
    id: 'aiml',
    label: 'AI / Machine Learning',
    icon: '🧠',
    color: '#FF8A65',
    techs: [
      { name: 'NumPy', icon: '🔢' },
      { name: 'Pandas', icon: '🐼' },
      { name: 'Scikit-learn', icon: '📐' },
      { name: 'TensorFlow', icon: '📺' },
      { name: 'PyTorch', icon: '🔥' },
      { name: 'OpenCV', icon: '👁️' },
      { name: 'Evidently', icon: '📊' },
    ],
  },
  {
    id: 'genai',
    label: 'Generative AI & LLMs',
    icon: '🤖',
    color: '#CE93D8',
    techs: [
      { name: 'LLMs', icon: '💬' },
      { name: 'RAG', icon: '🔍' },
      { name: 'LangChain', icon: '⛓️' },
      { name: 'LangGraph', icon: '🕸️' },
      { name: 'FAISS', icon: '📦' },
      { name: 'Hugging Face', icon: '🤗' },
      { name: 'Sentence Transformers', icon: '📝' },
      { name: 'MCP', icon: '🔌' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Frontend',
    icon: '⚙️',
    color: '#A5D6A7',
    techs: [
      { name: 'FastAPI', icon: '⚡' },
      { name: 'Flask', icon: '🫙' },
      { name: 'React', icon: '⚛️' },
      { name: 'HTML', icon: '🌐' },
      { name: 'CSS', icon: '🎨' },
      { name: 'Streamlit', icon: '📊' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud, DevOps & Tools',
    icon: '☁️',
    color: '#FFD54F',
    techs: [
      { name: 'AWS', icon: '☁️' },
      { name: 'Docker', icon: '🐳' },
      { name: 'Git', icon: '🌿' },
      { name: 'GitHub', icon: '🐙' },
      { name: 'MLflow', icon: '📈' },
      { name: 'PostgreSQL', icon: '🐘' },
      { name: 'MongoDB', icon: '🍃' },
      { name: 'SQLite', icon: '💾' },
    ],
  },
];

const TechChip = ({ name, icon, color }) => (
  <motion.div
    whileHover={{ scale: 1.1, y: -4 }}
    whileTap={{ scale: 0.96 }}
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: '7px',
      background: `${color}10`,
      border: `1px solid ${color}32`,
      borderRadius: '12px',
      padding: '10px 16px',
      cursor: 'default',
      userSelect: 'none',
      transition: 'box-shadow 0.25s',
    }}
    onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 0 15px ${color}30`; }}
    onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; }}
  >
    <span style={{ fontSize: '15px' }}>{icon}</span>
    <span style={{
      fontFamily: 'var(--font-body)',
      fontSize: 'clamp(11px, 0.9vw, 13px)',
      fontWeight: 500,
      color: 'rgba(248,247,255,0.88)',
    }}>{name}</span>
  </motion.div>
);

const TechCluster = ({ cluster, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.55, delay: index * 0.12 + 0.3 }}
    style={{
      background: 'rgba(255,255,255,0.022)',
      border: `1px solid ${cluster.color}20`,
      borderRadius: '20px',
      padding: 'clamp(18px, 2vw, 28px)',
      marginBottom: '18px',
      position: 'relative',
      overflow: 'hidden',
    }}
  >
    {/* Background cluster glow */}
    <div style={{
      position: 'absolute',
      top: 0, right: 0,
      width: '150px',
      height: '150px',
      background: `radial-gradient(circle at 100% 0%, ${cluster.color}08, transparent 70%)`,
      pointerEvents: 'none',
    }} />

    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}>
      <div style={{
        width: '38px',
        height: '38px',
        borderRadius: '10px',
        background: `${cluster.color}18`,
        border: `1px solid ${cluster.color}40`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '18px',
        boxShadow: `0 0 12px ${cluster.color}20`,
      }}>
        {cluster.icon}
      </div>
      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(12px, 1.1vw, 15px)',
        color: cluster.color,
        letterSpacing: '0.08em',
        textShadow: `0 0 10px ${cluster.color}50`,
      }}>
        {cluster.label}
      </h3>
    </div>

    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
      {cluster.techs.map((tech) => (
        <TechChip key={tech.name} name={tech.name} icon={tech.icon} color={cluster.color} />
      ))}
    </div>
  </motion.div>
);

const TechnologiesPage = ({ onBack }) => (
  <PlanetPage
    onBack={onBack}
    accentColor="#80DEEA"
    title="⚙️ Planet Technologies"
    subtitle="My Technical Arsenal"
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
          A collection of tools, frameworks, and technologies I've worked with across
          AI/ML, full-stack development, and cloud engineering.
        </p>
      </FadeItem>

      {TECH_CLUSTERS.map((cluster, index) => (
        <TechCluster key={cluster.id} cluster={cluster} index={index} />
      ))}

      <FadeItem>
        <div style={{
          marginTop: '24px',
          padding: '20px 24px',
          background: 'rgba(128,222,234,0.04)',
          border: '1px solid rgba(128,222,234,0.15)',
          borderRadius: '16px',
          textAlign: 'center',
        }}>
          <p style={{
            fontSize: '13px',
            color: 'rgba(198,167,255,0.5)',
            lineHeight: 1.7,
            fontStyle: 'italic',
          }}>
            🛸 Always learning. This stack evolves as I build, explore, and discover new tools.
          </p>
        </div>
      </FadeItem>
    </StaggerContainer>
  </PlanetPage>
);

export default TechnologiesPage;
