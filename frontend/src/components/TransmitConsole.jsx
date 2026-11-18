import React, { useState } from 'react';
import { cyberAudio } from '../utils/cyberAudio';

export default function TransmitConsole({ onSendMessage, statusText, statusState }) {
  const [user, setUser] = useState('');
  const [text, setText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user.trim() || !text.trim() || isSubmitting) return;

    setIsSubmitting(true);
    cyberAudio.playTransmit();

    try {
      await onSendMessage(user.trim(), text.trim());
      setText(''); // clear only message payload as in standard chat
    } catch {
      cyberAudio.playError();
    } finally {
      setIsSubmitting(false);
    }
  };

  // Determine status color accents
  const getIndicatorStyles = () => {
    switch (statusState) {
      case 'connected':
      case 'saved':
        return {
          light: 'bg-[#00ff9d] shadow-[0_0_12px_#00ff9d] animate-pulse',
          text: 'text-[#00ff9d] [text-shadow:0_0_8px_rgba(0,255,157,0.4)]',
          border: 'border-[#00ff9d]/30',
        };
      case 'error':
        return {
          light: 'bg-[#ff3366] shadow-[0_0_12px_#ff3366] animate-pulse',
          text: 'text-[#ff3366] [text-shadow:0_0_8px_rgba(255,51,102,0.4)]',
          border: 'border-[#ff3366]/40',
        };
      default:
        return {
          light: 'bg-slate-500',
          text: 'text-slate-400',
          border: 'border-[rgba(0,240,255,0.2)]',
        };
    }
  };

  const statusStyles = getIndicatorStyles();

  return (
    <section className="hud-panel flex flex-col justify-between">
      <div>
        {/* Panel Header */}
        <div className="flex justify-between items-center pb-3.5 mb-4 border-b border-[rgba(0,240,255,0.15)]">
          <div className="font-display text-[1.05rem] font-bold tracking-wider uppercase text-white flex items-center gap-2.5">
            <svg
              className="text-[#00f0ff] filter drop-shadow-[0_0_6px_#00f0ff]"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
            </svg>
            <span>TRANSMIT CONSOLE</span>
          </div>
          <span className="font-mono text-[0.7rem] tracking-widest text-[#00f0ff] bg-[rgba(0,240,255,0.1)] px-2 py-0.5 border border-[rgba(0,240,255,0.3)] rounded-sm">
            BUFFER_01
          </span>
        </div>

        {/* Required <form id="form"> */}
        <form id="form" onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <label className="font-mono text-[0.75rem] font-medium tracking-wider uppercase text-slate-400 flex justify-between items-center" htmlFor="user">
              <span>// OPERATOR CALLSIGN</span>
              <span className="text-[#ff007f] text-[0.8rem]">*REQUIRED</span>
            </label>
            <div className="relative flex items-center">
              <input
                id="user"
                type="text"
                value={user}
                onChange={(e) => setUser(e.target.value)}
                placeholder="Your name"
                required
                autoComplete="off"
                className="w-full bg-[rgba(4,9,22,0.85)] border border-[rgba(0,240,255,0.25)] rounded-[3px] text-white font-mono text-[0.95rem] py-3 px-3.5 pl-11 outline-none transition-all duration-200 focus:border-[#00f0ff] focus:bg-[rgba(6,14,34,0.95)] focus:shadow-[0_0_18px_rgba(0,240,255,0.3)] placeholder:text-slate-500 placeholder:font-body"
              />
              <div className="absolute left-3.5 text-[#00f0ff] opacity-70 pointer-events-none flex items-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-mono text-[0.75rem] font-medium tracking-wider uppercase text-slate-400 flex justify-between items-center" htmlFor="text">
              <span>// TRANSMISSION PAYLOAD</span>
              <span className="text-[#ff007f] text-[0.8rem]">*REQUIRED</span>
            </label>
            <div className="relative flex items-center">
              <input
                id="text"
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Your message"
                required
                autoComplete="off"
                className="w-full bg-[rgba(4,9,22,0.85)] border border-[rgba(0,240,255,0.25)] rounded-[3px] text-white font-mono text-[0.95rem] py-3 px-3.5 pl-11 outline-none transition-all duration-200 focus:border-[#00f0ff] focus:bg-[rgba(6,14,34,0.95)] focus:shadow-[0_0_18px_rgba(0,240,255,0.3)] placeholder:text-slate-500 placeholder:font-body"
              />
              <div className="absolute left-3.5 text-[#00f0ff] opacity-70 pointer-events-none flex items-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                </svg>
              </div>
            </div>
          </div>

          {/* Required <button type="submit">Send</button> */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-cyber-submit group w-full mt-1"
          >
            <span>{isSubmitting ? 'TRANSMITTING...' : 'Send'}</span>
            <span className="font-mono text-base text-[#00f0ff] group-hover:translate-x-1 transition-transform">
              ❯
            </span>
          </button>
        </form>

        {/* Required Status HUD wrapping <p id="status"></p> */}
        <div
          id="status-wrap"
          data-state={statusState}
          className={`mt-4 py-3 px-4 bg-[rgba(4,8,20,0.7)] border ${statusStyles.border} rounded flex items-center gap-3 transition-colors duration-200`}
        >
          <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 transition-all ${statusStyles.light}`} />
          <p
            id="status"
            className={`font-mono text-[0.84rem] tracking-wider flex-grow min-h-[1.2rem] uppercase font-medium flex items-center ${statusStyles.text}`}
          >
            {statusText || 'NEURAL LINK STANDBY'}
          </p>
        </div>
      </div>

      {/* Telemetry Diagnostics Footnote */}
      <div className="mt-5 pt-4 border-t border-dashed border-[rgba(0,240,255,0.15)] grid grid-cols-2 gap-2.5 font-mono text-[0.72rem] text-slate-500">
        <div className="flex flex-col gap-0.5">
          <span>NETWORK ROUTE</span>
          <span className="text-[#00f0ff] font-bold">REST /api/messages</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span>ENCRYPTION</span>
          <span className="text-[#00f0ff] font-bold">QUANTUM-AES256</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span>DATABASE</span>
          <span className="text-[#00f0ff] font-bold">MONGODB CLUSTER</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span>ARCHITECTURE</span>
          <span className="text-[#00f0ff] font-bold">MERN DOCKER STACK</span>
        </div>
      </div>
    </section>
  );
}

