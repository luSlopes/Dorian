'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { AuthenticatedShell } from '@/components/layout/authenticated-shell';
import { Icon } from '@/components/layout/app-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TableWrapper } from '@/components/ui/table';

interface Child {
  id: string;
  nome: string;
  escola: string;
  turma: string;
}

interface Photograph {
  id: string;
  idCrianca: string;
  idEscola: string;
  kit: '1' | '2' | '3';
  pago: boolean;
  concluido: boolean;
}

interface RecordRow extends Photograph {
  crianca: Child;
}

type Filter = 'all' | 'pending' | 'paid' | 'completed';

export default function SchoolDashboardPage({ params }: { params: Promise<{ school: string }> }) {
  const [schoolId, setSchoolId] = useState('');
  const [schoolName, setSchoolName] = useState('Escola');
  const [children, setChildren] = useState<Child[]>([]);
  const [photographs, setPhotographs] = useState<Photograph[]>([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');
  const [updating, setUpdating] = useState<string | null>(null);

  useEffect(() => {
    params.then(({ school }) => setSchoolId(school));
  }, [params]);

  useEffect(() => {
    if (!schoolId) return;
    Promise.all([fetch(`/api/escolas/${schoolId}`), fetch('/api/criancas'), fetch(`/api/escolas/${schoolId}/fotografias`)])
      .then(async ([schoolResponse, childrenResponse, photographsResponse]) => {
        if (!schoolResponse.ok || !childrenResponse.ok || !photographsResponse.ok) throw new Error('Não foi possível carregar os registros.');
        return Promise.all([schoolResponse.json(), childrenResponse.json(), photographsResponse.json()]) as Promise<[{ nome: string }, Child[], Photograph[]]>;
      })
      .then(([loadedSchool, loadedChildren, loadedPhotographs]) => {
        setSchoolName(loadedSchool.nome);
        setChildren(loadedChildren);
        setPhotographs(loadedPhotographs.map((photograph) => ({ ...photograph, concluido: photograph.concluido ?? false })));
      })
      .catch(() => setError('Não foi possível carregar os registros. Tente novamente.'))
      .finally(() => setLoading(false));
  }, [schoolId]);

  const rows = useMemo<RecordRow[]>(() => {
    const childrenById = new Map(children.map((child) => [child.id, child]));
    return photographs
      .map((photograph) => ({ ...photograph, crianca: childrenById.get(photograph.idCrianca) }))
      .filter((row): row is RecordRow => Boolean(row.crianca));
  }, [children, photographs]);

  const visibleRows = rows.filter((row) => {
    const matchesSearch = row.crianca.nome.toLocaleLowerCase('pt-BR').includes(search.toLocaleLowerCase('pt-BR')) || row.id.includes(search);
    const matchesFilter = filter === 'all' || (filter === 'pending' && !row.pago) || (filter === 'paid' && row.pago) || (filter === 'completed' && row.concluido);
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: rows.length,
    pending: rows.filter((row) => !row.pago).length,
    paid: rows.filter((row) => row.pago).length,
    completed: rows.filter((row) => row.concluido).length,
  };

  async function updateRecord(id: string, field: 'pago' | 'concluido', message: string) {
    setUpdating(`${id}:${field}`);
    setError('');
    try {
      const response = await fetch(`/api/fotografias/${id}`, {
        method: 'PATCH',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ [field]: true }),
      });
      if (!response.ok) throw new Error('Não foi possível atualizar o registro.');
      const updated = (await response.json()) as Photograph;
      setPhotographs((current) => current.map((photograph) => photograph.id === id ? { ...photograph, ...updated } : photograph));
      setToast(message);
      window.setTimeout(() => setToast(''), 3200);
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : 'Não foi possível atualizar o registro.');
    } finally {
      setUpdating(null);
    }
  }

  return (
    <AuthenticatedShell>
      <main className="page-container">
        <div className="breadcrumb">
          <Link href="/dashboard">Início</Link>
          <span>/</span>
          <span className="breadcrumb-current">{schoolName}</span>
        </div>
        <div className="page-heading">
          <div>
            <p className="eyebrow">Dashboard da escola</p>
            <h1 className="page-title">{schoolName}</h1>
            <p className="page-subtitle">Acompanhe pagamentos e conclusão dos trabalhos.</p>
          </div>
        </div>

        <div className="stats-grid">
          <Card className="stat-card"><span className="stat-label">Total de registros</span><div className="stat-value">{stats.total}</div><div className="stat-accent" /></Card>
          <Card className="stat-card"><span className="stat-label">Pagamentos pendentes</span><div className="stat-value">{stats.pending}</div><div className="stat-accent" style={{ background: 'var(--warning)' }} /></Card>
          <Card className="stat-card"><span className="stat-label">Pagamentos confirmados</span><div className="stat-value">{stats.paid}</div><div className="stat-accent" style={{ background: 'var(--success)' }} /></Card>
          <Card className="stat-card"><span className="stat-label">Trabalhos concluídos</span><div className="stat-value">{stats.completed}</div><div className="stat-accent" style={{ background: 'var(--info)' }} /></Card>
        </div>

        {error && <div className="alert" role="alert">{error}</div>}
        <Card className="table-card">
          <div className="table-card-header">
            <div>
              <h2>Registros da escola</h2>
              <p className="card-description">Dados carregados das fotografias cadastradas.</p>
            </div>
            <div className="search-field">
              <span className="search-icon"><Icon name="search" size={16} /></span>
              <Input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar por nome ou ID" aria-label="Buscar registros" />
            </div>
          </div>
          <div className="filter-bar">
            {(['all', 'pending', 'paid', 'completed'] as Filter[]).map((option) => (
              <Button key={option} size="sm" variant={filter === option ? 'primary' : 'ghost'} onClick={() => setFilter(option)}>
                {{ all: 'Todos', pending: 'Pendentes', paid: 'Pagos', completed: 'Concluídos' }[option]}
              </Button>
            ))}
          </div>
          {loading ? (
            <div className="empty-state"><p>Carregando registros...</p></div>
          ) : visibleRows.length === 0 ? (
            <div className="empty-state"><div className="empty-icon"><Icon name="check" size={22} /></div><h2>Nenhum registro encontrado</h2><p>Não há dados para os filtros selecionados.</p></div>
          ) : (
            <TableWrapper>
              <Table>
                <TableHead><TableRow><TableHeader>Identificação</TableHeader><TableHeader>Nome</TableHeader><TableHeader>Kit</TableHeader><TableHeader>Pagamento</TableHeader><TableHeader>Trabalho</TableHeader><TableHeader>Ações</TableHeader></TableRow></TableHead>
                <TableBody>
                  {visibleRows.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell><span className="record-id">{row.id.slice(0, 8)}...</span></TableCell>
                      <TableCell><div className="record-name">{row.crianca.nome}</div><div className="record-meta">Turma {row.crianca.turma}</div></TableCell>
                      <TableCell><Badge variant="info">Kit {row.kit}</Badge></TableCell>
                      <TableCell>{row.pago ? <Badge variant="success">Pago</Badge> : <Badge variant="warning">Pendente</Badge>}</TableCell>
                      <TableCell>{row.concluido ? <Badge variant="success">Concluído</Badge> : <Badge variant="neutral">Em andamento</Badge>}</TableCell>
                      <TableCell>
                        <div className="action-group">
                          <Button size="sm" variant={row.pago ? 'ghost' : 'secondary'} onClick={() => updateRecord(row.id, 'pago', 'Pagamento confirmado com sucesso.')} disabled={row.pago || updating !== null}>
                            <Icon name="check" size={14} />{row.pago ? 'Pago' : updating === `${row.id}:pago` ? 'Salvando...' : 'Confirmar pagamento'}
                          </Button>
                          <Button size="sm" variant={row.concluido ? 'ghost' : 'secondary'} onClick={() => updateRecord(row.id, 'concluido', 'Trabalho marcado como concluído.')} disabled={row.concluido || updating !== null}>
                            <Icon name="check" size={14} />{row.concluido ? 'Concluído' : updating === `${row.id}:concluido` ? 'Salvando...' : 'Concluir trabalho'}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableWrapper>
          )}
        </Card>
      </main>
      {toast && <div className="toast" role="status">{toast}</div>}
    </AuthenticatedShell>
  );
}
