import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Play, Pause, RotateCcw, Clock, Target, CheckCircle2, ChevronRight, Zap, BookOpen, RefreshCw, Brain } from 'lucide-react';
import './TeknikDetail.css';

export default function TeknikDetail() {
  const { id } = useParams();
  
  // Pomodoro Timer State
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState('work'); // 'work' or 'break'

  // Spaced Repetition Simulation State
  const [spacedDay, setSpacedDay] = useState(0);
  const [spacedRetention, setSpacedRetention] = useState(100);
  const [spacedReviews, setSpacedReviews] = useState(0);

  const simulateDayPass = () => {
    setSpacedDay(prev => prev + 1);
    setSpacedRetention(prev => Math.max(0, Math.floor(prev - (40 / (spacedReviews + 1)))));
  };

  const reviewMaterial = () => {
    setSpacedRetention(100);
    setSpacedReviews(prev => prev + 1);
  };
  
  const resetSpacedSimulation = () => {
    setSpacedDay(0);
    setSpacedRetention(100);
    setSpacedReviews(0);
  };

  // Active Recall Flashcard State
  const [isFlipped, setIsFlipped] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  
  const flashcards = [
    { q: "Apa inti dari metode Active Recall?", a: "Menguji diri sendiri secara aktif untuk memanggil informasi dari memori, bukan pasif membaca ulang teks." },
    { q: "Mengapa membaca catatan berulang kali kurang efektif?", a: "Membaca berulang menciptakan 'ilusi kompetensi'. Otak merasa mengenali materi (familiar), padahal belum tentu bisa memanggilnya saat ujian." },
    { q: "Kapan waktu terbaik melakukan Active Recall?", a: "Setiap selesai mempelajari bab baru (tutup buku & buat ringkasan dari ingatan) dan saat akan menghadapi ujian." }
  ];

  const nextCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCardIndex((prev) => (prev + 1) % flashcards.length);
    }, 150);
  };

  const prevCard = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCardIndex((prev) => (prev === 0 ? flashcards.length - 1 : prev - 1));
    }, 150);
  };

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
              
              <div className="feynman-actions mt-4">
                <div className="feynman-reminder">
                  <strong>Ingat:</strong> Jika Anda tidak bisa menjelaskannya secara sederhana, Anda belum memahaminya dengan baik.
                </div>
                <button className="btn btn-primary btn-save-feynman">
                  <BookOpen size={18} className="mr-2" />
                  Simpan Penjelasan
                </button>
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

  if (id === 'spaced') {
    return (
      <div className="teknik-detail-page dashboard animate-fade-in">
        <Link to="/teknik-belajar" className="back-link">
          <ArrowLeft size={18} /> Kembali ke Teknik Belajar
        </Link>

        <header className="detail-hero spaced-hero mt-6">
          <div className="hero-content">
            <div className="detail-icon-wrapper spaced-icon">
              <RefreshCw size={40} className="text-white floating-icon" />
            </div>
            <div>
              <h1 className="detail-title">Spaced Repetition</h1>
              <p className="detail-subtitle">Lawan "Kurva Lupa" alami otak Anda dengan meninjau ulang materi pada interval waktu yang semakin renggang.</p>
            </div>
          </div>
        </header>

        <div className="detail-grid mt-8">
          <div className="main-content">
            <div className="glass-panel p-8 spaced-simulator">
              <h3 className="font-bold text-xl mb-2 flex items-center"><Zap className="mr-2 text-emerald-400" /> Simulator Kurva Lupa (Ebbinghaus)</h3>
              <p className="text-muted text-sm mb-8 line-height-1.5">
                Coba simulasikan bagaimana ingatan otak Anda bekerja. Biarkan hari berlalu dan lihat ingatan Anda menurun, lalu klik Review untuk memperkuat ingatan secara permanen!
              </p>
              
              <div className="simulation-stats flex justify-between mb-2">
                <span className="font-bold text-lg">Hari ke-{spacedDay}</span>
                <span className="font-bold text-lg text-emerald-400">Total Review: {spacedReviews}x</span>
              </div>
              
              <div className="retention-bar-container mb-2">
                <div 
                  className="retention-bar" 
                  style={{ width: `${spacedRetention}%`, backgroundColor: spacedRetention > 50 ? '#10b981' : spacedRetention > 25 ? '#f59e0b' : '#ef4444' }}
                ></div>
              </div>
              <div className="text-right text-sm font-bold mb-8" style={{ color: spacedRetention > 50 ? '#10b981' : spacedRetention > 25 ? '#f59e0b' : '#ef4444' }}>
                Kekuatan Ingatan: {spacedRetention}%
              </div>
              
              <div className="spaced-actions flex flex-wrap gap-4 justify-center">
                <button className="btn btn-simulate-day" onClick={simulateDayPass}>
                  <ChevronRight size={18} /> Lewati 1 Hari
                </button>
                <button className="btn btn-review-material" onClick={reviewMaterial}>
                  <BookOpen size={18} /> Review Materi Sekarang
                </button>
                <button className="btn btn-reset-spaced" onClick={resetSpacedSimulation}>
                  <RotateCcw size={18} /> Ulang
                </button>
              </div>
            </div>

            <div className="steps-wrapper mt-6">
              <div className="steps-title"><Zap className="mr-2 text-emerald-400" /> Interval Ideal (Metode Wozniak)</div>
              <div className="steps-container">
                <div className="step-item spaced-step">
                  <div className="step-number spaced-number">1</div>
                  <div className="step-content">
                    <h4>Review Pertama</h4>
                    <p className="text-muted text-sm">Lakukan pengulangan 1 hari setelah pertama kali mempelajari materi. (H+1)</p>
                  </div>
                </div>
                <div className="step-item spaced-step">
                  <div className="step-number spaced-number">2</div>
                  <div className="step-content">
                    <h4>Review Kedua</h4>
                    <p className="text-muted text-sm">Lakukan pengulangan 3 hari setelah review pertama. (H+4)</p>
                  </div>
                </div>
                <div className="step-item spaced-step">
                  <div className="step-number spaced-number">3</div>
                  <div className="step-content">
                    <h4>Review Ketiga</h4>
                    <p className="text-muted text-sm">Lakukan pengulangan 7 hari (seminggu) setelah review kedua. (H+11)</p>
                  </div>
                </div>
                <div className="step-item spaced-step">
                  <div className="step-number spaced-number">4</div>
                  <div className="step-content">
                    <h4>Review Keempat</h4>
                    <p className="text-muted text-sm">Lakukan pengulangan sebulan (30 hari) kemudian untuk memori permanen.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="sidebar-content">
            <div className="sidebar-panel">
              <h3>Kenapa Ini Efektif?</h3>
              <ul className="benefits-list">
                <li>
                  <CheckCircle2 size={18} className="text-emerald-400" />
                  <div>
                    <strong>Melawan Lupa Alami</strong>
                    Otak manusia didesain untuk membuang informasi yang jarang dipakai (Kurva Ebbinghaus).
                  </div>
                </li>
                <li>
                  <CheckCircle2 size={18} className="text-emerald-400" />
                  <div>
                    <strong>Hemat Waktu Belajar</strong>
                    Daripada SKS (Sistem Kebut Semalam) 10 jam, lebih baik belajar 1 jam yang diulang 10 kali dalam sebulan.
                  </div>
                </li>
                <li>
                  <CheckCircle2 size={18} className="text-emerald-400" />
                  <div>
                    <strong>Otot Memori Terlatih</strong>
                    Setiap kali Anda me-*review* materi sesaat sebelum Anda melupakannya, jalur saraf ingatan tersebut makin menebal.
                  </div>
                </li>
              </ul>
              
              <div className="pro-tip-box" style={{background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15), rgba(0, 0, 0, 0.3))', borderColor: 'rgba(16, 185, 129, 0.2)'}}>
                <h4 className="text-emerald-400">💡 PRO TIP</h4>
                <p className="text-sm text-gray-300 mt-2 line-height-1.5">
                  Anda bisa memanfaatkan fitur "Buat Jadwal Belajar" di halaman Chatbot untuk secara otomatis membuat jadwal Spaced Repetition untuk materi ujian Anda!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'active') {
    return (
      <div className="teknik-detail-page dashboard animate-fade-in">
        <Link to="/teknik-belajar" className="back-link">
          <ArrowLeft size={18} /> Kembali ke Teknik Belajar
        </Link>

        <header className="detail-hero active-hero mt-6">
          <div className="hero-content">
            <div className="detail-icon-wrapper active-icon">
              <Brain size={40} className="text-white floating-icon" />
            </div>
            <div>
              <h1 className="detail-title">Active Recall</h1>
              <p className="detail-subtitle">Berhenti membaca ulang! Uji otak Anda secara aktif untuk memindahkan informasi dari memori jangka pendek ke jangka panjang.</p>
            </div>
          </div>
        </header>

        <div className="detail-grid mt-8">
          <div className="main-content">
            <div className="glass-panel p-8 active-simulator">
              <h3 className="font-bold text-xl mb-2 flex items-center"><Zap className="mr-2 text-purple-400" /> Flashcard Interaktif</h3>
              <p className="text-muted text-sm mb-6 line-height-1.5">
                Coba praktikkan *Active Recall* sekarang. Baca pertanyaannya, coba jawab dalam hati, lalu klik kartu untuk melihat apakah ingatan Anda akurat!
              </p>
              
              <div className="flashcard-container mb-6" onClick={() => setIsFlipped(!isFlipped)}>
                <div className={`flashcard ${isFlipped ? 'flipped' : ''}`}>
                  <div className="flashcard-front">
                    <span className="flashcard-badge">Pertanyaan {cardIndex + 1}/{flashcards.length}</span>
                    <h4 className="text-2xl font-bold text-center px-6">{flashcards[cardIndex].q}</h4>
                    <p className="text-sm text-purple-300 mt-6 absolute bottom-6"><RotateCcw size={14} className="inline mr-1" /> Klik untuk membalik</p>
                  </div>
                  <div className="flashcard-back">
                    <span className="flashcard-badge answer-badge">Jawaban</span>
                    <p className="text-lg text-center px-6">{flashcards[cardIndex].a}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-center gap-4">
                <button className="btn btn-outline-purple" onClick={prevCard}>Sebelumnya</button>
                <button className="btn btn-primary-purple" onClick={nextCard}>Selanjutnya</button>
              </div>
            </div>

            <div className="steps-wrapper mt-6">
              <div className="steps-title"><Zap className="mr-2 text-purple-400" /> Cara Menerapkan Active Recall</div>
              <div className="steps-container">
                <div className="step-item active-step">
                  <div className="step-number active-number">1</div>
                  <div className="step-content">
                    <h4>Baca & Pahami</h4>
                    <p className="text-muted text-sm">Pelajari materi seperti biasa dari buku atau catatan Anda untuk pertama kalinya.</p>
                  </div>
                </div>
                <div className="step-item active-step">
                  <div className="step-number active-number">2</div>
                  <div className="step-content">
                    <h4>Tutup Sumber Materi</h4>
                    <p className="text-muted text-sm">Singkirkan semua buku dan catatan. Siapkan kertas kosong atau kanvas digital.</p>
                  </div>
                </div>
                <div className="step-item active-step">
                  <div className="step-number active-number">3</div>
                  <div className="step-content">
                    <h4>Tuliskan/Ucapkan</h4>
                    <p className="text-muted text-sm">Keluarkan semua yang Anda ingat tentang materi tersebut tanpa melihat contekan sedikitpun.</p>
                  </div>
                </div>
                <div className="step-item active-step">
                  <div className="step-number active-number">4</div>
                  <div className="step-content">
                    <h4>Verifikasi & Koreksi</h4>
                    <p className="text-muted text-sm">Buka kembali catatan Anda. Cek bagian mana yang salah atau terlupa, lalu pelajari ulang bagian itu.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="sidebar-content">
            <div className="sidebar-panel">
              <h3>Kenapa Ini Efektif?</h3>
              <ul className="benefits-list">
                <li>
                  <CheckCircle2 size={18} className="text-purple-400" />
                  <div>
                    <strong>Proses Pemanggilan Memori</strong>
                    Membaca adalah *input*, sedangkan ujian adalah *output*. Active recall melatih otak Anda untuk *output* sejak dini.
                  </div>
                </li>
                <li>
                  <CheckCircle2 size={18} className="text-purple-400" />
                  <div>
                    <strong>Efisiensi Waktu Ekstrem</strong>
                    Studi membuktikan siswa yang melakukan 1 sesi *active recall* lebih unggul dibanding siswa yang membaca ulang buku 4 kali.
                  </div>
                </li>
                <li>
                  <CheckCircle2 size={18} className="text-purple-400" />
                  <div>
                    <strong>Mencegah Panik Saat Ujian</strong>
                    Anda sudah terbiasa dengan tekanan untuk mengingat informasi secara mandiri (mensimulasikan kondisi ujian sesungguhnya).
                  </div>
                </li>
              </ul>
              
              <div className="pro-tip-box" style={{background: 'linear-gradient(135deg, rgba(168, 85, 247, 0.15), rgba(0, 0, 0, 0.3))', borderColor: 'rgba(168, 85, 247, 0.2)'}}>
                <h4 className="text-purple-400">💡 PRO TIP</h4>
                <p className="text-sm text-gray-300 mt-2 line-height-1.5">
                  Anda bisa meminta AI di pojok kanan bawah dengan perintah: "Buatkan saya 5 pertanyaan kuis dari materi [Topik Anda] untuk latihan Active Recall."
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
