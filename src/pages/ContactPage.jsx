import { useState } from 'react';
import { motion } from 'framer-motion';
import PlanetPage, { StaggerContainer, FadeItem } from '../components/PlanetPage';

const LINKS = [
  {
    id: 'email',
    icon: '✉️',
    label: 'Email',
    value: 'riya160305@gmail.com',
    href: 'mailto:riya160305@gmail.com',
    color: '#B39DDB',
    desc: 'Preferred for professional enquiries',
  },
  {
    id: 'linkedin',
    icon: '💼',
    label: 'LinkedIn',
    value: 'linkedin.com/in/riya-singh',
    href: 'https://linkedin.com/in/riya-singh',
    color: '#4FC3F7',
    desc: 'Connect professionally',
  },
  {
    id: 'github',
    icon: '🐙',
    label: 'GitHub',
    value: 'github.com/Riya-Singh-cell',
    href: 'https://github.com/Riya-Singh-cell',
    color: '#CE93D8',
    desc: 'Explore my open-source work',
  },
  {
    id: 'resume',
    icon: '📄',
    label: 'Resume',
    value: 'Download PDF',
    href: '/Riya%20Singh%20Resume.pdf',
    color: '#A5D6A7',
    desc: 'Full professional profile',
    download: true,
  },
];

const ContactCard = ({ link }) => (
  <motion.a
    href={link.href}
    target={link.download ? '_blank' : '_blank'}
    rel="noopener noreferrer"
    download={link.download}
    whileHover={{ y: -6, scale: 1.02 }}
    whileTap={{ scale: 0.97 }}
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      background: `${link.color}08`,
      border: `1px solid ${link.color}30`,
      borderRadius: '18px',
      padding: '20px 24px',
      textDecoration: 'none',
      cursor: 'pointer',
      position: 'relative',
      overflow: 'hidden',
      transition: 'box-shadow 0.3s',
    }}
    onMouseEnter={e => { e.currentTarget.style.boxShadow = `0 0 25px ${link.color}20`; e.currentTarget.style.borderColor = `${link.color}60`; }}
    onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = `${link.color}30`; }}
  >
    {/* Background shimmer */}
    <div style={{
      position: 'absolute',
      top: 0, right: 0,
      width: '100px',
      height: '100%',
      background: `linear-gradient(90deg, transparent, ${link.color}06)`,
      pointerEvents: 'none',
    }} />

    <div style={{
      width: '48px',
      height: '48px',
      borderRadius: '14px',
      background: `${link.color}18`,
      border: `1px solid ${link.color}40`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '22px',
      flexShrink: 0,
      boxShadow: `0 0 15px ${link.color}20`,
    }}>
      {link.icon}
    </div>

    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(10px, 0.9vw, 12px)',
        color: 'rgba(198,167,255,0.5)',
        letterSpacing: '0.15em',
        marginBottom: '3px',
      }}>
        {link.label.toUpperCase()}
      </div>
      <div style={{
        fontFamily: 'var(--font-body)',
        fontSize: 'clamp(12px, 1vw, 14px)',
        color: link.color,
        marginBottom: '3px',
        fontWeight: 500,
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
      }}>
        {link.value}
      </div>
      <div style={{
        fontSize: '11px',
        color: 'rgba(198,167,255,0.4)',
      }}>
        {link.desc}
      </div>
    </div>

    <div style={{
      color: `${link.color}80`,
      fontSize: '18px',
      flexShrink: 0,
    }}>
      ↗
    </div>
  </motion.a>
);

// ─── Contact form ──────────────────────────────────────────────────────────
const ContactForm = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setResult(null);

    const subject = form.subject || `Portfolio message from ${form.name}`;
    const body = `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`;
    const mailto = `mailto:riya160305@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    try {
      const response = await fetch('https://formsubmit.co/ajax/riya160305@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject,
          message: form.message,
          _subject: subject,
          _replyto: form.email,
        }),
      });
      const data = await response.json();
      if (!response.ok || String(data.success) !== 'true') {
        throw new Error(data.message || `HTTP ${response.status}`);
      }

      const activation = /activ/i.test(data.message || '')
        ? ' Check the FormSubmit activation email sent to riya160305@gmail.com and confirm once.'
        : '';
      setResult({ message: `Message sent successfully.${activation}` });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setResult({
        message: 'Could not send the message automatically. Please use your email app instead.',
        mailto,
      });
    } finally {
      setSending(false);
    }
  };

  const inputStyle = {
    width: '100%',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(179,157,219,0.3)',
    borderRadius: '10px',
    padding: '12px 16px',
    color: 'var(--white)',
    fontFamily: 'var(--font-body)',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.25s',
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '14px' }}>
        <div>
          <label style={{
            fontFamily: 'var(--font-display)',
            fontSize: '10px',
            color: 'rgba(198,167,255,0.6)',
            letterSpacing: '0.15em',
            display: 'block',
            marginBottom: '6px',
          }}>NAME</label>
          <input
            type="text"
            required
            placeholder="Your name"
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            style={inputStyle}
            onFocus={e => { e.target.style.borderColor = 'rgba(179,157,219,0.7)'; }}
            onBlur={e => { e.target.style.borderColor = 'rgba(179,157,219,0.3)'; }}
          />
        </div>
        <div>
          <label style={{
            fontFamily: 'var(--font-display)',
            fontSize: '10px',
            color: 'rgba(198,167,255,0.6)',
            letterSpacing: '0.15em',
            display: 'block',
            marginBottom: '6px',
          }}>EMAIL</label>
          <input
            type="email"
            required
            placeholder="your@email.com"
            value={form.email}
            onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
            style={inputStyle}
            onFocus={e => { e.target.style.borderColor = 'rgba(179,157,219,0.7)'; }}
            onBlur={e => { e.target.style.borderColor = 'rgba(179,157,219,0.3)'; }}
          />
        </div>
      </div>
      <div>
        <label style={{
          fontFamily: 'var(--font-display)',
          fontSize: '10px',
          color: 'rgba(198,167,255,0.6)',
          letterSpacing: '0.15em',
          display: 'block',
          marginBottom: '6px',
        }}>SUBJECT</label>
        <input
          type="text"
          placeholder="Opportunity / Collaboration / Just saying hi!"
          value={form.subject}
          onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
          style={inputStyle}
          onFocus={e => { e.target.style.borderColor = 'rgba(179,157,219,0.7)'; }}
          onBlur={e => { e.target.style.borderColor = 'rgba(179,157,219,0.3)'; }}
        />
      </div>
      <div>
        <label style={{
          fontFamily: 'var(--font-display)',
          fontSize: '10px',
          color: 'rgba(198,167,255,0.6)',
          letterSpacing: '0.15em',
          display: 'block',
          marginBottom: '6px',
        }}>MESSAGE</label>
        <textarea
          required
          rows={5}
          placeholder="Hello, I'd love to connect..."
          value={form.message}
          onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
          style={{ ...inputStyle, resize: 'vertical', minHeight: '120px' }}
          onFocus={e => { e.target.style.borderColor = 'rgba(179,157,219,0.7)'; }}
          onBlur={e => { e.target.style.borderColor = 'rgba(179,157,219,0.3)'; }}
        />
      </div>
      <motion.button
        type="submit"
        disabled={sending}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: '12px',
          color: 'var(--white)',
          background: result?.mailto
            ? 'rgba(255,255,255,0.08)'
            : result
            ? 'linear-gradient(135deg, rgba(165,214,167,0.5), rgba(76,175,80,0.4))'
            : 'linear-gradient(135deg, rgba(179,157,219,0.5), rgba(140,77,255,0.4))',
          border: `1px solid ${result && !result.mailto ? 'rgba(165,214,167,0.5)' : 'rgba(179,157,219,0.5)'}`,
          borderRadius: '10px',
          padding: '14px 32px',
          cursor: sending ? 'wait' : 'pointer',
          letterSpacing: '0.12em',
          transition: 'all 0.3s',
          alignSelf: 'flex-start',
        }}
      >
        {sending ? 'Sending…' : '✦ Send Message'}
      </motion.button>
      {result && (
        <p role="status" aria-live="polite" style={{ color: result.mailto ? '#FFD180' : '#A5D6A7', fontSize: '13px' }}>
          {result.message}{' '}
          {result.mailto && <a href={result.mailto} style={{ color: '#4FC3F7' }}>Open email app</a>}
        </p>
      )}
    </form>
  );
};

// ─── Contact page ──────────────────────────────────────────────────────────
const ContactPage = ({ onBack }) => (
  <PlanetPage
    onBack={onBack}
    accentColor="#B39DDB"
    title="📡 Communication Station"
    subtitle="Let's Connect Across Galaxies"
  >
    <StaggerContainer delay={0.2}>
      {/* Quote */}
      <FadeItem>
        <div style={{ textAlign: 'center', marginBottom: '44px' }}>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(14px, 1.3vw, 18px)',
            color: 'rgba(248,247,255,0.7)',
            lineHeight: 1.9,
            fontStyle: 'italic',
            maxWidth: '580px',
            margin: '0 auto',
          }}>
            "Every great journey begins with a connection.<br />
            Let's build something meaningful together."
          </p>
        </div>
      </FadeItem>

      {/* Contact cards */}
      <FadeItem>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(220px, 25vw, 280px), 1fr))',
          gap: '14px',
          marginBottom: '40px',
        }}>
          {LINKS.map((link) => (
            <ContactCard key={link.id} link={link} />
          ))}
        </div>
      </FadeItem>

      {/* Contact form */}
      <FadeItem>
        <div style={{
          background: 'rgba(179,157,219,0.04)',
          border: '1px solid rgba(179,157,219,0.2)',
          borderRadius: '22px',
          padding: 'clamp(20px, 3vw, 36px)',
        }}>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(12px, 1.1vw, 15px)',
            color: '#B39DDB',
            letterSpacing: '0.15em',
            marginBottom: '24px',
          }}>
            ✦ SEND A MESSAGE
          </h3>
          <ContactForm />
        </div>
      </FadeItem>

      {/* Availability badge */}
      <FadeItem>
        <div style={{
          marginTop: '32px',
          display: 'flex',
          justifyContent: 'center',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            background: 'rgba(165,214,167,0.08)',
            border: '1px solid rgba(165,214,167,0.25)',
            borderRadius: '50px',
            padding: '10px 24px',
          }}>
            <div style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#A5D6A7',
              boxShadow: '0 0 10px rgba(165,214,167,0.8)',
              animation: 'pulse 2s infinite',
            }} />
            <span style={{
              fontFamily: 'var(--font-display)',
              fontSize: '11px',
              color: '#A5D6A7',
              letterSpacing: '0.12em',
            }}>
              OPEN TO OPPORTUNITIES
            </span>
          </div>
        </div>
      </FadeItem>
    </StaggerContainer>
  </PlanetPage>
);

export default ContactPage;
