import { NavLink } from 'react-router-dom';
import { BookOpen, Clock, Activity, Heart, FileText, BarChart2, Video, Users, Settings, HelpCircle } from 'lucide-react';
import './Sidebar.css';

export default function Sidebar() {
  return (
    <div className="sidebar glass-panel">
      <div className="logo-container">
        <div className="logo-icon"></div>
        <h2>Learnify</h2>
      </div>

      <div className="nav-section">
        <NavLink to="/" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}>
          <div className="nav-icon-box" style={{background: 'var(--accent-color)'}}>
            <BookOpen size={18} />
          </div>
          Beranda
        </NavLink>
      </div>

      <div className="nav-section">
        <span className="nav-label">PELAJARAN</span>
        <NavLink to="/teknik-belajar" className={({isActive}) => `nav-item ${isActive ? 'active' : ''}`}><BookOpen size={18} /> Teknik Belajar</NavLink>
        <a href="#" className="nav-item"><Clock size={18} /> Manajemen Waktu</a>
        <a href="#" className="nav-item"><Activity size={18} /> Produktivitas</a>
        <a href="#" className="nav-item"><Heart size={18} /> Motivasi</a>
        <a href="#" className="nav-item"><FileText size={18} /> Catatan Saya</a>
        <a href="#" className="nav-item"><BarChart2 size={18} /> Progress</a>
      </div>

      <div className="nav-section">
        <span className="nav-label">AKTIVITAS</span>
        <a href="#" className="nav-item"><Video size={18} /> Kelas Saya</a>
        <a href="#" className="nav-item"><FileText size={18} /> Tugas</a>
        <a href="#" className="nav-item"><HelpCircle size={18} /> Kuis & Ujian</a>
        <a href="#" className="nav-item"><FileText size={18} /> Sertifikat</a>
      </div>

      <div className="nav-section">
        <span className="nav-label">LAINNYA</span>
        <a href="#" className="nav-item"><BookOpen size={18} /> Sumber Belajar</a>
        <a href="#" className="nav-item"><Users size={18} /> Komunitas</a>
        <a href="#" className="nav-item"><Settings size={18} /> Pengaturan</a>
        <a href="#" className="nav-item"><HelpCircle size={18} /> Bantuan</a>
      </div>

      <div className="user-profile glass-panel mt-auto">
        <div className="avatar">HF</div>
        <div className="user-info">
          <div className="name">Hendi Firmansah</div>
          <div className="role">Mahasiswa</div>
        </div>
      </div>
    </div>
  );
}
