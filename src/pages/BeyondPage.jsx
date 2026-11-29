import { motion } from 'framer-motion';
import PlanetPage, { StaggerContainer, FadeItem, Card, SectionDivider } from '../components/PlanetPage';

const PASSIONS = [
  {
    icon: '🎬',
    title: 'Storytelling & Filmmaking',
    desc: 'I am deeply fascinated by the art of visual storytelling. Films, series, and narratives that blend mythology, emotion, and human complexity captivate me. I see storytelling as one of the most powerful mediums for connection.',
    color: '#FFCC80',
  },
  {
    icon: '🏺',
    title: 'Indian Mythology & the Ramayan Vision',
    desc: 'My long-term creative aspiration: producing a Ramayan web series that blends authentic mythology with contemporary cinematic craft — retelling an ancient story for modern audiences, with depth, beauty, and respect for the original.',
    color: '#FF8A65',
    highlight: true,
  },
  {
    icon: '🤔',
    title: 'Philosophy & Big Questions',
    desc: 'I find myself drawn to questions about consciousness, intelligence, purpose, and the nature of creativity. These questions fuel both my technical and creative work — I build AI systems, but I also wonder what intelligence truly means.',
    color: '#CE93D8',
  },
  {
    icon: '🌱',
    title: 'Learning as a Lifestyle',
    desc: 'Whether it\'s a new paper on LLMs, a technique from cinema, or a concept in philosophy — I approach learning with curiosity and openness. The world rewards generalists who go deep, and that\'s the explorer I aspire to be.',
    color: '#A5D6A7',
  },
  {
    icon: '🛠',
    title: 'Building Meaningful Things',
    desc: 'Beyond technical correctness, I care deeply about whether what I build actually matters. Good software solves real problems, respects users, and creates genuine value. That conviction shapes every project I work on.',
    color: '#80DEEA',
  },
];

const BeyondPage = ({ onBack }) => (
  <PlanetPage
    onBack={onBack}
    accentColor="#FFCC80"
    title="✨ Planet Beyond"
    subtitle="Beyond the Code"
  >
    <StaggerContainer delay={0.3}>
      {/* Opening letter */}
      <FadeItem>
        <div style={{
          textAlign: 'center',
          marginBottom: '48px',
        }}>
          <div style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(14px, 1.3vw, 18px)',
            color: 'rgba(248,247,255,0.72)',
            lineHeight: 1.9,
            fontStyle: 'italic',
            maxWidth: '640px',
            margin: '0 auto',
          }}>
            "I am a developer who thinks in systems, an engineer who believes in beauty,
            and a storyteller who hasn't made the film yet — but will."
          </div>
          <div style={{
            marginTop: '14px',
            fontFamily: 'var(--font-display)',
            fontSize: '12px',
            color: 'rgba(255,204,128,0.6)',
            letterSpacing: '0.15em',
          }}>
            — Riya Singh
          </div>
        </div>
      </FadeItem>

      {/* Passion cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(260px, 30vw, 320px), 1fr))',
        gap: '20px',
        marginBottom: '40px',
      }}>
        {PASSIONS.map((passion, index) => (
          <FadeItem key={passion.title}>
            <motion.div
              whileHover={{ y: -6 }}
              style={{
                background: passion.highlight
                  ? `linear-gradient(145deg, ${passion.color}12, rgba(140,77,255,0.08))`
                  : 'rgba(255,255,255,0.025)',
                border: `1px solid ${passion.color}${passion.highlight ? '50' : '28'}`,
                borderRadius: '20px',
                padding: 'clamp(18px, 2vw, 28px)',
                height: '100%',
                position: 'relative',
                overflow: 'hidden',
                transition: 'box-shadow 0.3s',
              }}
              onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 0 25px ${passion.color}20`; }}
              onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; }}
            >
              {passion.highlight && (
                <div style={{
                  position: 'absolute',
                  top: 0, left: 0, right: 0,
                  height: '3px',
                  background: `linear-gradient(90deg, ${passion.color}, rgba(140,77,255,0.8), transparent)`,
                }} />
              )}
              {passion.highlight && (
                <div style={{
                  position: 'absolute',
                  top: '12px',
                  right: '16px',
                  fontFamily: 'var(--font-display)',
                  fontSize: '9px',
                  color: passion.color,
                  letterSpacing: '0.15em',
                  background: `${passion.color}20`,
                  padding: '3px 10px',
                  borderRadius: '10px',
                }}>
                  DREAM PROJECT
                </div>
              )}

              <div style={{ fontSize: '32px', marginBottom: '14px' }}>{passion.icon}</div>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(13px, 1.2vw, 15px)',
                color: passion.color,
                marginBottom: '12px',
                letterSpacing: '0.03em',
                lineHeight: 1.3,
              }}>
                {passion.title}
              </h3>
              <p style={{
                fontSize: 'clamp(13px, 1vw, 14px)',
                color: 'rgba(248,247,255,0.72)',
                lineHeight: 1.75,
              }}>
                {passion.desc}
              </p>
            </motion.div>
          </FadeItem>
        ))}
      </div>

      <SectionDivider color="#FFCC80" />

      {/* Closing message */}
      <FadeItem>
        <Card accentColor="#FFCC80">
          <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
            <div style={{ fontSize: '36px', flexShrink: 0 }}>🌌</div>
            <div>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(13px, 1.2vw, 15px)',
                color: '#FFCC80',
                letterSpacing: '0.1em',
                marginBottom: '12px',
              }}>
                WHY DOES THIS MATTER IN A PORTFOLIO?
              </h3>
              <p style={{
                fontSize: 'clamp(13px, 1vw, 15px)',
                color: 'rgba(248,247,255,0.72)',
                lineHeight: 1.8,
              }}>
                Because the best engineers are whole humans. The curiosity that drives me
                toward mythology and storytelling is the same curiosity that pushes me to
                understand how language models actually work, or why users behave the way
                they do. I bring my full self to the work — and that makes the work better.
              </p>
            </div>
          </div>
        </Card>
      </FadeItem>
    </StaggerContainer>
  </PlanetPage>
);

export default BeyondPage;
