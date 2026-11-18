import React, { useState, useEffect } from 'react';
import { cyberAudio } from '../utils/cyberAudio';

export default function HudTopbar({ dbStatus }) {
  const [time, setTime] = useState('00:00:00.000');
  const [sfxEnabled, setSfxEnabled] = useState(true);

  // High precision UTC HUD Clock
  useEffect(() => {
    let animId;
    const updateTime = () => {
      const now = new Date();
      const hrs = String(now.getUTCHours()).padStart(2, '0');
      const mins = String(now.getUTCMinutes()).padStart(2, '0');
      const secs = String(now.getUTCSeconds()).padStart(2, '0');
      const ms = String(now.getUTCMilliseconds()).padStart(3, '0');
      setTime(`${hrs}:${mins}:${secs}.${ms}`);
      animId = requestAnimationFrame(updateTime);
    };
    animId = requestAnimationFrame(updateTime);
    return () => cancelAnimationFrame(animId);
  }, []);

  const handleToggleSfx = () => {
    const newState = cyberAudio.toggle();
    setSfxEnabled(newState);
  };

  return (
    <header className="flex justify-between items-center flex-wrap gap-3 py-2 px-4 bg-[rgba(13,22,45,0.65)] backdrop-blur-md border border-[rgba(0,240,255,0.22)] rounded font-mono text-[0.78rem] tracking-wider text-slate-400 shadow-[0_4px_20px_rgba(0,0,0,0.4),inset_0_0_15px_rgba(0,240,255,0.05)]">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-[#00f0ff] uppercase font-bold">
          <div className="w-2 h-2 rounded-full bg-[#00f0ff] shadow-[0_0_10px_#00f0ff] animate-pulse" />
          <span>SYS.NODE // 0x7F-ALPHA</span>
        </div>
        <div className="flex items-center gap-1.5 hidden sm:flex">
          <span>PROTO:</span>
          <span className="text-[#00ff9d] font-bold">REST/JSON v3</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5">
          <span>UTC:</span>
          <span id="hud-clock" className="text-[#00ff9d] font-bold tracking-widest">{time}</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          id="sfx-toggle"
          type="button"
          onClick={handleToggleSfx}
          title="Toggle Synthesizer Audio"
          className={`px-2.5 py-1 text-[0.72rem] cursor-pointer flex items-center gap-1.5 transition-all duration-200 border ${
            sfxEnabled
              ? 'bg-[rgba(0,240,255,0.08)] border-[rgba(0,240,255,0.4)] text-[#00f0ff] hover:bg-[rgba(0,240,255,0.2)] hover:shadow-[0_0_12px_rgba(0,240,255,0.45)]'
              : 'bg-transparent border-slate-700 text-slate-500'
          }`}
          style={{
            clipPath: 'polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px)',
          }}
        >
          <span id="sfx-icon">{sfxEnabled ? '🔊' : '🔇'}</span>
          <span id="sfx-status">SFX: {sfxEnabled ? 'ON' : 'OFF'}</span>
        </button>

        <div className="flex items-center gap-1.5">
          <span>LINK:</span>
          <span
            id="link-indicator"
            className={`font-bold ${
              dbStatus === 'connected' ? 'text-[#00ff9d]' : 'text-[#38bdf8]'
            }`}
          >
            SECURE-QUANTUM
          </span>
        </div>
      </div>
    </header>
  );
}

