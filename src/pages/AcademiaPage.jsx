import { motion } from 'framer-motion';
import PlanetPage, { StaggerContainer, FadeItem, TechBadge, Card, SectionDivider } from '../components/PlanetPage';

const COURSEWORK = [
  'Data Structures & Algorithms',
  'Database Management Systems',
  'Operating Systems',
  'Computer Networks',
  'Machine Learning',
  'Cloud Computing',
  'Software Engineering',
  'Discrete Mathematics',
  'Linear Algebra',
];

const AcademiaPage = ({ onBack }) => (
  <PlanetPage
    onBack={onBack}
    accentColor="#CE93D8"
    title="🎓 Planet Academia"
    subtitle="My Learning Orbit"
  >
    <StaggerContainer delay={0.3}>

      {/* University card */}
      <FadeItem>
        <motion.div
          whileHover={{ y: -4 }}
          style={{
            background: 'linear-gradient(135deg, rgba(206,147,216,0.07), rgba(140,77,255,0.04))',
            border: '1px solid rgba(206,147,216,0.3)',
            borderRadius: '22px',
            padding: 'clamp(24px, 3vw, 40px)',
            marginBottom: '28px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Background orbit art */}
          <div style={{
            position: 'absolute',
            right: '-60px',
            top: '-60px',
            width: '240px',
            height: '240px',
            borderRadius: '50%',
            border: '1px solid rgba(206,147,216,0.1)',
            pointerEvents: 'none',
          }} />
          <div style={{
            position: 'absolute',
            right: '-20px',
            top: '-20px',
            width: '160px',
            height: '160px',
            borderRadius: '50%',
            border: '1px solid rgba(206,147,216,0.08)',
            pointerEvents: 'none',
          }} />
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0,
            height: '3px',
            background: 'linear-gradient(90deg, #CE93D8, transparent)',
          }} />

          <div style={{ display: 'flex', gap: '18px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '16px',
              background: 'rgba(206,147,216,0.15)',
              border: '1px solid rgba(206,147,216,0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '30px',
              flexShrink: 0,
              boxShadow: '0 0 20px rgba(206,147,216,0.2)',
            }}>
              🏛️
            </div>
            <div style={{ flex: 1, minWidth: '200px' }}>
              <h2 style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(16px, 2vw, 24px)',
                color: '#CE93D8',
                marginBottom: '6px',
                letterSpacing: '0.03em',
                textShadow: '0 0 20px rgba(206,147,216,0.4)',
              }}>
                SRM University AP
              </h2>
              <p style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(11px, 1vw, 14px)',
                color: 'rgba(198,167,255,0.75)',
                letterSpacing: '0.12em',
                marginBottom: '6px',
              }}>
                B.Tech — Computer Science & Engineering
              </p>
              <p style={{
                fontSize: '13px',
                color: 'rgba(198,167,255,0.5)',
                letterSpacing: '0.1em',
                marginBottom: '20px',
                fontFamily: 'var(--font-display)',
              }}>
                Specialization: Cloud Computing
              </p>

              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                {[
                  { label: 'Duration', value: '2023–2027' },
                  { label: 'Expected Graduation', value: 'Aug 2027' },
                  { label: 'CGPA', value: '9.23 / 10' },
                  { label: 'Location', value: 'Andhra Pradesh, India' },
                ].map((item) => (
                  <div key={item.label} style={{
                    background: 'rgba(206,147,216,0.1)',
                    border: '1px solid rgba(206,147,216,0.25)',
                    borderRadius: '12px',
                    padding: '10px 18px',
                    textAlign: 'center',
                  }}>
                    <div style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'clamp(14px, 1.4vw, 18px)',
                      color: '#CE93D8',
                      marginBottom: '4px',
                    }}>
                      {item.value}
                    </div>
                    <div style={{
                      fontSize: '10px',
                      color: 'rgba(198,167,255,0.5)',
                      letterSpacing: '0.1em',
                      fontFamily: 'var(--font-display)',
                    }}>
                      {item.label.toUpperCase()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </FadeItem>

      {/* School education */}
      <FadeItem>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '14px',
          marginTop: '24px',
        }}>
          {[
            { level: 'Class XII', board: 'CBSE · 2023', score: '93.4%', school: 'Ambuja Vidya Niketan, Upparwahi' },
            { level: 'Class X', board: 'CBSE · 2021', score: '99%', school: 'Ambuja Vidya Niketan, Upparwahi' },
          ].map((item) => (
            <Card key={item.level} accentColor="#CE93D8">
              <div style={{ fontSize: '11px', color: 'rgba(198,167,255,0.55)', letterSpacing: '0.12em', marginBottom: '8px' }}>{item.board}</div>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '16px', color: '#CE93D8', marginBottom: '6px' }}>{item.level}</h3>
              <div style={{ fontSize: '24px', color: '#F4A9FF', fontWeight: 700, marginBottom: '6px' }}>{item.score}</div>
              <p style={{ fontSize: '13px', color: 'rgba(248,247,255,0.65)' }}>{item.school}</p>
            </Card>
          ))}
        </div>
      </FadeItem>

      <SectionDivider color="#CE93D8" />

      {/* Coursework */}
      <FadeItem>
        <Card accentColor="#CE93D8" style={{ marginBottom: '24px' }}>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '14px',
            color: '#CE93D8',
            letterSpacing: '0.15em',
            marginBottom: '18px',
          }}>
            📚 RELEVANT COURSEWORK
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {COURSEWORK.map((course) => (
              <TechBadge key={course} name={course} color="#CE93D8" />
            ))}
          </div>
        </Card>
      </FadeItem>

      {/* Academic highlights */}
      <FadeItem>
        <div>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '14px',
            color: 'rgba(198,167,255,0.75)',
            letterSpacing: '0.2em',
            marginBottom: '18px',
          }}>
            ✦ ACADEMIC HIGHLIGHTS
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '14px',
          }}>
            {[
              { icon: '🤖', title: 'AI & LLM Focus', desc: 'Hands-on work across machine learning, generative AI, RAG, autonomous agents, and production AI systems' },
              { icon: '☁️', title: 'Cloud Specialization', desc: 'Deep specialization in Cloud Computing alongside strong CS fundamentals and system design' },
              { icon: '🤝', title: 'Community Leader', desc: 'ACM Student Chapter Webmaster and technical event organizer across the university' },
              { icon: '💡', title: 'Project-Driven Learning', desc: 'Applied every concept through real-world AI, ML and full-stack engineering projects' },
            ].map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ y: -5, scale: 1.02 }}
                style={{
                  background: 'rgba(206,147,216,0.05)',
                  border: '1px solid rgba(206,147,216,0.18)',
                  borderRadius: '16px',
                  padding: '20px',
                  cursor: 'default',
                }}
              >
                <div style={{ fontSize: '26px', marginBottom: '10px' }}>{item.icon}</div>
                <div style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(12px, 1vw, 14px)',
                  color: '#CE93D8',
                  marginBottom: '7px',
                  letterSpacing: '0.03em',
                }}>
                  {item.title}
                </div>
                <div style={{ fontSize: 'clamp(12px, 0.9vw, 13px)', color: 'rgba(248,247,255,0.6)', lineHeight: 1.65 }}>
                  {item.desc}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </FadeItem>
    </StaggerContainer>
  </PlanetPage>
);

export default AcademiaPage;
