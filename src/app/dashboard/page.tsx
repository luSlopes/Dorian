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
      .map((school) => ({
        id: school.id,
        name: school.nome,
        children: children.filter((child) => child.escola === school.nome)
          .length,
        records: photographs.filter(
          (photograph) => photograph.idEscola === school.id,
        ).length,
      }))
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
          <Card className="create-school-card">
            <form className="create-school-form" onSubmit={createSchool}>
              <div>
                <label className="field-label" htmlFor="school-name">
                  Nome da escola
                </label>
                <Input
                  id="school-name"
                  value={newSchoolName}
                  onChange={(event) => setNewSchoolName(event.target.value)}
                  placeholder="Ex.: Escola Primavera"
                  autoFocus
                />
              </div>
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
          </Card>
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
          <Card className="empty-state">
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
                  <Link
                    key={school.id}
                    href={`/dashboard/schools/${school.id}`}
                    className="ui-card school-card"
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
                      <span>
                        {school.records}{" "}
                        {school.records === 1 ? "registro" : "registros"}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </>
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
