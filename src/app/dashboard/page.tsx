"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  AuthenticatedShell,
  useSession,
} from "@/components/layout/authenticated-shell";
import { Icon } from "@/components/layout/app-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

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
}

interface SchoolSummary {
  id: string;
  name: string;
  children: number;
  records: number;
}

export default function DashboardPage() {
  const [schoolsData, setSchoolsData] = useState<
    Array<{ id: string; nome: string }>
  >([]);
  const [children, setChildren] = useState<Child[]>([]);
  const [photographs, setPhotographs] = useState<Photograph[]>([]);
  const [search, setSearch] = useState("");
  const [newSchoolName, setNewSchoolName] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [creating, setCreating] = useState(false);
  const [schoolToDelete, setSchoolToDelete] = useState<SchoolSummary | null>(null);
  const [deletingSchool, setDeletingSchool] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      fetch("/api/escolas"),
      fetch("/api/criancas"),
      fetch("/api/fotografias"),
    ])
      .then(
        async ([schoolsResponse, childrenResponse, photographsResponse]) => {
          if (
            !schoolsResponse.ok ||
            !childrenResponse.ok ||
            !photographsResponse.ok
          )
            throw new Error("Não foi possível carregar as escolas.");
          return Promise.all([
            schoolsResponse.json(),
            childrenResponse.json(),
            photographsResponse.json(),
          ]) as Promise<
            [{ id: string; nome: string }[], Child[], Photograph[]]
          >;
        },
      )
      .then(([loadedSchools, loadedChildren, loadedPhotographs]) => {
        setSchoolsData(loadedSchools);
        setChildren(loadedChildren);
        setPhotographs(loadedPhotographs);
      })
      .catch(() =>
        setError("Não foi possível carregar as escolas. Tente novamente."),
      )
      .finally(() => setLoading(false));
  }, []);

  const schools = useMemo<SchoolSummary[]>(() => {
    return schoolsData
      .map((school) => {
        const schoolPhotographs = photographs.filter(
          (photograph) => photograph.idEscola === school.id,
        );
        const registeredChildren = new Set(
          schoolPhotographs.map((photograph) => photograph.idCrianca),
        );

        return {
          id: school.id,
          name: school.nome,
          children: children.filter((child) => registeredChildren.has(child.id))
            .length,
          records: schoolPhotographs.length,
        };
      })
      .sort((left, right) => left.name.localeCompare(right.name, "pt-BR"));
  }, [children, photographs, schoolsData]);

  const filteredSchools = schools.filter((school) =>
    school.name
      .toLocaleLowerCase("pt-BR")
      .includes(search.toLocaleLowerCase("pt-BR")),
  );

  async function createSchool(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!newSchoolName.trim()) return;
    setCreating(true);
    setError("");
    try {
      const response = await fetch("/api/escolas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome: newSchoolName.trim() }),
      });
      if (!response.ok) throw new Error("Não foi possível criar a escola.");
      const school = (await response.json()) as { id: string; nome: string };
      setSchoolsData((current) => [...current, school]);
      setNewSchoolName("");
      setShowCreate(false);
    } catch (createError) {
      setError(
        createError instanceof Error
          ? createError.message
          : "Não foi possível criar a escola.",
      );
    } finally {
      setCreating(false);
    }
  }

  async function deleteSchool() {
    if (!schoolToDelete) return;
    setDeletingSchool(true);
    setError("");
    try {
      const response = await fetch(`/api/escolas/${schoolToDelete.id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Não foi possível excluir a escola.");
      setSchoolsData((current) =>
        current.filter((school) => school.id !== schoolToDelete.id),
      );
      setPhotographs((current) =>
        current.filter((photograph) => photograph.idEscola !== schoolToDelete.id),
      );
      setSchoolToDelete(null);
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Não foi possível excluir a escola.",
      );
    } finally {
      setDeletingSchool(false);
    }
  }

  return (
    <AuthenticatedShell>
      <main className="page-container">
        <div className="breadcrumb">
          <span className="breadcrumb-current">Início</span>
        </div>
        <div className="page-heading">
          <div>
            <GreetingTitle />
            <p className="page-subtitle">
              Selecione uma escola para acessar seus registros.
            </p>
          </div>
        </div>

        <div className="toolbar">
          <div className="search-field">
            <span className="search-icon">
              <Icon name="search" size={16} />
            </span>
            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Buscar escola"
              aria-label="Buscar escola"
            />
          </div>
          <div className="school-toolbar-actions">
            <span className="muted">
              {schools.length}{" "}
              {schools.length === 1 ? "escola ativa" : "escolas ativas"}
            </span>
            <Button
              className="new-school-button"
              onClick={() => setShowCreate((current) => !current)}
            >
              <Icon name="plus" size={16} /> Nova escola
            </Button>
          </div>
        </div>

        {showCreate && (
          <div className="modal-backdrop" role="presentation">
            <section
              className="confirmation-modal create-school-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="create-school-title"
            >
              <button
                type="button"
                className="modal-close-button"
                aria-label="Fechar"
                onClick={() => setShowCreate(false)}
              >
                <Icon name="x" size={18} />
              </button>
              <h2 id="create-school-title">Nova escola</h2>
              <form className="create-school-form" onSubmit={createSchool}>
                <label className="field" htmlFor="school-name">
                  <span className="field-label">Nome da escola</span>
                  <Input
                    id="school-name"
                    value={newSchoolName}
                    onChange={(event) => setNewSchoolName(event.target.value)}
                    placeholder="Ex.: Escola Primavera"
                    autoFocus
                    required
                  />
                </label>
                <div className="create-school-actions">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setShowCreate(false)}
                  >
                    Cancelar
                  </Button>
                  <Button type="submit" disabled={creating}>
                    {creating ? "Criando..." : "Criar escola"}
                  </Button>
                </div>
              </form>
            </section>
          </div>
        )}

        {error && (
          <div className="alert" role="alert">
            {error}
          </div>
        )}
        {loading ? (
          <Card className="empty-state">
            <p>Carregando escolas...</p>
          </Card>
        ) : schools.length === 0 ? (
          <Card className="empty-state empty-schools-state">
            <div className="empty-icon">
              <Icon name="school" size={22} />
            </div>
            <h2>Não há nenhuma escola criada</h2>
            <p>Quando houver registros escolares, eles aparecerão aqui.</p>
          </Card>
        ) : (
          <>
            {filteredSchools.length === 0 ? (
              <Card className="empty-state">
                <p>Nenhuma escola corresponde à busca.</p>
              </Card>
            ) : (
              <div className="school-grid">
                {filteredSchools.map((school) => (
                  <div
                    key={school.id}
                    className="ui-card school-card"
                  >
                    <Link
                      href={`/dashboard/schools/${school.id}`}
                      className="school-card-link"
                    >
                      <div className="school-card-top">
                        <div className="school-icon">
                          <Icon name="school" size={20} />
                        </div>
                        <Icon name="arrow" size={17} />
                      </div>
                      <h2 className="card-title">{school.name}</h2>
                      <p className="card-description">
                        Registros escolares ativos
                      </p>
                      <div className="school-card-footer">
                        <span>
                          {school.children}{" "}
                          {school.children === 1 ? "criança" : "crianças"}
                        </span>
                      </div>
                    </Link>
                    <Button
                      type="button"
                      size="icon"
                      className="school-delete-button"
                      aria-label={`Excluir escola ${school.name}`}
                      title="Excluir escola"
                      onClick={() => setSchoolToDelete(school)}
                    >
                      <Icon name="trash" size={16} />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {schoolToDelete && (
          <div className="modal-backdrop" role="presentation">
            <section
              className="confirmation-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="delete-school-title"
            >
              <button
                type="button"
                className="modal-close-button"
                aria-label="Fechar"
                onClick={() => setSchoolToDelete(null)}
              >
                <Icon name="x" size={18} />
              </button>
              <h2 id="delete-school-title">Excluir escola?</h2>
              <p>
                A escola <strong>{schoolToDelete.name}</strong> e todos os seus
                registros serão excluídos permanentemente.
              </p>
              <div className="confirmation-modal-actions">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setSchoolToDelete(null)}
                  disabled={deletingSchool}
                >
                  Cancelar
                </Button>
                <Button
                  type="button"
                  variant="destructive"
                  onClick={deleteSchool}
                  disabled={deletingSchool}
                >
                  {deletingSchool ? "Excluindo..." : "Excluir escola"}
                </Button>
              </div>
            </section>
          </div>
        )}
      </main>
    </AuthenticatedShell>
  );
}

function GreetingTitle() {
  const session = useSession();
  const name = session?.name.split(" ")[0];
  return (
    <h1 className="page-title dashboard-greeting">Olá, {name ?? "usuário"}</h1>
  );
}
