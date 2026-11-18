import React, { useState, useEffect, useCallback } from 'react';
import CyberCanvas from './components/CyberCanvas';
import HudTopbar from './components/HudTopbar';
import TransmitConsole from './components/TransmitConsole';
import MessageFeed from './components/MessageFeed';
import { api } from './services/api';
import { cyberAudio } from './utils/cyberAudio';

export default function App() {
  const [messages, setMessages] = useState([]);
  const [statusText, setStatusText] = useState('');
  const [statusState, setStatusState] = useState('idle');
  const [isLoading, setIsLoading] = useState(false);
  const [dbStatus, setDbStatus] = useState('unknown');

  const loadMessages = useCallback(async (isInitial = false) => {
    setIsLoading(true);
    try {
      const data = await api.getMessages();
      setMessages(data);
      setStatusText('Connected to API');
      setStatusState('connected');
      setDbStatus('connected');
      if (!isInitial) {
        cyberAudio.playReceive();
      }
    } catch {
      setStatusText('Could not load messages');
      setStatusState('error');
      setDbStatus('offline');
      if (!isInitial) {
        cyberAudio.playError();
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    loadMessages(true);
  }, [loadMessages]);

  const handleSendMessage = async (user, text) => {
    try {
      await api.createMessage(user, text);
      setStatusText('Message saved');
      setStatusState('saved');
      await loadMessages(false);
    } catch (err) {
      setStatusText(err.message || 'Could not save message');
      setStatusState('error');
      throw err;
    }
  };

  const handleDeleteMessage = async (id) => {
    try {
      await api.deleteMessage(id);
      setMessages((prev) => prev.filter((m) => (m.id || m._id) !== id));
      cyberAudio.playTone(440, 'triangle', 0.05);
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  const handleLoadDemo = () => {
    const samplePackets = [
      {
        id: 'demo-1',
        user: 'COMMANDER_VEX',
        text: 'Quantum neural link established with core MongoDB sub-sector 04.',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'demo-2',
        user: 'AI_ORACLE',
        text: 'Encryption handshake verified. 4096-bit AES protocol nominal.',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'demo-3',
        user: 'CIPHER_PUNK',
        text: 'Streaming telemetry packets across MERN three-tier cloud containers.',
        createdAt: new Date().toISOString(),
      },
    ];
    setMessages(samplePackets);
    setStatusText('Sample transmissions loaded (Demo)');
    setStatusState('connected');
  };

  return (
    <div className="relative min-h-screen bg-[#040711] text-[#f8fafc] font-body selection:bg-[#00f0ff] selection:text-black">
      {/* Ambient Sci-Fi Canvas & Scanlines */}
      <CyberCanvas />
      <div className="scanline-overlay" />
      <div className="ambient-glow ambient-glow-1" />
      <div className="ambient-glow ambient-glow-2" />

      {/* Main HUD Outer Container */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto p-4 sm:p-5 pb-10 flex flex-col gap-5">
        {/* HUD Topbar Telemetry */}
        <HudTopbar dbStatus={dbStatus} />

        {/* Hero Brand Header */}
        <section className="text-center relative py-3 px-2">
          {/* Required <h1>ChatApp</h1> */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-[0.14em] uppercase inline-block m-0 leading-tight bg-gradient-to-r from-white via-[#00f0ff] to-[#a855f7] bg-clip-text text-transparent filter drop-shadow-[0_0_25px_rgba(0,240,255,0.5)] hover:drop-shadow-[0_0_35px_rgba(168,85,247,0.7)] transition-all">
            ChatApp
          </h1>

          {/* Required <p>Three-tier application</p> */}
          <p className="hero-sub font-mono text-sm tracking-[0.22em] uppercase text-[#00f0ff] mt-1.5 flex items-center justify-center gap-3">
            <span className="w-10 h-[1px] bg-gradient-to-r from-transparent to-[#00f0ff] inline-block" />
            <span>Three-tier application</span>
            <span className="w-10 h-[1px] bg-gradient-to-l from-transparent to-[#00f0ff] inline-block" />
          </p>

          {/* Futuristic HUD Grid Line Divider */}
          <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-[rgba(0,240,255,0.2)] via-[#00f0ff] via-[#a855f7] via-[rgba(0,240,255,0.2)] to-transparent my-4 relative">
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] text-[#00f0ff] bg-[#040711] px-2 [text-shadow:0_0_8px_#00f0ff]">
              ◆
            </span>
          </div>
        </section>

        {/* Cockpit Dual-Panel Layout */}
        <main className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-5 items-start">
          {/* Left Cockpit: Transmitter Console */}
          <TransmitConsole
            onSendMessage={handleSendMessage}
            statusText={statusText}
            statusState={statusState}
          />

          {/* Right Cockpit: Transmission Feed Stream */}
          <MessageFeed
            messages={messages}
            isLoading={isLoading}
            onRefresh={() => loadMessages(false)}
            onLoadDemo={handleLoadDemo}
            onDeleteMessage={handleDeleteMessage}
          />
        </main>
      </div>
    </div>
  );
}

