'use client';

interface Props {
  id: string;
  numericLabel: number;
  title: string;
  isActive: boolean;
  isCompleted: boolean;
  phaseColor: string;
  onClick: () => void;
}

export default function ModuleButton({ id, numericLabel, title, isActive, isCompleted, phaseColor, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: 8, width: '100%',
        padding: '7px 10px',
        background: isActive ? '#1e1e3a' : 'transparent',
        border: isActive ? `1px solid ${phaseColor}33` : '1px solid transparent',
        borderRadius: 7, cursor: 'pointer', textAlign: 'left', marginBottom: 1,
      }}
    >
      <span
        style={{
          fontSize: 10, width: 20, height: 20, borderRadius: 4,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: isCompleted ? '#22c55e' : '#1e1e3a',
          color: isCompleted ? '#fff' : '#64748b',
          fontWeight: 700, flexShrink: 0,
          border: isCompleted ? 'none' : '1px solid #2a2a4a',
        }}
      >
        {isCompleted ? '\u2713' : numericLabel}
      </span>
      <span
        style={{
          fontSize: 12.5,
          color: isActive ? '#fff' : '#94a3b8',
          fontWeight: isActive ? 600 : 400,
          overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
        }}
      >
        {title}
      </span>
    </button>
  );
}
