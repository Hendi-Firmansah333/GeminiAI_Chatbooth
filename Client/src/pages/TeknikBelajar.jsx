import { BookOpen, Target, Clock, Brain, Coffee } from 'lucide-react';
import './TeknikBelajar.css';

export default function TeknikBelajar() {
  return (
    <div className="teknik-belajar-page dashboard">
      <header className="page-header">
        <div className="header-icon-wrapper">
          <BookOpen size={28} className="text-accent" />
        </div>
        <div>
          <h1 className="text-xl font-bold">Teknik Belajar Cerdas</h1>
          <p className="text-muted">Metode terbukti secara ilmiah untuk meningkatkan retensi memori</p>
        </div>
      </header>

      <div className="teknik-grid mt-6">
        <div className="glass-panel method-card">
          <div className="method-icon pomodoro">
            <Clock size={24} />
          </div>
          <h3 className="font-semibold text-lg mt-3">Teknik Pomodoro</h3>
          <p className="text-muted text-sm mt-2">Belajar 25 menit, istirahat 5 menit. Membantu menjaga fokus maksimal tanpa membuat otak kelelahan.</p>
        </div>

        <div className="glass-panel method-card">
          <div className="method-icon feynman">
            <Target size={24} />
          </div>
          <h3 className="font-semibold text-lg mt-3">Teknik Feynman</h3>
          <p className="text-muted text-sm mt-2">Pahami materi dengan menjelaskannya menggunakan bahasa sesederhana mungkin layaknya mengajarkan anak kecil.</p>
        </div>

        <div className="glass-panel method-card">
          <div className="method-icon spaced-repetition">
            <Brain size={24} />
          </div>
          <h3 className="font-semibold text-lg mt-3">Spaced Repetition</h3>
          <p className="text-muted text-sm mt-2">Mengulang materi dalam interval waktu yang semakin panjang (1 hari, 3 hari, 1 minggu) untuk memori jangka panjang.</p>
        </div>
      </div>
      
      <div className="glass-panel mt-6 p-6 tips-container">
         <div className="flex items-center gap-3 mb-4">
            <Coffee className="text-accent" />
            <h3 className="font-bold">Tips Cepat: Persiapan Belajar</h3>
         </div>
         <ul className="tips-list">
            <li>Jauhkan ponsel dan matikan notifikasi selama sesi belajar.</li>
            <li>Siapkan air minum agar tubuh tetap terhidrasi.</li>
            <li>Tuliskan 1-3 target utama yang ingin dikuasai pada sesi ini.</li>
         </ul>
      </div>
    </div>
  );
}
