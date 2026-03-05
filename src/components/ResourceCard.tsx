'use client';

import { Resource } from '@/data/types';
import { RES_ICONS } from '@/lib/constants';

export default function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px',
        background: '#1a1a2e', borderRadius: 8, textDecoration: 'none',
        border: '1px solid #2a2a4a', transition: 'all 0.2s',
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = '#6366f1'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = '#2a2a4a'; e.currentTarget.style.transform = 'translateY(0)'; }}
    >
      <span style={{ fontSize: 20, flexShrink: 0 }}>{RES_ICONS[resource.type] || '\uD83D\uDD17'}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ color: '#e2e8f0', fontSize: 13, fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{resource.title}</div>
        <div style={{ color: '#64748b', fontSize: 11, marginTop: 2 }}>{resource.platform}{resource.duration ? ` \u00B7 ${resource.duration}` : ''}</div>
      </div>
      <span style={{ color: '#64748b', fontSize: 14, flexShrink: 0 }}>\u2197</span>
    </a>
  );
}
