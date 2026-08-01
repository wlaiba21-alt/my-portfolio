import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { Link } from 'react-scroll';

const quickLinks = ['Home', 'About', 'Skills', 'Projects', 'Resume', 'Contact'];

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div className="container" style={styles.inner}>
        {/* Brand */}
        <div style={styles.col}>
          <h2 className="gradient-text" style={styles.logo}>Laiba Waheed</h2>
          <p style={styles.tagline}>Frontend Developer & UI/UX Designer</p>
          <p style={styles.tagline}>Lahore, Pakistan</p>
        </div>

        {/* Quick Links */}
        <div style={styles.col}>
          <h4 style={styles.colTitle}>Quick Links</h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {quickLinks.map((link) => (
              <li key={link}>
                <Link
                  to={link.toLowerCase()}
                  spy smooth duration={500}
                  style={styles.footerLink}
                >
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div style={styles.col}>
          <h4 style={styles.colTitle}>Contact</h4>
          <p style={styles.contactItem}><FaMapMarkerAlt style={styles.cIcon}/> Lahore, Pakistan</p>
          <p style={styles.contactItem}><FaPhoneAlt style={styles.cIcon}/> +92 326 8550158</p>
          <p style={styles.contactItem}><FaEnvelope style={styles.cIcon}/> wlaiba21@gmail.com</p>
          <div style={styles.socials}>
            <a href="https://github.com" target="_blank" rel="noreferrer" style={styles.icon}><FaGithub size={22}/></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={styles.icon}><FaLinkedin size={22}/></a>
            <a href="mailto:wlaiba21@gmail.com" style={styles.icon}><FaEnvelope size={22}/></a>
          </div>
        </div>
      </div>

      <div style={styles.bottom}>
        <p style={styles.copyright}>
          &copy; {new Date().getFullYear()} Laiba Waheed. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: 'var(--bg-secondary)',
    borderTop: '1px solid var(--glass-border)',
    paddingTop: '60px',
  },
  inner: {
    display: 'flex', justifyContent: 'space-between',
    flexWrap: 'wrap', gap: '40px', paddingBottom: '40px',
  },
  col: { flex: '1 1 200px' },
  logo: { fontSize: '26px', fontWeight: '800', marginBottom: '10px', display: 'block' },
  tagline: { color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '4px' },
  colTitle: { fontSize: '16px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '16px' },
  footerLink: { color: 'var(--text-secondary)', fontSize: '14px', cursor: 'pointer', transition: 'color 0.3s ease' },
  contactItem: { color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' },
  cIcon: { color: 'var(--accent-blue)' },
  socials: { display: 'flex', gap: '14px', marginTop: '20px' },
  icon: { color: 'var(--text-secondary)', transition: 'color 0.3s ease' },
  bottom: { borderTop: '1px solid var(--glass-border)', padding: '20px 0', textAlign: 'center' },
  copyright: { color: 'var(--text-secondary)', fontSize: '14px' },
};

export default Footer;
