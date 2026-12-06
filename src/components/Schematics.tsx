import React from 'react';

/**
 * Technical schematic visual for Primary Projects 03 & 04 in Dark Cinematic palette.
 */
export const ProjectSchematic: React.FC<{
  type: 'whiteboard' | 'planner';
}> = ({ type }) => {
  if (type === 'whiteboard') {
    return (
      <svg
        role="img"
        aria-label="Architecture diagram for AI Whiteboard showing multi-user WebSocket canvas and OpenAI annotation loop"
        viewBox="0 0 460 270"
        style={{ width: '100%', height: 'auto', borderRadius: '12px' }}
      >
        <rect width="460" height="270" rx="12" fill="#080810" />
        <g stroke="rgba(182,154,255,0.14)" strokeWidth="0.75">
          <line x1="0" y1="68" x2="460" y2="68" />
          <line x1="0" y1="136" x2="460" y2="136" />
          <line x1="0" y1="204" x2="460" y2="204" />
          <line x1="115" y1="0" x2="115" y2="270" />
          <line x1="230" y1="0" x2="230" y2="270" />
          <line x1="345" y1="0" x2="345" y2="270" />
        </g>

        <path
          d="M 54 155 C 92 84, 152 195, 198 106 C 222 60, 260 94, 286 122"
          fill="none"
          stroke="#916BFF"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <rect
          x="232"
          y="42"
          width="190"
          height="66"
          rx="8"
          fill="rgba(145,107,255,0.16)"
          stroke="#B69AFF"
          strokeWidth="1"
        />
        <text
          x="246"
          y="66"
          fill="#F5F3FA"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10"
        >
          AI ANNOTATION ENGINE
        </text>
        <text
          x="246"
          y="88"
          fill="#A5A1B4"
          fontFamily="Plus Jakarta Sans, sans-serif"
          fontSize="11"
        >
          OpenAI context suggestions
        </text>

        <rect
          x="36"
          y="196"
          width="388"
          height="44"
          rx="8"
          fill="rgba(114,156,255,0.1)"
          stroke="rgba(114,156,255,0.4)"
        />
        <circle cx="60" cy="218" r="5" fill="#729CFF" />
        <text
          x="76"
          y="222"
          fill="#F5F3FA"
          fontFamily="JetBrains Mono, monospace"
          fontSize="10.5"
        >
          WS SYNC // MULTI-USER SHARED CANVAS (NODE.JS)
        </text>
      </svg>
    );
  }

  return (
    <svg
      role="img"
      aria-label="Architecture diagram for AI Study Planner showing syllabus analysis, adaptive schedule, and progress analytics"
      viewBox="0 0 460 270"
      style={{ width: '100%', height: 'auto', borderRadius: '12px' }}
    >
      <rect width="460" height="270" rx="12" fill="#080810" />
      <rect
        x="26"
        y="28"
        width="408"
        height="46"
        rx="8"
        fill="rgba(145,107,255,0.14)"
        stroke="rgba(182,154,255,0.34)"
      />
      <text
        x="42"
        y="55"
        fill="#F5F3FA"
        fontFamily="JetBrains Mono, monospace"
        fontSize="10.5"
      >
        SYLLABUS + PACE INPUT -&gt; ADAPTIVE SCHEDULE (~60% TIME SAVED)
      </text>

      {[
        { y: 94, label: 'MON // DSA & Trees', w: 240, color: '#916BFF' },
        { y: 138, label: 'WED // DBMS Normalization', w: 295, color: '#729CFF' },
        { y: 182, label: 'FRI // Revision & Mock Quiz', w: 210, color: '#B69AFF' },
      ].map((row, idx) => (
        <g key={idx}>
          <rect
            x="26"
            y={row.y}
            width="408"
            height="32"
            rx="6"
            fill="rgba(255,255,255,0.03)"
          />
          <rect
            x="26"
            y={row.y}
            width={row.w}
            height="32"
            rx="6"
            fill={row.color}
            fillOpacity="0.26"
          />
          <text
            x="40"
            y={row.y + 20}
            fill="#F5F3FA"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
          >
            {row.label}
          </text>
        </g>
      ))}
      <text
        x="26"
        y="242"
        fill="#B69AFF"
        fontFamily="JetBrains Mono, monospace"
        fontSize="9.5"
      >
        REST API // DEADLINE ALERTS // PERFORMANCE ANALYTICS
      </text>
    </svg>
  );
};
