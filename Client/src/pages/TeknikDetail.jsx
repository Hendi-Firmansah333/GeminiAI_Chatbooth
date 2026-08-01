import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Play, Pause, RotateCcw, Clock, Target, CheckCircle2, ChevronRight, Zap } from 'lucide-react';
import './TeknikDetail.css';

export default function TeknikDetail() {
  const { id } = useParams();
  
  // Pomodoro Timer State
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState('work'); // 'work' or 'break'

  useEffect(() => {
    let interval = null;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(timeLeft => timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      if (mode === 'work') {
        setMode('break');
        setTimeLeft(5 * 60);
      } else {
        setMode('work');
        setTimeLeft(25 * 60);
      }
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, mode]);

  const toggleTimer = () => setIsActive(!isActive);
  
  const resetTimer = () => {
    setIsActive(false);
    setMode('work');
    setTimeLeft(25 * 60);
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  if (id === 'pomodoro') {
    return (
      <div className="teknik-detail-page dashboard animate-fade-in">
        <Link to="/teknik-belajar" className="back-link">
          <ArrowLeft size={18} /> Kembali ke Teknik Belajar
        </Link>

        <header className="detail-hero pomodoro-hero mt-6">
          <div className="hero-content">
            <div className="detail-icon-wrapper">
              <Clock size={40} className="text-white floating-icon" />
            </div>
            <div>
              <h1 className="detail-title">Teknik Pomodoro</h1>
              <p className="detail-subtitle">Siklus 25 menit fokus, 5 menit istirahat. Rahasia anti-lelah untuk produktivitas tak terbatas.</p>
            </div>
          </div>
        </header>

        <div className="detail-grid mt-8">
          {/* Main Content Area */}
          <div className="main-content">
            <div className="glass-panel p-8 timer-section text-center">
              <div className="timer-badge mb-4">
                {mode === 'work' ? (
                  <span className="badge work-badge"><Target size={14} className="inline mr-1" /> Waktu Fokus</span>
                ) : (
                  <span className="badge break-badge"><Coffee size={14} className="inline mr-1" /> Waktu Istirahat</span>
                )}
              </div>
              
              <div className="timer-display">
                {formatTime(timeLeft)}
              </div>
              
              <div className="timer-controls mt-6 flex justify-center gap-4">
                <button 
                  className={`btn-control ${isActive ? 'btn-pause' : 'btn-play'}`}
                  onClick={toggleTimer}
                >
                  {isActive ? <Pause size={24} /> : <Play size={24} />}
                </button>
                <button className="btn-control btn-reset" onClick={resetTimer}>
                  <RotateCcw size={24} />
                </button>
              </div>
              
              <p className="text-muted mt-6 text-sm">
                Klik play untuk memulai sesi. Cobalah untuk tidak mengecek ponsel atau tab lain selama waktu fokus berjalan.
              </p>
            </div>

            <div className="steps-wrapper mt-6">
              <div className="steps-title"><Zap className="mr-2 text-accent" /> Bagaimana Cara Kerjanya?</div>
              <div className="steps-container">
                <div className="step-item">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h4>Pilih Satu Tugas</h4>
                    <p className="text-muted text-sm">Tentukan satu tugas spesifik yang ingin diselesaikan tanpa gangguan.</p>
                  </div>
                </div>
                <div className="step-item">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h4>Nyalakan Timer</h4>
                    <p className="text-muted text-sm">Fokus penuh 100% pada tugas tersebut sampai timer berbunyi.</p>
                  </div>
                </div>
                <div className="step-item">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h4>Istirahat Pendek</h4>
                    <p className="text-muted text-sm">Berdiri, regangkan badan, minum air. Jauhkan mata dari layar.</p>
                  </div>
                </div>
                <div className="step-item">
                  <div className="step-number">4</div>
                  <div className="step-content">
                    <h4>Istirahat Panjang</h4>
                    <p className="text-muted text-sm">Setelah 4 siklus Pomodoro, ambil istirahat 15-30 menit.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Area */}
          <div className="sidebar-content">
            <div className="sidebar-panel">
              <h3>Kenapa Ini Efektif?</h3>
              <ul className="benefits-list">
                <li>
                  <CheckCircle2 size={18} className="text-green-400" />
                  <div>
                    <strong>Mengurangi Prokrasinasi</strong>
                    25 menit terasa sangat ringan dibandingkan "belajar berjam-jam".
                  </div>
                </li>
                <li>
                  <CheckCircle2 size={18} className="text-green-400" />
                  <div>
                    <strong>Mencegah Kelelahan</strong>
                    Istirahat berkala menjaga fungsi kognitif otak tetap optimal.
                  </div>
                </li>
                <li>
                  <CheckCircle2 size={18} className="text-green-400" />
                  <div>
                    <strong>Fokus Laser</strong>
                    Menghilangkan keinginan multitasking karena ada batasan waktu.
                  </div>
                </li>
              </ul>
              
              <div className="pro-tip-box">
                <h4>💡 PRO TIP</h4>
                <p className="text-sm text-gray-300 mt-2 line-height-1.5">
                  Gunakan asisten AI di kanan bawah layar untuk membantu merangkum materi selama 25 menit waktu fokus Anda berjalan!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Placeholder for other techniques
  return (
    <div className="teknik-detail-page dashboard animate-fade-in flex flex-col items-center justify-center">
      <Link to="/teknik-belajar" className="back-link self-start">
        <ArrowLeft size={18} /> Kembali
      </Link>
      <div className="text-center mt-20">
        <Target size={64} className="mx-auto text-muted mb-4 opacity-50" />
        <h2 className="text-2xl font-bold mb-2">Halaman Sedang Dibuat</h2>
        <p className="text-muted">Konten premium untuk teknik ini sedang dalam tahap pengembangan.</p>
      </div>
    </div>
  );
}
