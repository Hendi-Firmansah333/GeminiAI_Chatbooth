import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import TeknikBelajar from './pages/TeknikBelajar';
import ChatAssistant from './components/ChatAssistant';

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/teknik-belajar" element={<TeknikBelajar />} />
      </Routes>
      <ChatAssistant />
    </div>
  );
}

export default App;
