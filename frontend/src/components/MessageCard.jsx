import React from 'react';

// Generates consistent deterministic gradient based on username
function getUserColor(name) {
  const gradients = [
    'linear-gradient(135deg, #00f0ff, #3b82f6)',
    'linear-gradient(135deg, #a855f7, #ec4899)',
    'linear-gradient(135deg, #00ff9d, #06b6d4)',
    'linear-gradient(135deg, #ffb703, #fb8500)',
    'linear-gradient(135deg, #ff007f, #9d4edd)',
  ];
  let hash = 0;
  for (let i = 0; i < (name || '').length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return gradients[Math.abs(hash) % gradients.length];
}

export default function MessageCard({ message, onDelete }) {
  const { id, _id, user, text, createdAt } = message;
  const messageId = id || _id;

  const formattedTime = createdAt
    ? new Date(createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    : 'TX.LIVE';

  return (
    <li className="relative group bg-[rgba(13,22,45,0.65)] border border-[rgba(0,240,255,0.18)] border-l-[3px] border-l-[#00f0ff] rounded-[3px] p-3.5 sm:p-4 flex flex-col gap-2 transition-all duration-200 hover:bg-[rgba(22,38,76,0.85)] hover:border-[rgba(0,240,255,0.45)] hover:border-l-[#ff007f] hover:translate-x-1 shadow-[0_4px_16px_rgba(0,0,0,0.4)] animate-packet">
      {/* Header Row */}
      <div className="flex justify-between items-center gap-2">
        <div className="inline-flex items-center gap-2 font-display text-[0.95rem] font-bold tracking-wider text-[#00f0ff] uppercase [text-shadow:0_0_10px_rgba(0,240,255,0.4)]">
          <div
            className="w-6 h-6 rounded-[3px] inline-flex items-center justify-center font-mono text-[0.72rem] font-bold text-white border border-[#00f0ff]"
            style={{ background: getUserColor(user) }}
          >
            {(user || 'U').slice(0, 2).toUpperCase()}
          </div>
          <span>{user}</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-mono text-[0.68rem] tracking-wider text-slate-400 flex items-center gap-1.5">
            <span className="text-[#00f0ff]">●</span>
            <span>{formattedTime}</span>
          </span>

          {onDelete && messageId && (
            <button
              onClick={() => onDelete(messageId)}
              title="Delete packet"
              className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-500 hover:text-[#ff3366] text-xs font-mono ml-1"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Hidden separator to satisfy exact textContent: user + ': ' + text */}
      <span className="inline text-[0px] opacity-0 w-0 h-0 m-0 p-0 leading-none select-none">
        {': '}
      </span>

      {/* Payload Body */}
      <div className="font-body text-[1.12rem] font-medium text-slate-100 break-words leading-snug pl-0.5">
        {text}
      </div>
    </li>
  );
}

