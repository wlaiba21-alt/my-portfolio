import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFigma, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    }, 1200);
  };

  return (
    <section id="contact" className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-head">
            <span className="section-badge">Contact</span>
            <h2 className="section-title">Let&apos;s Work Together</h2>
            <p className="section-subtitle">
              Have a project, a role, or a collaboration in mind? I&apos;d love to hear from you.
            </p>
          </div>

          <div style={styles.wrapper}>
            {/* Info */}
            <div style={styles.infoContainer}>
              <h3 style={styles.subHeading}>Get In Touch</h3>
              <p style={styles.text}>
                Feel free to reach out for UI/UX opportunities, design collaborations, or just to say hi!
                I&apos;m currently open to new opportunities.
              </p>

              {[
                { icon: <FaMapMarkerAlt />, label: 'Location', value: 'Lahore, Pakistan' },
                { icon: <FaPhoneAlt />,     label: 'Phone',    value: '+92 326 8550158' },
                { icon: <FaEnvelope />,     label: 'Email',    value: 'wlaiba21@gmail.com', href: 'mailto:wlaiba21@gmail.com' },
              ].map((item, i) => (
                <div key={i} style={styles.infoItem}>
                  <div style={styles.icon}>{item.icon}</div>
                  <div>
                    <h4 style={styles.infoTitle}>{item.label}</h4>
                    {item.href ? (
                      <a href={item.href} style={styles.infoLink}>{item.value}</a>
                    ) : (
                      <p style={styles.infoText}>{item.value}</p>
                    )}
                  </div>
                </div>
              ))}

              <div style={styles.socialRow}>
                <a href="https://www.linkedin.com/in/laiba-waheed" target="_blank" rel="noreferrer" style={styles.socialBtn}><FaLinkedin size={20}/></a>
                <a href="https://www.figma.com/" target="_blank" rel="noreferrer" style={styles.socialBtn}><FaFigma size={18}/></a>
                <a href="mailto:wlaiba21@gmail.com" style={styles.socialBtn}><FaEnvelope size={20}/></a>
              </div>
            </div>

            {/* Form */}
            <div className="glass" style={styles.formContainer}>
              {submitted ? (
                <div style={styles.success}>
                  <div style={styles.successIcon}>✅</div>
                  <h3 style={{ color: 'var(--accent-teal)', marginBottom: '10px' }}>Message Sent!</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>Thank you! I&apos;ll get back to you shortly.</p>
                  <button onClick={() => setSubmitted(false)} className="ripple-btn" style={{ ...styles.submitBtn, marginTop: '20px' }}>
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={styles.form}>
                  {[
                    { label: 'Your Name', name: 'name', type: 'text' },
                    { label: 'Your Email', name: 'email', type: 'email' },
                  ].map((field) => (
                    <div key={field.name} style={styles.inputGroup}>
                      <label style={styles.label}>{field.label}</label>
                      <input
                        type={field.type}
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                        style={styles.input}
                        required
                        placeholder={`Enter your ${field.label.toLowerCase()}`}
                      />
                    </div>
                  ))}
                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Your Message</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="5"
                      style={styles.textarea}
                      required
                      placeholder="Tell me about your project or opportunity..."
                    />
                  </div>
                  <button type="submit" className="ripple-btn" style={styles.submitBtn} disabled={loading}>
                    {loading ? 'Sending...' : 'Send Message →'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const styles = {
  wrapper: { display: 'flex', flexWrap: 'wrap', gap: '50px', justifyContent: 'space-between' },
  infoContainer: { flex: '1 1 360px' },
  subHeading: { fontSize: '28px', color: 'var(--text-primary)', marginBottom: '16px', fontWeight: '600' },
  text: { fontSize: '16px', color: 'var(--text-secondary)', marginBottom: '36px', lineHeight: '1.7' },
  infoItem: { display: 'flex', alignItems: 'center', gap: '18px', marginBottom: '28px' },
  icon: {
    width: '50px', height: '50px', borderRadius: '50%',
    background: 'var(--accent-gradient)', color: '#fff',
    display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '20px',
    boxShadow: 'var(--shadow-sm)',
  },
  infoTitle: { fontSize: '16px', color: 'var(--text-primary)', marginBottom: '4px', fontWeight: '600' },
  infoText: { fontSize: '14px', color: 'var(--text-secondary)' },
  infoLink: {
    fontSize: '14px', color: 'var(--text-secondary)', textDecoration: 'none',
    cursor: 'pointer', transition: 'color 0.3s ease',
  },
  socialRow: { display: 'flex', gap: '14px', marginTop: '10px' },
  socialBtn: {
    width: '44px', height: '44px', borderRadius: '50%',
    backgroundColor: 'var(--glass-bg)', border: '1px solid var(--glass-border)',
    color: 'var(--text-primary)', display: 'flex', justifyContent: 'center', alignItems: 'center',
    transition: 'all 0.3s ease',
  },
  formContainer: { flex: '1 1 480px', padding: '40px' },
  form: { display: 'flex', flexDirection: 'column', gap: '22px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '8px' },
  label: { fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' },
  input: {
    padding: '14px 16px', borderRadius: '10px',
    border: '1px solid var(--glass-border)', backgroundColor: 'var(--bg-color)',
    color: 'var(--text-primary)', fontSize: '15px', outline: 'none',
    transition: 'border-color 0.3s ease',
  },
  textarea: {
    padding: '14px 16px', borderRadius: '10px',
    border: '1px solid var(--glass-border)', backgroundColor: 'var(--bg-color)',
    color: 'var(--text-primary)', fontSize: '15px', outline: 'none',
    resize: 'vertical', transition: 'border-color 0.3s ease',
  },
  submitBtn: {
    padding: '15px 32px', backgroundColor: 'var(--accent-blue)', color: '#fff',
    border: 'none', borderRadius: '10px', fontSize: '16px', fontWeight: '600',
    cursor: 'pointer', transition: 'all 0.3s ease',
  },
  success: { textAlign: 'center', padding: '60px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center' },
  successIcon: { fontSize: '50px', marginBottom: '16px' },
};

export default Contact;
