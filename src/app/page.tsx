'use client';

import { useState, useEffect } from 'react';
import { PATHS } from '@/data/paths';
import { loadStorage } from '@/lib/storage';
import PathCard from '@/components/PathCard';
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();
  const [completedModules, setCompletedModules] = useState<Record<string, boolean>>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const data = loadStorage();
    setCompletedModules(data.completedModules);
    setMounted(true);
  }, []);

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a1a', padding: '60px 24px' }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>{'\uD83D\uDC0D'}</div>
          <h1 style={{ fontSize: 36, fontWeight: 800, color: '#fff', margin: '0 0 8px' }}>
            Python Learning Platform
          </h1>
          <p style={{ fontSize: 16, color: '#94a3b8', maxWidth: 520, margin: '0 auto', lineHeight: 1.6 }}>
            Master Python from zero experience to specialization. Choose a path and start building real skills — all instructions optimized for Windows.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 20,
          marginBottom: 48,
        }}>
          {PATHS.map(path => {
            const completedCount = mounted
              ? path.moduleIds.filter(id => completedModules[id]).length
              : 0;
            return (
              <PathCard
                key={path.id}
                path={path}
                completedCount={completedCount}
                onClick={() => router.push(`/${path.id}`)}
              />
            );
          })}
        </div>

        <div style={{ textAlign: 'center', color: '#64748b', fontSize: 13, lineHeight: 1.7 }}>
          <p style={{ margin: '0 0 4px' }}>All paths start with the same 6 Core Python modules.</p>
          <p style={{ margin: 0 }}>Your progress is saved locally in your browser.</p>
        </div>
      </div>
    </div>
  );
}
