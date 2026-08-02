import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Play, Pause, RotateCcw, Clock, Target, CheckCircle2, ChevronRight, Zap, BookOpen, RefreshCw, Brain, BookMarked, Layers } from 'lucide-react';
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

  // SQ3R State
  const [activeSq3rTab, setActiveSq3rTab] = useState('survey');
  const sq3rContent = {
    survey: { title: "S - Survey (Tinjau)", desc: "Jangan langsung membaca secara membabi buta! Tinjau materi secara sekilas. Lihat daftar isi, judul bab, sub-judul, teks tebal/miring, grafik, dan paragraf kesimpulan di akhir bab. Tujuannya untuk memetakan kerangka besar materi di otak sebelum memahaminya secara rinci." },
    question: { title: "Q - Question (Tanya)", desc: "Ubah semua judul bab dan sub-judul menjadi daftar pertanyaan. Misalnya, sub-judul 'Dampak Inflasi' diubah menjadi 'Apa saja dampak spesifik inflasi terhadap masyarakat?'. Rasa ingin tahu ini akan 'membangunkan' otak Anda untuk fokus mencari jawaban." },
    read: { title: "R1 - Read (Baca)", desc: "Sekarang barulah Anda mulai membaca teksnya. BACA SECARA AKTIF. Jangan membaca untuk menghafal, tetapi bacalah HANYA dengan satu tujuan utama: Mencari jawaban dari daftar pertanyaan yang telah Anda buat di tahap Question." },
    recite: { title: "R2 - Recite (Ucapkan)", desc: "Berhenti setiap selesai membaca satu bagian/sub-bab. Palingkan pandangan dari buku, lalu coba ucapkan jawaban dari pertanyaan Anda tadi dengan lantang menggunakan kata-kata Anda sendiri, atau tuliskan di kertas buram." },
    review: { title: "R3 - Review (Ulangi)", desc: "Setelah seluruh bab selesai dibaca, lakukan tinjauan akhir. Coba jawab semua pertanyaan dari awal sampai akhir. Jika ada jawaban yang salah atau Anda lupa, buka kembali buku pada bagian tersebut dan pelajari ulang dengan cepat." }
  };

  // Interleaving State
  const [interleaveMode, setInterleaveMode] = useState('blocked');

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

  if (id === 'sq3r') {
    return (
      <div className="teknik-detail-page dashboard animate-fade-in">
        <Link to="/teknik-belajar" className="back-link">
          <ArrowLeft size={18} /> Kembali ke Teknik Belajar
        </Link>

        <header className="detail-hero sq3r-hero mt-6">
          <div className="hero-content">
            <div className="detail-icon-wrapper sq3r-icon">
              <BookMarked size={40} className="text-white floating-icon" />
            </div>
            <div>
              <h1 className="detail-title">Metode SQ3R</h1>
              <p className="detail-subtitle">Sistem membaca komprehensif untuk buku teks (*textbook*) tebal agar Anda tidak mudah bosan dan materi masuk ke otak 3x lipat lebih kuat.</p>
            </div>
          </div>
        </header>

        <div className="detail-grid mt-8">
          <div className="main-content">
            <div className="glass-panel p-8 sq3r-simulator">
              <h3 className="font-bold text-xl mb-4 flex items-center"><Zap className="mr-2 text-amber-400" /> Panduan Interaktif SQ3R</h3>
              <p className="text-muted text-sm mb-6 line-height-1.5">
                Metode ini terdiri dari 5 tahapan berurutan. Klik pada masing-masing tab di bawah ini untuk melihat apa yang harus Anda lakukan di setiap tahapnya.
              </p>
              
              <div className="sq3r-tabs-container">
                <div className="sq3r-tabs-nav">
                  {Object.keys(sq3rContent).map(key => (
                    <button 
                      key={key}
                      className={`sq3r-tab-btn ${activeSq3rTab === key ? 'active' : ''}`}
                      onClick={() => setActiveSq3rTab(key)}
                    >
                      {key.toUpperCase()}
                    </button>
                  ))}
                </div>
                
                <div className="sq3r-tab-content p-6 mt-4">
                  <h4 className="text-2xl font-bold text-amber-400 mb-4">{sq3rContent[activeSq3rTab].title}</h4>
                  <p className="text-lg leading-relaxed text-gray-200">{sq3rContent[activeSq3rTab].desc}</p>
                </div>
              </div>
            </div>

            <div className="steps-wrapper mt-6">
              <div className="steps-title"><BookMarked className="mr-2 text-amber-400" /> Aturan Emas SQ3R</div>
              <div className="steps-container">
                <div className="step-item sq3r-step">
                  <div className="step-number sq3r-number">1</div>
                  <div className="step-content">
                    <h4>Jangan Lewati "S" & "Q"</h4>
                    <p className="text-muted text-sm">Banyak orang melompat langsung ke "Read". Padahal tahap Survey dan Question adalah fondasi untuk membaca aktif.</p>
                  </div>
                </div>
                <div className="step-item sq3r-step">
                  <div className="step-number sq3r-number">2</div>
                  <div className="step-content">
                    <h4>Gunakan Kata Sendiri</h4>
                    <p className="text-muted text-sm">Saat tahap "Recite", jangan menghafal kalimat persis dari buku. Otak lebih mudah mengingat kata-kata buatan sendiri.</p>
                  </div>
                </div>
                <div className="step-item sq3r-step">
                  <div className="step-number sq3r-number">3</div>
                  <div className="step-content">
                    <h4>Tulis Pertanyaan di Kertas</h4>
                    <p className="text-muted text-sm">Akan jauh lebih efektif jika Anda benar-benar menuliskan daftar pertanyaan dari tahap "Q" di sebuah kertas coretan.</p>
                  </div>
                </div>
                <div className="step-item sq3r-step">
                  <div className="step-number sq3r-number">4</div>
                  <div className="step-content">
                    <h4>Gabungkan dengan Spaced Repetition</h4>
                    <p className="text-muted text-sm">Gunakan metode pengulangan berkala pada tahap "Review" untuk memastikan materi melekat selamanya di otak.</p>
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
                  <CheckCircle2 size={18} className="text-amber-400" />
                  <div>
                    <strong>Membaca dengan Tujuan</strong>
                    Otak manusia didesain untuk memecahkan masalah. Dengan mengubah buku menjadi sekumpulan pertanyaan, membaca terasa seperti berburu jawaban.
                  </div>
                </li>
                <li>
                  <CheckCircle2 size={18} className="text-amber-400" />
                  <div>
                    <strong>Anti Ngantuk & Bosan</strong>
                    Karena Anda secara konstan berganti *mode* dari mensurvei, membuat pertanyaan, membaca singkat, hingga berucap (recite).
                  </div>
                </li>
                <li>
                  <CheckCircle2 size={18} className="text-amber-400" />
                  <div>
                    <strong>Meningkatkan Retensi 3x Lipat</strong>
                    Tahap *recite* dan *review* secara otomatis mengaktifkan mekanisme *active recall* di dalam otak Anda secara instan.
                  </div>
                </li>
              </ul>
              
              <div className="pro-tip-box" style={{background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.15), rgba(0, 0, 0, 0.3))', borderColor: 'rgba(245, 158, 11, 0.2)'}}>
                <h4 className="text-amber-400">💡 PRO TIP</h4>
                <p className="text-sm text-gray-300 mt-2 line-height-1.5">
                  Sulit memahami paragraf panjang? Salin paragraf tersebut dan minta Chatbot AI di kanan bawah untuk: "Ringkas paragraf ini ke dalam 3 poin utama saja."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'interleaving') {
    return (
      <div className="teknik-detail-page dashboard animate-fade-in">
        <Link to="/teknik-belajar" className="back-link">
          <ArrowLeft size={18} /> Kembali ke Teknik Belajar
        </Link>

        <header className="detail-hero interleaving-hero mt-6">
          <div className="hero-content">
            <div className="detail-icon-wrapper interleaving-icon">
              <Layers size={40} className="text-white floating-icon" />
            </div>
            <div>
              <h1 className="detail-title">Interleaving</h1>
              <p className="detail-subtitle">Latih otak Anda mengenali KAPAN harus menggunakan sebuah rumus/konsep dengan cara mengacak urutan topik belajar, bukan mempelajarinya secara berurutan.</p>
            </div>
          </div>
        </header>

        <div className="detail-grid mt-8">
          <div className="main-content">
            <div className="glass-panel p-8 interleaving-simulator">
              <h3 className="font-bold text-xl mb-4 flex items-center"><Zap className="mr-2 text-cyan-400" /> Blocked vs Interleaved Practice</h3>
              <p className="text-muted text-sm mb-6 line-height-1.5">
                Bandingkan dua cara belajar di bawah ini. Klik tombol untuk melihat perbedaannya.
              </p>
              
              <div className="flex justify-center gap-4 mb-8">
                <button 
                  className={`btn ${interleaveMode === 'blocked' ? 'btn-active-blocked' : 'btn-inactive'}`}
                  onClick={() => setInterleaveMode('blocked')}
                >
                  Belajar Terpusat (Blocked)
                </button>
                <button 
                  className={`btn ${interleaveMode === 'interleaved' ? 'btn-active-interleaved' : 'btn-inactive'}`}
                  onClick={() => setInterleaveMode('interleaved')}
                >
                  Belajar Acak (Interleaved)
                </button>
              </div>
              
              <div className="schedule-visualization">
                {interleaveMode === 'blocked' ? (
                  <div className="animate-fade-in text-center">
                    <p className="text-sm font-bold text-gray-300 mb-4">Mempelajari satu topik berulang kali sebelum pindah ke topik lain.</p>
                    <div className="flex gap-2 justify-center flex-wrap mb-4">
                      <div className="topic-block topic-a">Topik A</div>
                      <div className="topic-block topic-a">Topik A</div>
                      <div className="topic-block topic-a">Topik A</div>
                      <div className="topic-block topic-b ml-4">Topik B</div>
                      <div className="topic-block topic-b">Topik B</div>
                      <div className="topic-block topic-b">Topik B</div>
                    </div>
                    <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-left mt-6">
                      <span className="text-red-400 font-bold block mb-1">Masalah:</span>
                      <p className="text-sm text-gray-300">Terasa mudah dan lancar, namun ilusi kompetensi tinggi. Otak tidak berlatih membedakan jenis soal yang berbeda karena sudah tahu pasti rumus apa yang dipakai.</p>
                    </div>
                  </div>
                ) : (
                  <div className="animate-fade-in text-center">
                    <p className="text-sm font-bold text-cyan-400 mb-4">Mencampur berbagai jenis topik/masalah dalam satu sesi belajar.</p>
                    <div className="flex gap-2 justify-center flex-wrap mb-4">
                      <div className="topic-block topic-a">Topik A</div>
                      <div className="topic-block topic-b">Topik B</div>
                      <div className="topic-block topic-c">Topik C</div>
                      <div className="topic-block topic-b ml-4">Topik B</div>
                      <div className="topic-block topic-c">Topik C</div>
                      <div className="topic-block topic-a">Topik A</div>
                    </div>
                    <div className="bg-cyan-500/10 border border-cyan-500/20 p-4 rounded-xl text-left mt-6">
                      <span className="text-cyan-400 font-bold block mb-1">Hasil:</span>
                      <p className="text-sm text-gray-300">Terasa lebih sulit dan lambat di awal, tetapi otak berlatih keras mengidentifikasi jenis masalah dan memilih solusi (rumus) yang tepat layaknya saat ujian sungguhan.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="steps-wrapper mt-6">
              <div className="steps-title"><Layers className="mr-2 text-cyan-400" /> Cara Melakukan Interleaving</div>
              <div className="steps-container">
                <div className="step-item interleaving-step">
                  <div className="step-number interleaving-number">1</div>
                  <div className="step-content">
                    <h4>Pilih Topik Terkait</h4>
                    <p className="text-muted text-sm">Pilih 3-4 topik yang saling berkaitan, misalnya Matematika (Aljabar, Geometri, Statistik) atau sub-topik Sejarah yang serupa.</p>
                  </div>
                </div>
                <div className="step-item interleaving-step">
                  <div className="step-number interleaving-number">2</div>
                  <div className="step-content">
                    <h4>Pecah Waktu Belajar</h4>
                    <p className="text-muted text-sm">Jika Anda punya 90 menit, jangan habiskan semuanya untuk Topik A. Bagi menjadi 30 mnt Topik A, 30 mnt Topik B, dst.</p>
                  </div>
                </div>
                <div className="step-item interleaving-step">
                  <div className="step-number interleaving-number">3</div>
                  <div className="step-content">
                    <h4>Acak Urutan</h4>
                    <p className="text-muted text-sm">Pada sesi berikutnya, jangan mulai dari urutan yang sama (A-B-C). Acak menjadi B-C-A atau C-A-B agar otak terus beradaptasi.</p>
                  </div>
                </div>
                <div className="step-item interleaving-step">
                  <div className="step-number interleaving-number">4</div>
                  <div className="step-content">
                    <h4>Terima Kesulitan</h4>
                    <p className="text-muted text-sm">Sadarilah bahwa Anda akan sering berbuat salah di awal, dan itu justru pertanda otak Anda sedang membangun koneksi saraf yang kuat.</p>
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
                  <CheckCircle2 size={18} className="text-cyan-400" />
                  <div>
                    <strong>Pembedaan Konsep</strong>
                    Melatih otak mencari perbedaan halus antara masalah yang mirip, sehingga Anda tidak salah pilih rumus saat ujian.
                  </div>
                </li>
                <li>
                  <CheckCircle2 size={18} className="text-cyan-400" />
                  <div>
                    <strong>Fokus Tinggi</strong>
                    Pergantian topik menjaga kebaruan (*novelty*) sehingga otak tidak mudah bosan dan kehilangan fokus.
                  </div>
                </li>
                <li>
                  <CheckCircle2 size={18} className="text-cyan-400" />
                  <div>
                    <strong>Simulasi Ujian Asli</strong>
                    Soal ujian akhir hampir selalu diacak dan tidak urut per bab. Interleaving mempersiapkan otak Anda persis untuk situasi tersebut.
                  </div>
                </li>
              </ul>
              
              <div className="pro-tip-box" style={{background: 'linear-gradient(135deg, rgba(6, 182, 212, 0.15), rgba(0, 0, 0, 0.3))', borderColor: 'rgba(6, 182, 212, 0.2)'}}>
                <h4 className="text-cyan-400">💡 PRO TIP</h4>
                <p className="text-sm text-gray-300 mt-2 line-height-1.5">
                  Anda bisa menyuruh Chatbot di pojok kanan bawah: "Berikan saya 6 pertanyaan acak campuran dari Bab 1, 2, dan 3 untuk saya kerjakan sekarang."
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
