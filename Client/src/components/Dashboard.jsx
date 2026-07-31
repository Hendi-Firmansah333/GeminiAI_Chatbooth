import { Search, Bell, Target, ArrowRight, Clock, Activity, Heart } from 'lucide-react';
import './Dashboard.css';

export default function Dashboard() {
  return (
    <div className="dashboard">
      <div className="header">
        <div className="search-bar glass-panel">
          <Search size={18} className="text-muted" />
          <input type="text" placeholder="Cari materi, tips belajar, atau topik..." />
        </div>
        <div className="notification-icon glass-panel">
          <Bell size={20} />
          <span className="badge">3</span>
        </div>
      </div>

      <div className="hero-banner glass-panel">
        <div className="hero-content">
          <div className="badge-tag">✨ Tips Hari Ini</div>
          <h1 className="hero-title">Belajar Cerdas, Bukan Hanya Belajar Keras</h1>
          <p className="hero-desc">
            Temukan teknik belajar yang tepat untuk meningkatkan pemahaman, fokus, dan hasil belajar Anda.
          </p>
          <button className="btn btn-primary mt-4">
            Mulai Belajar <ArrowRight size={16} />
          </button>
        </div>
        <div className="hero-image">
           {/* Abstract illustration placeholder */}
           <div className="illustration-circle"></div>
        </div>
      </div>

      <div className="section">
        <div className="section-header">
          <h3>Kategori Populer</h3>
          <a href="#" className="see-all">Lihat Semua &rarr;</a>
        </div>
        <div className="categories-grid">
          <div className="category-card glass-panel" style={{borderColor: 'rgba(59, 130, 246, 0.3)'}}>
            <div className="icon-wrapper" style={{color: '#3b82f6', background: 'rgba(59,130,246,0.1)'}}>
              <Target size={24} />
            </div>
            <div>
              <h4>Teknik Belajar</h4>
              <p>12 Materi</p>
            </div>
          </div>
          <div className="category-card glass-panel" style={{borderColor: 'rgba(16, 185, 129, 0.3)'}}>
             <div className="icon-wrapper" style={{color: '#10b981', background: 'rgba(16,185,129,0.1)'}}>
              <Clock size={24} />
            </div>
            <div>
              <h4>Manajemen Waktu</h4>
              <p>8 Materi</p>
            </div>
          </div>
          <div className="category-card glass-panel" style={{borderColor: 'rgba(245, 158, 11, 0.3)'}}>
             <div className="icon-wrapper" style={{color: '#f59e0b', background: 'rgba(245,158,11,0.1)'}}>
              <Activity size={24} />
            </div>
            <div>
              <h4>Produktivitas</h4>
              <p>10 Materi</p>
            </div>
          </div>
          <div className="category-card glass-panel" style={{borderColor: 'rgba(239, 68, 68, 0.3)'}}>
             <div className="icon-wrapper" style={{color: '#ef4444', background: 'rgba(239,68,68,0.1)'}}>
              <Heart size={24} />
            </div>
            <div>
              <h4>Motivasi</h4>
              <p>7 Materi</p>
            </div>
          </div>
        </div>
      </div>

      <div className="section">
         <div className="section-header">
          <h3>Lanjutkan Belajar</h3>
          <a href="#" className="see-all">Lihat Semua &rarr;</a>
        </div>
        <div className="continue-grid">
           {[
             { title: 'Teknik Pomodoro yang Efektif', progress: 75, color: '#6366f1' },
             { title: 'Mind Mapping untuk Pemula', progress: 60, color: '#10b981' },
             { title: 'Meningkatkan Fokus dan Konsentrasi', progress: 40, color: '#f59e0b' },
             { title: 'Cara Membuat Catatan Efektif', progress: 45, color: '#8b5cf6' }
           ].map((item, idx) => (
             <div key={idx} className="progress-card glass-panel">
               <div className="card-img-placeholder"></div>
               <div className="p-4">
                 <h4>{item.title}</h4>
                 <div className="progress-info">
                   <span>{item.progress}%</span>
                   <span className="text-muted">10%</span>
                 </div>
                 <div className="progress-bar-bg">
                   <div className="progress-bar-fill" style={{width: `${item.progress}%`, background: item.color}}></div>
                 </div>
               </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
}
