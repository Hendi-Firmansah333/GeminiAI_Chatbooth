import { useState, useRef, useEffect } from 'react';
import { Send, MoreVertical, X, Bot, User } from 'lucide-react';
import './ChatAssistant.css';

export default function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'model', text: 'Hai!\nSaya AI Study Assistant Anda.\nAda yang bisa saya bantu hari ini?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (textToPulse) => {
    const userText = textToPulse || input;
    if (!userText.trim()) return;

    const newMessages = [...messages, { role: 'user', text: userText }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const conversation = newMessages
        .filter((msg, idx) => !(idx === 0 && msg.role === 'model'))
        .map(msg => ({
          role: msg.role === 'model' ? 'model' : 'user',
          text: msg.text
        }));

      const response = await fetch('http://localhost:3000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ conversation })
      });

      const data = await response.json();
      
      if (response.ok) {
        setMessages(prev => [...prev, { role: 'model', text: data.result }]);
      } else {
        setMessages(prev => [...prev, { role: 'model', text: `Error: ${data.error}` }]);
      }
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', text: 'Maaf, terjadi kesalahan saat menghubungi server.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-assistant-container">
      {isOpen && (
        <div className="chat-assistant">
          <div className="chat-header">
            <div className="flex items-center gap-2">
              <div className="ai-avatar">
                <Bot size={20} />
              </div>
              <div>
                <h3 style={{fontSize: '1rem', margin: 0}}>AI Study Assistant</h3>
                <div className="online-status">
                  <span className="dot"></span> Online
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 text-muted">
              <MoreVertical size={18} className="cursor-pointer hover-white" />
              <X size={18} className="cursor-pointer hover-white" onClick={() => setIsOpen(false)} />
            </div>
          </div>

          <div className="chat-body">
            {messages.map((msg, idx) => (
              <div key={idx} className={`message-wrapper ${msg.role === 'user' ? 'user' : 'ai'}`}>
                {msg.role === 'model' && (
                  <div className="message-avatar">
                    <Bot size={16} />
                  </div>
                )}
                <div className={`message-bubble ${msg.role === 'user' ? 'user' : 'ai'}`}>
                  {msg.text.split('\n').map((line, i) => (
                    <span key={i}>
                      {line}
                      <br/>
                    </span>
                  ))}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="message-wrapper ai">
                 <div className="message-avatar">
                    <Bot size={16} />
                  </div>
                <div className="message-bubble ai typing-indicator">
                  <span></span><span></span><span></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <div className="chat-suggestions">
              <button className="suggestion-chip" onClick={() => handleSend("Buat jadwal belajar")}>Buat jadwal belajar</button>
              <button className="suggestion-chip" onClick={() => handleSend("Tips mengingat materi")}>Tips mengingat materi</button>
              <button className="suggestion-chip" onClick={() => handleSend("Cara mengatasi malas belajar")}>Cara mengatasi malas belajar</button>
            </div>
          )}

          <div className="chat-footer">
            <div className="input-container glass-panel">
              <input 
                type="text" 
                placeholder="Ketik pertanyaan Anda..." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isLoading}
              />
              <button className="send-btn" onClick={() => handleSend()} disabled={isLoading || !input.trim()}>
                <Send size={18} />
              </button>
            </div>
            <div className="disclaimer">
              AI dapat membuat kesalahan. Periksa informasi penting.
            </div>
          </div>
        </div>
      )}
      
      {!isOpen && (
        <button className="chat-bubble-btn" onClick={() => setIsOpen(true)}>
          <Bot size={28} />
        </button>
      )}
    </div>
  );
}
