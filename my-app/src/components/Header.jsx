import React, { useState, useEffect } from 'react';

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = ['Beranda', 'Tentang', 'Program', 'Galeri', 'Kontak'];

  return (
    <>
      <header style={{
        background: scrolled 
          ? 'rgba(30, 60, 114, 0.95)'
          : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        color: 'white',
        padding: '1rem 2rem',
        boxShadow: scrolled 
          ? '0 4px 20px rgba(0,0,0,0.2)'
          : '0 4px 15px rgba(0,0,0,0.1)',
        transition: 'all 0.3s ease',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap'
        }}>
          {/* Logo / Brand */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '2rem' }}>🏃‍♂️</span>
            <div>
              <h1 style={{
                fontSize: scrolled ? '1.2rem' : '1.5rem',
                transition: 'all 0.3s ease',
                margin: 0
              }}>
                OSIS SMAN 01 Bunut
              </h1>
              <p style={{
                fontSize: '0.7rem',
                opacity: 0.9,
                margin: 0
              }}>
                Berprestasi, Berkarakter, Berbudaya
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav style={{ display: 'flex', alignItems: 'center' }}>
            <ul style={{
              display: 'flex',
              listStyle: 'none',
              gap: '1.5rem',
              margin: 0,
              padding: 0
            }} className="desktop-menu">
              {menuItems.map((item) => (
                <li key={item}>
                  <a href="#" style={{
                    color: 'white',
                    textDecoration: 'none',
                    fontWeight: '500',
                    padding: '0.5rem 1rem',
                    borderRadius: '8px',
                    transition: 'all 0.3s ease',
                    display: 'inline-block'
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.2)'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>

            {/* Hamburger Button */}
            <button 
              onClick={() => setMenuOpen(!menuOpen)}
              style={{
                display: 'none',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '10px',
                zIndex: 1001
              }}
              className="hamburger-btn"
            >
              <div style={{
                width: '25px',
                height: '3px',
                backgroundColor: 'white',
                margin: '5px 0',
                transition: 'all 0.3s ease',
                transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none'
              }} />
              <div style={{
                width: '25px',
                height: '3px',
                backgroundColor: 'white',
                margin: '5px 0',
                transition: 'all 0.3s ease',
                opacity: menuOpen ? 0 : 1
              }} />
              <div style={{
                width: '25px',
                height: '3px',
                backgroundColor: 'white',
                margin: '5px 0',
                transition: 'all 0.3s ease',
                transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none'
              }} />
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div 
          className="slide-in"
          style={{
            position: 'fixed',
            top: 0,
            right: 0,
            width: '250px',
            height: '100vh',
            backgroundColor: '#1e3c72',
            zIndex: 999,
            padding: '80px 20px 20px',
            boxShadow: '-5px 0 20px rgba(0,0,0,0.3)'
          }}
        >
          <ul style={{
            listStyle: 'none',
            padding: 0
          }}>
            {menuItems.map((item) => (
              <li key={item} style={{ marginBottom: '1rem' }}>
                <a 
                  href="#" 
                  onClick={() => setMenuOpen(false)}
                  style={{
                    color: 'white',
                    textDecoration: 'none',
                    fontSize: '1.2rem',
                    display: 'block',
                    padding: '12px 20px',
                    borderRadius: '10px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
          
          {/* Social Media Icons di Mobile Menu */}
          <div style={{
            position: 'absolute',
            bottom: '30px',
            left: '20px',
            right: '20px'
          }}>
            <p style={{ color: 'white', marginBottom: '10px', fontSize: '0.8rem' }}>FOLLOW KAMI:</p>
            <div style={{ display: 'flex', gap: '15px' }}>
              <span style={{ fontSize: '1.5rem', cursor: 'pointer' }}>📷</span>
              <span style={{ fontSize: '1.5rem', cursor: 'pointer' }}>🐦</span>
              <span style={{ fontSize: '1.5rem', cursor: 'pointer' }}>📘</span>
              <span style={{ fontSize: '1.5rem', cursor: 'pointer' }}>📺</span>
            </div>
          </div>
        </div>
      )}

      {/* CSS for responsive */}
      <style>{`
        @media (max-width: 768px) {
          .desktop-menu {
            display: none !important;
          }
          .hamburger-btn {
            display: block !important;
          }
        }
      `}</style>
    </>
  );
}

export default Header;