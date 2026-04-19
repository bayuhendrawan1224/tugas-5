import React from 'react';

function Footer() {
  return (
    <footer style={{
      background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
      color: 'white',
      padding: '2rem',
      marginTop: 'auto'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        textAlign: 'center'
      }}>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '2rem',
          flexWrap: 'wrap',
          marginBottom: '1rem'
        }}>
          <span>📞 (0769) 123456</span>
          <span>✉️ osis@sman01bunut.sch.id</span>
          <span>📍 Jl. Pendidikan No. 1, Bunut</span>
        </div>
        <p>&copy; 2025 OSIS SMAN 01 Bunut - PROGRAM TIDAK DIPUNGUT BIAYA LHO! 💯</p>
      </div>
    </footer>
  );
}

export default Footer;