import { Link } from 'react-router-dom';
import { BookOpen, Target, Clock, Brain, Coffee, Zap, Layers, RefreshCw, Sparkles, BookMarked, CheckCircle2 } from 'lucide-react';
import './TeknikBelajar.css';

export default function TeknikBelajar() {
  const techniques = [
    {
      id: 'pomodoro',
      title: 'Teknik Pomodoro',
      icon: <Clock size={24} />,
      desc: 'Siklus belajar 25 menit yang diikuti dengan 5 menit istirahat. Menjaga ketajaman fokus dan mencegah kelelahan mental.',
      tags: ['Manajemen Waktu', 'Fokus'],
      color: 'from-red-500 to-rose-600',
      iconBg: 'bg-red-500/20 text-red-500'
    },
    {
      id: 'feynman',
      title: 'Teknik Feynman',
      icon: <Target size={24} />,
      desc: 'Konsep belajar dengan cara mengajarkan atau menjelaskan ulang materi menggunakan bahasa yang sangat sederhana.',
      tags: ['Pemahaman', 'Komunikasi'],
      color: 'from-blue-500 to-indigo-600',
      iconBg: 'bg-blue-500/20 text-blue-500'
    },
    {
      id: 'spaced',
      title: 'Spaced Repetition',
      icon: <RefreshCw size={24} />,
      desc: 'Mengulang materi dalam interval waktu yang semakin lama untuk memindahkan informasi ke memori jangka panjang.',
      tags: ['Memori Jangka Panjang', 'Revisi'],
      color: 'from-emerald-400 to-green-600',
      iconBg: 'bg-emerald-500/20 text-emerald-500'
    },
    {
      id: 'active',
      title: 'Active Recall',
      icon: <Brain size={24} />,
      desc: 'Menguji diri sendiri secara aktif untuk memanggil informasi dari otak, bukan sekadar membaca ulang buku catatan.',
      tags: ['Ujian', 'Retensi'],
      color: 'from-purple-500 to-violet-600',
      iconBg: 'bg-purple-500/20 text-purple-500'
    },
    {
      id: 'sq3r',
      title: 'Metode SQ3R',
      icon: <BookMarked size={24} />,
      desc: 'Survey, Question, Read, Recite, Review. Kerangka kerja komprehensif untuk membaca buku teks secara efektif.',
      tags: ['Membaca', 'Analisis'],
      color: 'from-amber-400 to-orange-500',
      iconBg: 'bg-amber-500/20 text-amber-500'
    },
    {
      id: 'interleaving',
      title: 'Interleaving',
      icon: <Layers size={24} />,
      desc: 'Mencampur berbagai topik atau subjek yang berbeda dalam satu sesi belajar untuk meningkatkan kemampuan pemecahan masalah.',
      tags: ['Variasi Belajar', 'Adaptasi'],
      color: 'from-cyan-400 to-blue-500',
      iconBg: 'bg-cyan-500/20 text-cyan-500'
    }
  ];

  return (
    <div className="teknik-belajar-page dashboard animate-fade-in">
      {/* Hero Section */}
      <header className="page-hero glass-panel">
        <div className="hero-content">
          <div className="hero-icon-wrapper">
            <Sparkles size={32} className="text-accent floating-icon" />
          </div>
          <div>
            <h1 className="hero-title">Teknik Belajar Cerdas</h1>
            <p className="hero-subtitle">Eksplorasi metode berbasis neurosains untuk meningkatkan pemahaman, daya ingat, dan produktivitas Anda secara eksponensial.</p>
          </div>
        </div>
      </header>

      {/* Grid of Techniques */}
      <div className="section-title-wrapper mt-8 mb-6">
        <h2 className="section-title"><Zap className="inline mr-2 text-accent" size={20} /> Metode Terpopuler</h2>
      </div>
      
      <div className="teknik-grid">
        {techniques.map((tech, index) => (
          <Link 
            to={`/teknik-belajar/${tech.id}`} 
            key={tech.id} 
            className="tech-card glass-panel" 
            style={{animationDelay: `${index * 0.1}s`, textDecoration: 'none', display: 'flex'}}
          >
            <div className="tech-card-header">
              <div className={`tech-icon ${tech.iconBg}`}>
                {tech.icon}
              </div>
              <div className="tech-tags">
                {tech.tags.map(tag => (
                  <span key={tag} className="tech-tag">{tag}</span>
                ))}
              </div>
            </div>
            <h3 className="tech-title">{tech.title}</h3>
            <p className="tech-desc">{tech.desc}</p>
            <div className="learn-more-btn mt-auto">
              Pelajari Lebih Lanjut <span className="arrow">→</span>
            </div>
          </Link>
        ))}
      </div>
      
      {/* Power Combo Section */}
      <div className="power-combo-section glass-panel mt-8">
        <div className="combo-header">
          <div className="combo-icon">
            <Brain size={24} />
          </div>
          <div>
            <h3 className="font-bold text-xl">Kombinasi Emas (Power Combo)</h3>
            <p className="text-muted text-sm mt-1">Gabungkan beberapa teknik ini untuk hasil yang luar biasa.</p>
          </div>
        </div>
        
        <div className="combo-cards-wrapper mt-6">
          <div className="combo-card">
            <div className="combo-badge">Sangat Direkomendasikan</div>
            <h4 className="font-bold mb-2">Pomodoro + Active Recall</h4>
            <p className="text-sm text-muted mb-4">Gunakan 25 menit untuk menguji diri sendiri (mengerjakan soal/latihan), lalu 5 menit untuk mengecek jawaban dan istirahat.</p>
            <ul className="combo-benefits">
              <li><CheckCircle2 size={14} className="text-green-400" /> Fokus tinggi tanpa interupsi</li>
              <li><CheckCircle2 size={14} className="text-green-400" /> Evaluasi pemahaman instan</li>
            </ul>
          </div>
          
          <div className="combo-card">
            <h4 className="font-bold mb-2">Feynman + Spaced Repetition</h4>
            <p className="text-sm text-muted mb-4">Tuliskan penjelasan materi dengan bahasa sederhana, lalu baca dan perbaiki penjelasan tersebut pada hari ke-1, ke-3, dan ke-7.</p>
            <ul className="combo-benefits">
              <li><CheckCircle2 size={14} className="text-green-400" /> Mengatasi ilusi kompetensi</li>
              <li><CheckCircle2 size={14} className="text-green-400" /> Memori jangka panjang permanen</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
