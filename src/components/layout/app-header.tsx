'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export function Icon({ name, size = 16 }: { name: 'arrow' | 'logout' | 'search' | 'school' | 'user' | 'check' | 'plus'; size?: number }) {
  const paths = {
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
    logout: <><path d="M10 17l5-5-5-5" /><path d="M15 12H3" /><path d="M21 19V5a2 2 0 0 0-2-2h-6" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    school: <><path d="m3 10 9-6 9 6" /><path d="M5 10v9h14v-9" /><path d="M9 19v-5h6v5" /></>,
    user: <><circle cx="12" cy="8" r="3" /><path d="M5 21a7 7 0 0 1 14 0" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
  };

  return (
    <span className="icon" aria-hidden="true">
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {paths[name]}
      </svg>
    </span>
  );
}

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export function AppHeader({ name }: { name: string }) {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  async function logout() {
    setLoggingOut(true);
    await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    router.replace('/');
    router.refresh();
  }

  return (
    <header className="app-header">
      <div className="header-actions">
        <div className="user-menu">
          <span className="user-avatar" aria-hidden="true">{initials(name)}</span>
          <span className="user-name">{name}</span>
          <Button variant="ghost" size="sm" onClick={logout} disabled={loggingOut} aria-label="Sair">
            <Icon name="logout" size={15} />
            <span>{loggingOut ? 'Saindo...' : 'Sair'}</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
