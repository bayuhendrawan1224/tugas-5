import React, { useState } from 'react';

function MainContent() {
  const [nama, setNama] = useState('');
  const [kelas, setKelas] = useState('');
  const [pesan, setPesan] = useState('');
  const [daftarPesan, setDaftarPesan] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (nama.trim() && pesan.trim()) {
      const newPesan = {
        id: Date.now(),
        nama: nama,
        kelas: kelas || 'Tidak disebutkan',
        pesan: pesan,
        waktu: new Date().toLocaleString('id-ID')
      };
      setDaftarPesan([newPesan, ...daftarPesan]);
      setNama('');
      setKelas('');
      setPesan('');
    }
  };

  // Data Jadwal Kegiatan OSIS (seperti Jadwal Lari)
  const jadwalKegiatan = [
    { hari: 'Senin', kegiatan: 'Latihan Kepemimpinan', waktu: '15:00 - 17:00', tempat: 'Aula Utama' },
    { hari: 'Rabu', kegiatan: 'Bakti Sosial', waktu: '14:00 - 16:00', tempat: 'Lapangan Depan' },
    { hari: 'Jumat', kegiatan: 'Pentas Seni (Latihan)', waktu: '15:30 - 17:30', tempat: 'Ruang Kesenian' },
    { hari: 'Sabtu', kegiatan: 'Kompetisi Akademik', waktu: '08:00 - 12:00', tempat: 'Laboratorium' },
  ];

  return (
    <main style={{
      flex: 1,
      padding: '2rem',
      maxWidth: '1200px',
      margin: '0 auto',
      width: '100%'
    }}>
      
      {/* Hero Section - Style seperti Jadwal Lari */}
      <div className="fade-in-up" style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '20px',
        padding: '2rem',
        marginBottom: '2rem',
        textAlign: 'center',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>🏃‍♂️ OSIS SMAN 01 BUNUT 🏃‍♀️</h1>
        <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Program OSIS Tidak Dipungut Biaya Lho! 💯</p>
        
        {/* Social Media Row */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
          marginTop: '1.5rem'
        }}>
          <span style={{
            background: 'rgba(255,255,255,0.2)',
            padding: '0.5rem 1rem',
            borderRadius: '50px',
            fontSize: '0.9rem'
          }}>📷 @osis_sman01bunut</span>
          <span style={{
            background: 'rgba(255,255,255,0.2)',
            padding: '0.5rem 1rem',
            borderRadius: '50px',
            fontSize: '0.9rem'
          }}>🐦 @osis_bunut</span>
          <span style={{
            background: 'rgba(255,255,255,0.2)',
            padding: '0.5rem 1rem',
            borderRadius: '50px',
            fontSize: '0.9rem'
          }}>📘 OSIS SMAN 01 Bunut</span>
          <span style={{
            background: 'rgba(255,255,255,0.2)',
            padding: '0.5rem 1rem',
            borderRadius: '50px',
            fontSize: '0.9rem'
          }}>📺 OSIS Bunut TV</span>
        </div>
      </div>

      {/* Jadwal Kegiatan Section - Seperti Jadwal Lari */}
      <section style={{
        background: 'white',
        borderRadius: '20px',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{
          color: '#667eea',
          marginBottom: '1.5rem',
          fontSize: '1.8rem',
          textAlign: 'center'
        }}>
          📅 JADWAL KEGIATAN OSIS
        </h2>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse'
          }}>
            <thead>
              <tr style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white'
              }}>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Hari</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Kegiatan</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Waktu</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Tempat</th>
              </tr>
            </thead>
            <tbody>
              {jadwalKegiatan.map((item, index) => (
                <tr key={index} style={{
                  borderBottom: '1px solid #eee',
                  backgroundColor: index % 2 === 0 ? '#f8f9fa' : 'white'
                }}>
                  <td style={{ padding: '1rem', fontWeight: 'bold' }}>{item.hari}</td>
                  <td style={{ padding: '1rem' }}>{item.kegiatan}</td>
                  <td style={{ padding: '1rem' }}>⏰ {item.waktu}</td>
                  <td style={{ padding: '1rem' }}>📍 {item.tempat}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <p style={{
          textAlign: 'center',
          marginTop: '1rem',
          color: '#666',
          fontStyle: 'italic'
        }}>
          *Jadwal dapat berubah sesuai kondisi. Pantau terus info terbaru!
        </p>
      </section>

      {/* Form Saran & Masukan */}
      <section style={{
        background: 'white',
        borderRadius: '20px',
        padding: '2rem',
        marginBottom: '2rem',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{
          color: '#667eea',
          marginBottom: '1.5rem',
          fontSize: '1.8rem',
          textAlign: 'center'
        }}>
          💬 SUBMIT SARAN & MASUKAN
        </h2>
        
        <form onSubmit={handleSubmit}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1rem',
            marginBottom: '1rem'
          }}>
            <input
              type="text"
              placeholder="Nama Lengkap *"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              style={{
                padding: '0.75rem',
                border: '2px solid #e0e0e0',
                borderRadius: '10px',
                fontSize: '1rem'
              }}
            />
            <input
              type="text"
              placeholder="Kelas"
              value={kelas}
              onChange={(e) => setKelas(e.target.value)}
              style={{
                padding: '0.75rem',
                border: '2px solid #e0e0e0',
                borderRadius: '10px',
                fontSize: '1rem'
              }}
            />
          </div>
          <textarea
            placeholder="Tulis saran, kritik, atau masukan Anda... *"
            value={pesan}
            onChange={(e) => setPesan(e.target.value)}
            rows="4"
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '2px solid #e0e0e0',
              borderRadius: '10px',
              fontSize: '1rem',
              marginBottom: '1rem'
            }}
          />
          <button 
            type="submit"
            style={{
              width: '100%',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              padding: '0.75rem',
              border: 'none',
              borderRadius: '10px',
              fontSize: '1rem',
              fontWeight: 'bold',
              cursor: 'pointer'
            }}
          >
            ✨ KIRIM SARAN ✨
          </button>
        </form>
      </section>

      {/* Daftar Pesan */}
      <section style={{
        background: 'white',
        borderRadius: '20px',
        padding: '2rem',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{
          color: '#667eea',
          marginBottom: '1rem',
          fontSize: '1.5rem'
        }}>
          📝 SARAN TERBARU ({daftarPesan.length})
        </h2>
        {daftarPesan.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#999', padding: '2rem' }}>
            Belum ada saran. Jadilah yang pertama!
          </p>
        ) : (
          daftarPesan.map((item) => (
            <div key={item.id} style={{
              borderLeft: '4px solid #667eea',
              padding: '1rem',
              marginBottom: '1rem',
              background: '#f8f9fa',
              borderRadius: '10px'
            }}>
              <strong>{item.nama}</strong> <span style={{ color: '#666' }}>({item.kelas})</span>
              <p style={{ marginTop: '0.5rem' }}>{item.pesan}</p>
              <small style={{ color: '#999' }}>{item.waktu}</small>
            </div>
          ))
        )}
      </section>
    </main>
  );
}

export default MainContent;