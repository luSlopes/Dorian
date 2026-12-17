'use client';

import type { ReactNode } from 'react';
import { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AppHeader } from './app-header';

export interface SessionUser {
  id: string;
  email: string;
  name: string;
}

const SessionContext = createContext<SessionUser | null>(null);

export function useSession() {
  return useContext(SessionContext);
}

export function AuthenticatedShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch('/api/auth/me', { credentials: 'include' })
      .then(async (response) => {
        if (!response.ok) throw new Error('unauthenticated');
        return (await response.json()) as { user: SessionUser };
      })
      .then((data) => {
        if (active) setUser(data.user);
      })
      .catch(() => router.replace('/'))
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [router]);

  if (loading || !user) return <div className="loading-screen">Carregando sua sessão...</div>;

  return (
    <SessionContext.Provider value={user}>
      <div className="app-shell">
        <AppHeader name={user.name} />
        {children}
      </div>
    </SessionContext.Provider>
  );
}
