import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { useTheme } from '../../context/ThemeProvider';
import { FaSun, FaMoon, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['Home', 'About', 'Skills', 'Projects', 'Education', 'Experience', 'Certifications', 'Contact'];

  return (
    <nav style={{ ...styles.nav, ...(scrolled ? styles.navScrolled : {}) }}>
      <div className="container" style={styles.navContainer}>
        <div style={styles.logo}>
          <h1 className="gradient-text" style={{ fontSize: '24px', fontWeight: '800' }}>
            LW.
          </h1>
        </div>

        {/* Desktop Menu */}
        <ul className="nav-desktop" style={styles.desktopMenu}>
          {links.map((link) => (
            <li key={link}>
              <Link
                to={link.toLowerCase()}
                spy={true}
                smooth={true}
                offset={-70}
                duration={500}
                style={styles.navLink}
                activeClass="active"
              >
                {link}
              </Link>
            </li>
          ))}
          <li>
            <button onClick={toggleTheme} style={styles.themeBtn}>
              {theme === 'light' ? <FaMoon /> : <FaSun />}
            </button>
          </li>
        </ul>

        {/* Mobile Menu Icon */}
        <div className="nav-mobile-toggle" style={styles.mobileMenuIcon} onClick={() => setNavOpen(!navOpen)}>
          {navOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {navOpen && (
        <div className="glass" style={styles.mobileMenu}>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'center' }}>
            {links.map((link) => (
              <li key={link}>
                <Link
                  to={link.toLowerCase()}
                  spy={true}
                  smooth={true}
                  offset={-70}
                  duration={500}
                  onClick={() => setNavOpen(false)}
                  style={styles.navLink}
                >
                  {link}
                </Link>
              </li>
            ))}
            <li>
              <button onClick={toggleTheme} style={styles.themeBtn}>
                {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: 'var(--nav-height)',
    display: 'flex',
    alignItems: 'center',
    zIndex: 1000,
    transition: 'all 0.3s ease',
    backgroundColor: 'transparent',
  },
  navScrolled: {
    backgroundColor: 'var(--glass-bg)',
    backdropFilter: 'blur(10px)',
    boxShadow: 'var(--shadow-sm)',
  },
  navContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },
  logo: {
    cursor: 'pointer',
  },
  desktopMenu: {
    display: 'flex',
    gap: '30px',
    alignItems: 'center',
  },
  navLink: {
    cursor: 'pointer',
    fontWeight: '500',
    fontSize: '16px',
    transition: 'color 0.3s ease',
  },
  themeBtn: {
    background: 'none',
    border: 'none',
    color: 'var(--text-primary)',
    cursor: 'pointer',
    fontSize: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  mobileMenuIcon: {
    display: 'none',
    cursor: 'pointer',
    color: 'var(--text-primary)',
  },
  mobileMenu: {
    position: 'absolute',
    top: 'var(--nav-height)',
    left: 0,
    width: '100%',
    padding: '20px 0',
  }
};

export default Navbar;
