import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ChatAssistant from './components/ChatAssistant';

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      <Dashboard />
      <ChatAssistant />
    </div>
  );
}

export default App;
