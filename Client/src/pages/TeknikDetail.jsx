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

  if (id === 'feynman') {
    return (
      <div className="teknik-detail-page dashboard animate-fade-in">
        <Link to="/teknik-belajar" className="back-link">
          <ArrowLeft size={18} /> Kembali ke Teknik Belajar
        </Link>

        <header className="detail-hero feynman-hero mt-6">
          <div className="hero-content">
            <div className="detail-icon-wrapper feynman-icon">
              <Target size={40} className="text-white floating-icon" />
            </div>
            <div>
              <h1 className="detail-title">Teknik Feynman</h1>
              <p className="detail-subtitle">Uji pemahaman sejati Anda dengan menjelaskan materi secara sederhana seolah mengajarkannya pada anak kecil.</p>
            </div>
          </div>
        </header>

        <div className="detail-grid mt-8">
          {/* Main Content Area */}
          <div className="main-content">
            <div className="glass-panel p-8 feynman-canvas">
              <h3 className="font-bold text-xl mb-4 flex items-center"><Zap className="mr-2 text-blue-400" /> Kanvas Feynman</h3>
              <p className="text-muted text-sm mb-6 line-height-1.5">
                Tuliskan konsep yang sedang Anda pelajari. Cobalah jelaskan konsep tersebut menggunakan analogi kehidupan sehari-hari tanpa jargon atau bahasa teknis rumit.
              </p>
              
              <input 
                type="text" 
                placeholder="Contoh Topik: Hukum Newton Ke-3, Inflasi Ekonomi, dll."
                className="custom-input mb-4"
              />
              <textarea 
                placeholder="Jelaskan di sini seolah Anda sedang mengajarkan anak usia 12 tahun..." 
                className="custom-textarea"
                rows="7"
              ></textarea>
              
              <div className="flex justify-between items-center mt-4">
                <span className="text-xs text-blue-400 font-medium bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                  Ingat: Jika Anda tidak bisa menjelaskannya secara sederhana, Anda belum memahaminya dengan baik.
                </span>
                <button className="btn btn-primary bg-blue-600 hover:bg-blue-700 border-none">Simpan Penjelasan</button>
              </div>
            </div>

            <div className="steps-wrapper mt-6">
              <div className="steps-title"><Zap className="mr-2 text-blue-400" /> 4 Langkah Teknik Feynman</div>
              <div className="steps-container">
                <div className="step-item feynman-step">
                  <div className="step-number feynman-number">1</div>
                  <div className="step-content">
                    <h4>Pilih Konsep</h4>
                    <p className="text-muted text-sm">Tuliskan nama materi/konsep yang ingin Anda pahami secara mendalam di atas selembar kertas (atau kanvas di atas).</p>
                  </div>
                </div>
                <div className="step-item feynman-step">
                  <div className="step-number feynman-number">2</div>
                  <div className="step-content">
                    <h4>Jelaskan pada Anak Kecil</h4>
                    <p className="text-muted text-sm">Tuliskan penjelasan mengenai konsep tersebut dengan menggunakan bahasa yang sangat sederhana, hindari istilah rumit.</p>
                  </div>
                </div>
                <div className="step-item feynman-step">
                  <div className="step-number feynman-number">3</div>
                  <div className="step-content">
                    <h4>Identifikasi Celah</h4>
                    <p className="text-muted text-sm">Ketahui bagian mana yang Anda kesulitan menjelaskannya, lalu kembali pelajari sumber materi aslinya.</p>
                  </div>
                </div>
                <div className="step-item feynman-step">
                  <div className="step-number feynman-number">4</div>
                  <div className="step-content">
                    <h4>Sederhanakan & Gunakan Analogi</h4>
                    <p className="text-muted text-sm">Saring penjelasan Anda menjadi lebih padat. Gunakan analogi kehidupan nyata untuk mempermudah perumpamaan.</p>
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
                  <CheckCircle2 size={18} className="text-blue-400" />
                  <div>
                    <strong>Membongkar Ilusi Pemahaman</strong>
                    Seringkali kita merasa "paham" hanya karena sudah membaca. Feynman memaksa kita mengujinya secara nyata.
                  </div>
                </li>
                <li>
                  <CheckCircle2 size={18} className="text-blue-400" />
                  <div>
                    <strong>Memori Jangka Panjang</strong>
                    Menghubungkan konsep baru dengan analogi yang sudah dikenal menguatkan sambungan neuron di otak.
                  </div>
                </li>
                <li>
                  <CheckCircle2 size={18} className="text-blue-400" />
                  <div>
                    <strong>Menemukan Titik Lemah</strong>
                    Titik di mana Anda kehabisan kata-kata untuk menjelaskan adalah indikator jelas bagian mana yang harus Anda pelajari lagi.
                  </div>
                </li>
              </ul>
              
              <div className="pro-tip-box" style={{background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.15), rgba(0, 0, 0, 0.3))', borderColor: 'rgba(59, 130, 246, 0.2)'}}>
                <h4 className="text-blue-400">💡 PRO TIP</h4>
                <p className="text-sm text-gray-300 mt-2 line-height-1.5">
                  Anda bisa menyuruh Chatbot AI di kanan bawah untuk: "Berikan saya perumpamaan/analogi kehidupan nyata untuk menjelaskan konsep [Topik Anda]".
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
