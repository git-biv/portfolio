import { useState, useRef } from 'react';
import React from 'react';
import { motion, useInView } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { contactInfo } from '../../data/portfolio';
import { MdEmail, MdSend } from 'react-icons/md';
import { FaWhatsapp, FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';

interface ContactProps {
  isDark: boolean;
}

const iconMap: Record<string, React.ElementType> = {
  MdEmail:     MdEmail     as React.ElementType,
  FaWhatsapp:  FaWhatsapp  as React.ElementType,
  FaGithub:    FaGithub    as React.ElementType,
  FaLinkedin:  FaLinkedin  as React.ElementType,
  FaInstagram: FaInstagram as React.ElementType,
};

const iconColorMap: Record<string, string> = {
  MdEmail:     '#EA4335',
  FaWhatsapp:  '#25D366',
  FaGithub:    '#333333',
  FaLinkedin:  '#0A66C2',
  FaInstagram: '#E1306C',
};

// ─── Ganti 3 nilai ini dengan milik kamu dari emailjs.com ───
const EMAILJS_SERVICE_ID  = 'service_0ijgkuh';
const EMAILJS_TEMPLATE_ID = 'template_kjkszpj';
const EMAILJS_PUBLIC_KEY  = 'rW-W1-nFx2pyObGxz';
// ────────────────────────────────────────────────────────────

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SendStatus = 'idle' | 'sending' | 'success' | 'error';

const Contact: React.FC<ContactProps> = ({ isDark }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  const [form, setForm]       = useState<FormState>({ name: '', email: '', message: '' });
  const [errors, setErrors]   = useState<FormErrors>({});
  const [status, setStatus]   = useState<SendStatus>('idle');

  const glass = {
    background: isDark ? 'rgba(15,23,42,0.6)' : 'rgba(255,255,255,0.65)',
    border: `1px solid ${isDark ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.5)'}`,
    boxShadow: isDark ? '0 8px 32px rgba(0,0,0,0.35)' : '0 8px 32px rgba(0,0,0,0.08)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
  };

  const accentColor = isDark ? '#22c55e' : '#2563eb';

  const validate = (): boolean => {
    const errs: FormErrors = {};
    if (!form.name.trim())
      errs.name = 'Nama wajib diisi.';
    if (!form.email.trim())
      errs.email = 'Email wajib diisi.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = 'Format email tidak valid.';
    if (!form.message.trim())
      errs.message = 'Pesan wajib diisi.';
    else if (form.message.trim().length < 10)
      errs.message = 'Pesan terlalu pendek (min 10 karakter).';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    setStatus('sending');
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name:  form.name,
          from_email: form.email,
          message:    form.message,
          to_email:   'habib662@admin.smk.belajar.id',
        },
        EMAILJS_PUBLIC_KEY
      );

      setStatus('success');
      setForm({ name: '', email: '', message: '' });
      setErrors({});

      setTimeout(() => setStatus('idle'), 4000);
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  const inputStyle = (hasError?: string): React.CSSProperties => ({
    width: '100%',
    padding: '0.8rem 1rem',
    borderRadius: '12px',
    fontSize: '0.9rem',
    background: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)',
    border: `1.5px solid ${hasError
      ? '#ef4444'
      : isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
    color: isDark ? '#f1f5f9' : '#0f172a',
    outline: 'none',
    transition: 'border-color 0.2s',
    fontFamily: 'inherit',
  });

  return (
    <section
      id="contact"
      ref={ref}
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        padding: '6rem 0 4rem',
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1.5rem', width: '100%' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <span style={{
            display: 'inline-block',
            fontSize: '0.78rem',
            fontWeight: 700,
            letterSpacing: '0.12em',
            textTransform: 'uppercase' as const,
            color: accentColor,
            marginBottom: '0.6rem',
          }}>
            — Get In Touch
          </span>
          <h2 style={{
            fontSize: 'clamp(1.9rem, 4vw, 3rem)',
            fontWeight: 800,
            color: isDark ? '#f1f5f9' : '#0f172a',
            letterSpacing: '-0.02em',
            marginBottom: '0.75rem',
          }}>
            Contact Me
          </h2>
          <p style={{
            fontSize: '1rem',
            color: isDark ? '#94a3b8' : '#475569',
            maxWidth: '480px',
            margin: '0 auto',
          }}>
            Ada pertanyaan atau peluang? Jangan ragu untuk menghubungi saya.
          </p>
        </motion.div>

        {/* Two column layout */}
        <div className="contact-grid">

          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            style={{
              ...glass,
              borderRadius: '20px',
              padding: '1.75rem',
              display: 'flex',
              flexDirection: 'column' as const,
              gap: '0.9rem',
            }}
          >
            <h3 style={{
              fontSize: '1.1rem',
              fontWeight: 700,
              color: isDark ? '#f1f5f9' : '#0f172a',
              marginBottom: '0.25rem',
            }}>
              Contact Information
            </h3>
            <p style={{
              fontSize: '0.85rem',
              color: isDark ? '#94a3b8' : '#64748b',
              marginBottom: '0.5rem',
            }}>
              Hubungi saya melalui platform berikut.
            </p>

            {contactInfo.map((item, i) => {
              const Icon = iconMap[item.icon];
              const color = isDark && item.icon === 'FaGithub'
                ? '#e2e8f0'
                : iconColorMap[item.icon];

              return (
                <motion.a
                  key={item.type}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 12 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  transition={{ delay: 0.2 + i * 0.07 }}
                  whileHover={{ x: 5 }}
                  className="cursor-target"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.85rem',
                    padding: '0.7rem 0.85rem',
                    borderRadius: '12px',
                    textDecoration: 'none',
                    background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.02)',
                    border: `1px solid ${isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)'}`,
                    transition: 'all 0.2s ease',
                  }}
                >
                  <span style={{
                    width: 38, height: 38,
                    borderRadius: '10px',
                    background: `${color}18`,
                    border: `1px solid ${color}28`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color, fontSize: '1.1rem', flexShrink: 0,
                  }}>
                    {Icon ? React.createElement(Icon as React.ElementType) : null}
                  </span>
                  <div>
                    <p style={{
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      textTransform: 'uppercase' as const,
                      letterSpacing: '0.06em',
                      color: isDark ? '#64748b' : '#94a3b8',
                      marginBottom: '0.1rem',
                    }}>
                      {item.type}
                    </p>
                    <p style={{
                      fontSize: '0.83rem',
                      color: isDark ? '#cbd5e1' : '#334155',
                      fontWeight: 500,
                    }}>
                      {item.value}
                    </p>
                  </div>
                </motion.a>
              );
            })}
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            style={{
              ...glass,
              borderRadius: '20px',
              padding: '1.75rem',
            }}
          >
            <h3 style={{
              fontSize: '1.1rem',
              fontWeight: 700,
              color: isDark ? '#f1f5f9' : '#0f172a',
              marginBottom: '1.25rem',
            }}>
              Send a Message
            </h3>

            {/* Success state */}
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  textAlign: 'center',
                  padding: '2.5rem 1rem',
                  display: 'flex',
                  flexDirection: 'column' as const,
                  alignItems: 'center',
                  gap: '0.75rem',
                }}
              >
                <span style={{ fontSize: '3rem' }}>✅</span>
                <p style={{
                  fontWeight: 700, fontSize: '1.05rem',
                  color: isDark ? '#f1f5f9' : '#0f172a',
                }}>
                  Pesan terkirim!
                </p>
                <p style={{ fontSize: '0.88rem', color: isDark ? '#94a3b8' : '#64748b' }}>
                  Terima kasih sudah menghubungi saya. Saya akan segera membalas.
                </p>
              </motion.div>
            )}

            {/* Error state */}
            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{
                  textAlign: 'center',
                  padding: '2.5rem 1rem',
                  display: 'flex',
                  flexDirection: 'column' as const,
                  alignItems: 'center',
                  gap: '0.75rem',
                }}
              >
                <span style={{ fontSize: '3rem' }}>❌</span>
                <p style={{
                  fontWeight: 700, fontSize: '1.05rem',
                  color: isDark ? '#f1f5f9' : '#0f172a',
                }}>
                  Gagal mengirim pesan.
                </p>
                <p style={{ fontSize: '0.88rem', color: isDark ? '#94a3b8' : '#64748b' }}>
                  Silakan coba lagi atau hubungi langsung via WhatsApp.
                </p>
              </motion.div>
            )}

            {/* Form */}
            {(status === 'idle' || status === 'sending') && (
              <div style={{ display: 'flex', flexDirection: 'column' as const, gap: '1rem' }}>

                {/* Name */}
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    color: isDark ? '#94a3b8' : '#475569',
                    marginBottom: '0.35rem',
                  }}>
                    Nama *
                  </label>
                  <input
                    type="text"
                    placeholder="Nama kamu"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    style={inputStyle(errors.name)}
                    disabled={status === 'sending'}
                  />
                  {errors.name && (
                    <p style={{ fontSize: '0.78rem', color: '#ef4444', marginTop: '0.25rem' }}>
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    color: isDark ? '#94a3b8' : '#475569',
                    marginBottom: '0.35rem',
                  }}>
                    Email *
                  </label>
                  <input
                    type="email"
                    placeholder="email@kamu.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    style={inputStyle(errors.email)}
                    disabled={status === 'sending'}
                  />
                  {errors.email && (
                    <p style={{ fontSize: '0.78rem', color: '#ef4444', marginTop: '0.25rem' }}>
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    color: isDark ? '#94a3b8' : '#475569',
                    marginBottom: '0.35rem',
                  }}>
                    Pesan *
                  </label>
                  <textarea
                    placeholder="Tulis pesanmu di sini..."
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    style={{ ...inputStyle(errors.message), resize: 'vertical' as const }}
                    disabled={status === 'sending'}
                  />
                  {errors.message && (
                    <p style={{ fontSize: '0.78rem', color: '#ef4444', marginTop: '0.25rem' }}>
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit */}
                <motion.button
                  whileHover={status !== 'sending' ? { scale: 1.02, y: -2 } : {}}
                  whileTap={status !== 'sending' ? { scale: 0.97 } : {}}
                  onClick={handleSubmit}
                  className="cursor-target"
                  disabled={status === 'sending'}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.6rem',
                    padding: '0.85rem 1.5rem',
                    borderRadius: '12px',
                    fontWeight: 700,
                    fontSize: '0.95rem',
                    background: isDark ? '#22c55e' : '#2563eb',
                    color: '#fff',
                    border: 'none',
                    cursor: status === 'sending' ? 'not-allowed' : 'pointer',
                    opacity: status === 'sending' ? 0.7 : 1,
                    boxShadow: `0 4px 18px ${isDark ? 'rgba(34,197,94,0.3)' : 'rgba(37,99,235,0.3)'}`,
                    marginTop: '0.25rem',
                    transition: 'opacity 0.2s',
                  }}
                >
                  <MdSend style={{ fontSize: '1rem' }} />
                  {status === 'sending' ? 'Mengirim...' : 'Send Message'}
                </motion.button>

              </div>
            )}
          </motion.div>
        </div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 0.6 }}
          style={{
            textAlign: 'center',
            marginTop: '2rem',
            fontSize: '0.82rem',
            color: isDark ? '#475569' : '#94a3b8',
          }}
        >
          © {new Date().getFullYear()} Habib Alfiansyah — Built with React & Framer Motion
        </motion.p>
      </div>

      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.3fr;
          gap: 1.5rem;
          align-items: start;
        }
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

export default Contact;