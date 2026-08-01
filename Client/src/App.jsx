import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import TeknikBelajar from './pages/TeknikBelajar';
import TeknikDetail from './pages/TeknikDetail';
import ChatAssistant from './components/ChatAssistant';

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/teknik-belajar" element={<TeknikBelajar />} />
        <Route path="/teknik-belajar/:id" element={<TeknikDetail />} />
      </Routes>
      <ChatAssistant />
    </div>
  );
}

export default App;
