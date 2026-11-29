import { motion } from 'framer-motion';
import PlanetPage, { StaggerContainer, FadeItem } from '../components/PlanetPage';

const ACHIEVEMENTS = [
  {
    id: 1,
    icon: '🥈',
    title: '2nd Prize — Hackathon',
    org: 'Team Coffee Overflow',
    desc: 'Secured second prize with Team Coffee Overflow at a competitive coding hackathon, demonstrating strong problem-solving and collaborative development skills under time pressure.',
    color: '#FFD54F',
    year: '2024',
    badge: 'Competition',
  },
  {
    id: 2,
    icon: '🌐',
    title: 'Webmaster',
    org: 'ACM Student Chapter, SRM AP',
    desc: 'Served as Webmaster for the ACM Student Chapter at SRM University AP — managing the chapter\'s web presence, maintaining platforms, and contributing to community technical initiatives.',
    color: '#80DEEA',
    year: '2024–2025',
    badge: 'Leadership',
  },
  {
    id: 3,
    icon: '⚡',
    title: 'Technical Event Organizer',
    org: 'SRM University AP',
    desc: 'Organized and co-managed multiple technical events at the university level, including workshops, coding competitions, and seminars that brought together students across departments.',
    color: '#CE93D8',
    year: '2024',
    badge: 'Community',
  },
  {
    id: 4,
    icon: '🚀',
    title: 'ROCS Event Involvement',
    org: 'SRM University AP',
    desc: 'Actively participated in and contributed to ROCS (Research-Oriented Computer Science) events, collaborating on research discussions and practical technology demonstrations.',
    color: '#A5D6A7',
    year: '2024',
    badge: 'Research',
  },
  {
    id: 5,
    icon: '📚',
    title: 'Linked List Bootcamp Organizer',
    org: 'ACM Student Chapter, SRM AP',
    desc: 'Organized and led the Linked List Bootcamp — a structured technical learning initiative designed to help students master data structures and algorithmic thinking through hands-on sessions.',
    color: '#FF8A65',
    year: '2025',
    badge: 'Teaching',
  },
];

const TimelineItem = ({ achievement, index, isLast }) => (
  <motion.div
    initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.55, delay: index * 0.12 + 0.3 }}
    style={{
      display: 'flex',
      gap: '20px',
      alignItems: 'flex-start',
      marginBottom: '8px',
      position: 'relative',
    }}
  >
    {/* Timeline line + dot */}
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      flexShrink: 0,
    }}>
      <motion.div
        whileHover={{ scale: 1.15 }}
        style={{
          width: '52px',
          height: '52px',
          borderRadius: '50%',
          background: `radial-gradient(circle at 35% 35%, ${achievement.color}, ${achievement.color}70)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '22px',
          boxShadow: `0 0 24px ${achievement.color}50`,
          flexShrink: 0,
          border: `2px solid ${achievement.color}60`,
        }}
      >
        {achievement.icon}
      </motion.div>
      {!isLast && (
        <div style={{
          width: '2px',
          height: '44px',
          background: `linear-gradient(180deg, ${achievement.color}70, transparent)`,
          marginTop: '8px',
        }} />
      )}
    </div>

    {/* Content card */}
    <motion.div
      whileHover={{ x: 4 }}
      transition={{ duration: 0.2 }}
      style={{
        background: 'rgba(255,255,255,0.025)',
        border: `1px solid ${achievement.color}22`,
        borderRadius: '16px',
        padding: '20px 24px',
        flex: 1,
        marginBottom: isLast ? 0 : '20px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Left accent */}
      <div style={{
        position: 'absolute',
        top: 0, bottom: 0, left: 0,
        width: '3px',
        background: `linear-gradient(180deg, ${achievement.color}, ${achievement.color}30)`,
        borderRadius: '3px 0 0 3px',
      }} />

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '8px',
        flexWrap: 'wrap',
        gap: '8px',
      }}>
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(13px, 1.2vw, 16px)',
          color: achievement.color,
          letterSpacing: '0.05em',
        }}>
          {achievement.title}
        </h3>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '10px',
            color: achievement.color + 'aa',
            background: achievement.color + '18',
            border: `1px solid ${achievement.color}30`,
            borderRadius: '20px',
            padding: '3px 10px',
            letterSpacing: '0.08em',
            whiteSpace: 'nowrap',
          }}>
            {achievement.badge}
          </span>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '11px',
            color: 'rgba(198,167,255,0.5)',
            letterSpacing: '0.08em',
            background: 'rgba(140,77,255,0.08)',
            padding: '3px 10px',
            borderRadius: '10px',
            whiteSpace: 'nowrap',
          }}>
            {achievement.year}
          </span>
        </div>
      </div>

      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: 'clamp(11px, 0.9vw, 13px)',
        color: achievement.color + 'bb',
        letterSpacing: '0.08em',
        marginBottom: '10px',
      }}>
        {achievement.org}
      </p>
      <p style={{
        fontSize: 'clamp(13px, 1vw, 14px)',
        color: 'rgba(248,247,255,0.75)',
        lineHeight: 1.72,
      }}>
        {achievement.desc}
      </p>
    </motion.div>
  </motion.div>
);

const AchievementsPage = ({ onBack }) => (
  <PlanetPage
    onBack={onBack}
    accentColor="#FFD54F"
    title="🏆 Planet Achievements"
    subtitle="Milestones Across the Galaxy"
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
          A record of missions completed, communities built, and battles won — each one
          a step further in the journey.
        </p>
      </FadeItem>

      {/* Stats row */}
      <FadeItem>
        <div style={{
          display: 'flex',
          gap: '14px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          marginBottom: '44px',
        }}>
          {[
            { value: '5+', label: 'Key Milestones' },
            { value: '2+', label: 'Leadership Roles' },
            { value: '3+', label: 'Events Organized' },
          ].map((stat) => (
            <div key={stat.label} style={{
              background: 'rgba(255,213,79,0.07)',
              border: '1px solid rgba(255,213,79,0.25)',
              borderRadius: '14px',
              padding: '16px 28px',
              textAlign: 'center',
            }}>
              <div style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(22px, 2.5vw, 32px)',
                color: '#FFD54F',
                marginBottom: '5px',
                textShadow: '0 0 15px rgba(255,213,79,0.5)',
              }}>
                {stat.value}
              </div>
              <div style={{
                fontSize: '11px',
                color: 'rgba(198,167,255,0.6)',
                letterSpacing: '0.12em',
                fontFamily: 'var(--font-display)',
              }}>
                {stat.label.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </FadeItem>

      {/* Timeline */}
      <div style={{ maxWidth: '760px', margin: '0 auto' }}>
        {ACHIEVEMENTS.map((achievement, index) => (
          <FadeItem key={achievement.id}>
            <TimelineItem
              achievement={achievement}
              index={index}
              isLast={index === ACHIEVEMENTS.length - 1}
            />
          </FadeItem>
        ))}
      </div>
    </StaggerContainer>
  </PlanetPage>
);

export default AchievementsPage;
