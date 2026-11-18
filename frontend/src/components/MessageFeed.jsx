import React, { useRef, useEffect } from 'react';
import MessageCard from './MessageCard';
import { cyberAudio } from '../utils/cyberAudio';

export default function MessageFeed({
  messages,
  isLoading,
  onRefresh,
  onLoadDemo,
  onDeleteMessage,
}) {
  const listRef = useRef(null);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSyncClick = () => {
    cyberAudio.playTone(700, 'sine', 0.06);
    onRefresh();
  };

  const handleDemoClick = () => {
    cyberAudio.playTone(880, 'triangle', 0.08);
    onLoadDemo();
  };

  const packetCountText = messages.length === 1 ? '1 PACKET' : `${messages.length} PACKETS`;

  return (
    <section className="hud-panel flex flex-col justify-between h-[580px]">
      {/* Panel Header */}
      <div className="flex justify-between items-center pb-3.5 mb-2 border-b border-[rgba(0,240,255,0.15)] flex-wrap gap-2">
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
            <line x1="18" y1="20" x2="18" y2="10"></line>
            <line x1="12" y1="20" x2="12" y2="4"></line>
            <line x1="6" y1="20" x2="6" y2="14"></line>
          </svg>
          <span>LIVE DATA STREAM</span>
        </div>

        <div className="flex items-center gap-2">
          <span
            id="packet-counter"
            className="font-mono text-[0.7rem] tracking-widest text-[#00f0ff] bg-[rgba(0,240,255,0.1)] px-2 py-0.5 border border-[rgba(0,240,255,0.3)] rounded-sm"
          >
            {packetCountText}
          </span>

          <button
            id="btn-demo"
            type="button"
            onClick={handleDemoClick}
            title="Load Sample Holographic Transmissions"
            className="bg-[rgba(168,85,247,0.1)] border border-[rgba(168,85,247,0.35)] text-[#c084fc] hover:bg-[rgba(168,85,247,0.25)] hover:border-[#a855f7] hover:shadow-[0_0_12px_rgba(168,85,247,0.4)] font-mono text-[0.74rem] py-1 px-2.5 rounded-sm cursor-pointer flex items-center gap-1.5 transition-all duration-200"
          >
            <span>⚡ DEMO</span>
          </button>

          <button
            id="btn-refresh"
            type="button"
            onClick={handleSyncClick}
            title="Synchronize Buffer"
            className="bg-[rgba(0,240,255,0.08)] border border-[rgba(0,240,255,0.3)] text-[#00f0ff] hover:bg-[rgba(0,240,255,0.22)] hover:border-[#00f0ff] hover:shadow-[0_0_12px_rgba(0,240,255,0.45)] font-mono text-[0.74rem] py-1 px-2.5 rounded-sm cursor-pointer flex items-center gap-1.5 transition-all duration-200"
          >
            <svg
              className={isLoading ? 'animate-spin' : ''}
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.3" />
            </svg>
            <span>SYNC</span>
          </button>
        </div>
      </div>

      {/* Stream List / Empty Container */}
      <div className="relative flex-1 min-h-0 flex flex-col my-1">
        {/* Required <ul id="messages"></ul> */}
        <ul
          id="messages"
          ref={listRef}
          className="flex-1 overflow-y-auto pr-2 flex flex-col gap-3.5 scroll-smooth cyber-scrollbar z-10"
        >
          {messages.map((m) => (
            <MessageCard
              key={m.id || m._id || `${m.user}-${m.text}-${Math.random()}`}
              message={m}
              onDelete={onDeleteMessage}
            />
          ))}
        </ul>

        {/* Empty state radar sweep */}
        {messages.length === 0 && (
          <div
            id="empty-state"
            className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-slate-500 font-mono text-[0.85rem] tracking-wider pointer-events-none z-0"
          >
            <div className="w-[76px] h-[76px] border border-[rgba(0,240,255,0.25)] rounded-full relative flex items-center justify-center shadow-[0_0_24px_rgba(0,240,255,0.1)]">
              <div className="absolute inset-0 rounded-full border-t-2 border-[#00f0ff] animate-radar" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#00f0ff] shadow-[0_0_10px_#00f0ff]" />
            </div>
            <div className="text-center">
              <p className="text-[#00f0ff] font-bold mb-1 tracking-widest">
                AWAITING TRANSMISSIONS
              </p>
              <p className="text-xs text-slate-400">
                NO ACTIVE PACKETS DETECTED IN SECTOR BUFFER
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer System Telemetry */}
      <div className="pt-2 border-t border-[rgba(0,240,255,0.1)] flex justify-between items-center text-[0.7rem] font-mono text-slate-500">
        <span>STATUS: ACTIVE RADAR</span>
        <span>CHANNEL: 0x4348-AT</span>
      </div>
    </section>
  );
}

