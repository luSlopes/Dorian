"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { AuthenticatedShell } from "@/components/layout/authenticated-shell";
import { Icon } from "@/components/layout/app-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableWrapper,
} from "@/components/ui/table";

interface Child {
  id: string;
  nome: string;
  escola: string;
  turma: string;
  ano: string;
}

interface Photograph {
  id: string;
  idCrianca: string;
  idResponsavel: string;
  idEscola: string;
  kit: "1" | "2" | "3";
  pago: boolean;
  concluido: boolean;
}

interface Responsible {
  id: string;
  nomeCompleto: string;
  telefone: string;
}

interface RecordRow extends Photograph {
  crianca: Child;
  responsavel: Responsible | undefined;
}

type Filter = "all" | "pending" | "paid" | "completed";
type InsertStep = "responsavel" | "crianca" | "produto";
type Kit = Photograph["kit"];

interface ResponsibleForm {
  nomeCompleto: string;
  telefone: string;
}

interface ChildForm {
  nome: string;
  turma: string;
  ano: string;
}

function formatBrazilianPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits ? `(${digits}` : "";
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function isBrazilianPhone(value: string) {
  return /^\([1-9]\d\) (?:\d{4}-\d{4}|9\d{4}-\d{4})$/.test(value);
}

export default function SchoolDashboardPage({
  params,
}: {
  params: Promise<{ school: string }>;
}) {
  const [schoolId, setSchoolId] = useState("");
  const [refreshToken, setRefreshToken] = useState(0);
  const [schoolName, setSchoolName] = useState("Escola");
  const [children, setChildren] = useState<Child[]>([]);
  const [responsaveis, setResponsaveis] = useState<Responsible[]>([]);
  const [photographs, setPhotographs] = useState<Photograph[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [updating, setUpdating] = useState<string | null>(null);
  const [showInsert, setShowInsert] = useState(false);
  const [insertStep, setInsertStep] = useState<InsertStep>("responsavel");
  const [insertLoading, setInsertLoading] = useState(false);
  const [insertError, setInsertError] = useState("");
  const [responsavelId, setResponsavelId] = useState("");
  const [criancaId, setCriancaId] = useState("");
  const [responsavelForm, setResponsavelForm] = useState<ResponsibleForm>({
    nomeCompleto: "",
    telefone: "",
  });
  const [criancaForm, setCriancaForm] = useState<ChildForm>({
    nome: "",
    turma: "",
    ano: "",
  });
  const [kit, setKit] = useState<Kit>("1");
  const [pago, setPago] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState<RecordRow | null>(null);
  const phoneError =
    responsavelForm.telefone.length > 0 &&
    !isBrazilianPhone(responsavelForm.telefone);

  useEffect(() => {
    params.then(({ school }) => setSchoolId(school));
  }, [params]);

  useEffect(() => {
    if (!schoolId) return;
    Promise.all([
      fetch(`/api/escolas/${schoolId}`),
      fetch("/api/criancas"),
      fetch("/api/responsaveis"),
      fetch(`/api/escolas/${schoolId}/fotografias`),
    ])
      .then(
        async ([
          schoolResponse,
          childrenResponse,
          responsaveisResponse,
          photographsResponse,
        ]) => {
          if (
            !schoolResponse.ok ||
            !childrenResponse.ok ||
            !responsaveisResponse.ok ||
            !photographsResponse.ok
          )
            throw new Error("Não foi possível carregar os registros.");
          return Promise.all([
            schoolResponse.json(),
            childrenResponse.json(),
            responsaveisResponse.json(),
            photographsResponse.json(),
          ]) as Promise<
            [{ nome: string }, Child[], Responsible[], Photograph[]]
          >;
        },
      )
      .then(
        ([
          loadedSchool,
          loadedChildren,
          loadedResponsaveis,
          loadedPhotographs,
        ]) => {
          setSchoolName(loadedSchool.nome);
          setChildren(loadedChildren);
          setResponsaveis(loadedResponsaveis);
          setPhotographs(
            loadedPhotographs.map((photograph) => ({
              ...photograph,
              concluido: photograph.concluido ?? false,
            })),
          );
        },
      )
      .catch(() =>
        setError("Não foi possível carregar os registros. Tente novamente."),
      )
      .finally(() => setLoading(false));
  }, [refreshToken, schoolId]);

  const rows = useMemo<RecordRow[]>(() => {
    const childrenById = new Map(children.map((child) => [child.id, child]));
    const responsaveisById = new Map(
      responsaveis.map((responsavel) => [responsavel.id, responsavel]),
    );
    return photographs
      .map((photograph) => ({
        ...photograph,
        crianca: childrenById.get(photograph.idCrianca),
        responsavel: responsaveisById.get(photograph.idResponsavel),
      }))
      .filter(
        (row): row is RecordRow & { crianca: Child } => Boolean(row.crianca),
      );
  }, [children, photographs, responsaveis]);

  const visibleRows = rows.filter((row) => {
    const matchesSearch =
      row.crianca.nome
        .toLocaleLowerCase("pt-BR")
        .includes(search.toLocaleLowerCase("pt-BR")) || row.id.includes(search);
    const matchesFilter =
      filter === "all" ||
      (filter === "pending" && !row.pago) ||
      (filter === "paid" && row.pago) ||
      (filter === "completed" && row.concluido);
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: rows.length,
    pending: rows.filter((row) => !row.pago).length,
    paid: rows.filter((row) => row.pago).length,
    completed: rows.filter((row) => row.concluido).length,
  };

  async function updateRecord(
    id: string,
    field: "pago" | "concluido",
    message: string,
  ) {
    setUpdating(`${id}:${field}`);
    setError("");
    try {
      const response = await fetch(`/api/fotografias/${id}`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: true }),
      });
      if (!response.ok)
        throw new Error("Não foi possível atualizar o registro.");
      const updated = (await response.json()) as Photograph;
      setPhotographs((current) =>
        current.map((photograph) =>
          photograph.id === id ? { ...photograph, ...updated } : photograph,
        ),
      );
      setToast(message);
      window.setTimeout(() => setToast(""), 3200);
    } catch (updateError) {
      setError(
        updateError instanceof Error
          ? updateError.message
          : "Não foi possível atualizar o registro.",
      );
    } finally {
      setUpdating(null);
    }
  }

  async function deleteRecord(id: string) {
    setUpdating(`${id}:delete`);
    setError("");
    try {
      const response = await fetch(`/api/fotografias/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (!response.ok) throw new Error("Não foi possível excluir o registro.");
      setPhotographs((current) =>
        current.filter((photograph) => photograph.id !== id),
      );
      setRecordToDelete(null);
      setToast("Registro excluído com sucesso.");
      window.setTimeout(() => setToast(""), 3200);
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Não foi possível excluir o registro.",
      );
    } finally {
      setUpdating(null);
    }
  }

  function closeInsertForm() {
    setShowInsert(false);
    setInsertStep("responsavel");
    setInsertError("");
    setResponsavelId("");
    setCriancaId("");
    setResponsavelForm({ nomeCompleto: "", telefone: "" });
    setCriancaForm({ nome: "", turma: "", ano: "" });
    setKit("1");
    setPago(false);
  }

  function openInsertForm() {
    setInsertError("");
    setInsertStep("responsavel");
    setShowInsert(true);
  }

  async function submitResponsible(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isBrazilianPhone(responsavelForm.telefone)) return;
    setInsertLoading(true);
    setInsertError("");
    try {
      const response = await fetch("/api/responsaveis", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(responsavelForm),
      });
      if (!response.ok)
        throw new Error("Não foi possível cadastrar o responsável.");
      const responsible = (await response.json()) as { id: string };
      setResponsavelId(responsible.id);
      setInsertStep("crianca");
    } catch (submitError) {
      setInsertError(
        submitError instanceof Error
          ? submitError.message
          : "Não foi possível cadastrar o responsável.",
      );
    } finally {
      setInsertLoading(false);
    }
  }

  async function submitChild(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!responsavelId || !schoolId) return;
    setInsertLoading(true);
    setInsertError("");
    try {
      const response = await fetch("/api/criancas", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nome: criancaForm.nome,
          turma: criancaForm.turma,
          ano: criancaForm.ano,
          idResponsavel: responsavelId,
          escola: schoolName,
        }),
      });
      if (!response.ok)
        throw new Error("Não foi possível cadastrar a criança.");
      const child = (await response.json()) as { id: string };
      setCriancaId(child.id);
      setInsertStep("produto");
    } catch (submitError) {
      setInsertError(
        submitError instanceof Error
          ? submitError.message
          : "Não foi possível cadastrar a criança.",
      );
    } finally {
      setInsertLoading(false);
    }
  }

  async function submitPhotograph(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!responsavelId || !criancaId || !schoolId) return;
    setInsertLoading(true);
    setInsertError("");
    try {
      const response = await fetch("/api/fotografias", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idCrianca: criancaId,
          idResponsavel: responsavelId,
          idEscola: schoolId,
          kit,
          pago,
          concluido: false,
        }),
      });
      if (!response.ok)
        throw new Error("Não foi possível cadastrar a fotografia.");
      const photograph = (await response.json()) as Photograph;
      setPhotographs((current) => [
        ...current,
        { ...photograph, concluido: photograph.concluido ?? false },
      ]);
      closeInsertForm();
      setRefreshToken((current) => current + 1);
      setToast("Fotografia inserida com sucesso.");
      window.setTimeout(() => setToast(""), 3200);
    } catch (submitError) {
      setInsertError(
        submitError instanceof Error
          ? submitError.message
          : "Não foi possível cadastrar a fotografia.",
      );
    } finally {
      setInsertLoading(false);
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
            <p className="page-subtitle">
              Acompanhe pagamentos e conclusão dos trabalhos.
            </p>
          </div>
        </div>

        <div className="stats-grid">
          <Card className="stat-card stat-card-total">
            <span className="stat-label">Total de registros</span>
            <div className="stat-value">{stats.total}</div>
            <div className="stat-accent" />
          </Card>
          <Card className="stat-card stat-card-pending">
            <span className="stat-label">Pagamentos pendentes</span>
            <div className="stat-value">{stats.pending}</div>
            <div className="stat-accent" />
          </Card>
          <Card className="stat-card stat-card-paid">
            <span className="stat-label">Pagamentos confirmados</span>
            <div className="stat-value">{stats.paid}</div>
            <div className="stat-accent" />
          </Card>
          <Card className="stat-card stat-card-completed">
            <span className="stat-label">Trabalhos concluídos</span>
            <div className="stat-value">{stats.completed}</div>
            <div className="stat-accent" />
          </Card>
        </div>

        {error && (
          <div className="alert" role="alert">
            {error}
          </div>
        )}
        <Card className="table-card">
          <div className="table-card-header">
            <div>
              <h2>Registros da escola</h2>
              <p className="card-description">
                Dados carregados das fotografias cadastradas.
              </p>
            </div>
            <div className="table-card-actions">
              <div className="search-field">
                <span className="search-icon">
                  <Icon name="search" size={16} />
                </span>
                <Input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Buscar por nome"
                  aria-label="Buscar registros"
                />
              </div>
              <Button
                type="button"
                onClick={showInsert ? closeInsertForm : openInsertForm}
              >
                <Icon name="plus" size={16} />
                Inserir registro
              </Button>
            </div>
          </div>
          {showInsert && (
            <div className="modal-backdrop" role="presentation">
              <div
                className="insert-photo-panel"
                role="dialog"
                aria-modal="true"
                aria-labelledby="insert-record-title"
              >
                <div className="insert-photo-heading">
                  <div>
                    <p className="eyebrow">Novo registro</p>
                  </div>
                  <div className="insert-photo-modal-actions">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="modal-close-button"
                      aria-label="Fechar"
                      title="Fechar"
                      onClick={closeInsertForm}
                    >
                      <Icon name="x" size={18} />
                    </Button>
                  </div>
                </div>
                {insertError && (
                  <div className="alert" role="alert">
                    {insertError}
                  </div>
                )}

                {insertStep === "responsavel" && (
                  <form
                    className="insert-photo-form"
                    onSubmit={submitResponsible}
                  >
                    <div className="insert-photo-fields">
                      <label className="field">
                        <span className="field-label">
                          Nome completo do responsável
                        </span>
                        <Input
                          value={responsavelForm.nomeCompleto}
                          onChange={(event) =>
                            setResponsavelForm((current) => ({
                              ...current,
                              nomeCompleto: event.target.value,
                            }))
                          }
                          required
                        />
                      </label>
                      <label className="field">
                        <span className="field-label">Telefone</span>
                        <Input
                          value={responsavelForm.telefone}
                          onChange={(event) =>
                            setResponsavelForm((current) => ({
                              ...current,
                              telefone: formatBrazilianPhone(
                                event.target.value,
                              ),
                            }))
                          }
                          placeholder="(11) 99999-9999"
                          inputMode="tel"
                          aria-invalid={phoneError}
                          required
                        />
                        {phoneError && (
                          <span className="field-error" role="alert">
                            Informe um telefone brasileiro válido.
                          </span>
                        )}
                      </label>
                    </div>
                    <div className="insert-photo-actions">
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={closeInsertForm}
                      >
                        Cancelar
                      </Button>
                      <Button
                        type="submit"
                        disabled={insertLoading || phoneError}
                      >
                        {insertLoading ? "Salvando..." : "Continuar"}
                      </Button>
                    </div>
                  </form>
                )}

                {insertStep === "crianca" && (
                  <form className="insert-photo-form" onSubmit={submitChild}>
                    <div className="insert-photo-fields">
                      <label className="field">
                        <span className="field-label">Nome da criança</span>
                        <Input
                          value={criancaForm.nome}
                          onChange={(event) =>
                            setCriancaForm((current) => ({
                              ...current,
                              nome: event.target.value,
                            }))
                          }
                          required
                        />
                      </label>
                      <label className="field">
                        <span className="field-label">Turma</span>
                        <Input
                          value={criancaForm.turma}
                          onChange={(event) =>
                            setCriancaForm((current) => ({
                              ...current,
                              turma: event.target.value,
                            }))
                          }
                          required
                        />
                      </label>
                      <label className="field">
                        <span className="field-label">Ano</span>
                        <Input
                          type="text"
                          maxLength={255}
                          value={criancaForm.ano}
                          onChange={(event) =>
                            setCriancaForm((current) => ({
                              ...current,
                              ano: event.target.value,
                            }))
                          }
                          required
                        />
                      </label>
                      <label className="field">
                        <span className="field-label">Escola</span>
                        <Input
                          value={schoolName}
                          readOnly
                          aria-readonly="true"
                        />
                      </label>
                    </div>
                    <div className="insert-photo-actions">
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => setInsertStep("responsavel")}
                      >
                        Voltar
                      </Button>
                      <Button type="submit" disabled={insertLoading}>
                        {insertLoading ? "Salvando..." : "Continuar"}
                      </Button>
                    </div>
                  </form>
                )}

                {insertStep === "produto" && (
                  <form
                    className="insert-photo-form"
                    onSubmit={submitPhotograph}
                  >
                    <fieldset className="kit-fieldset">
                      <legend className="field-label">Kit do produto</legend>
                      <div
                        className="kit-options"
                        role="radiogroup"
                        aria-label="Kit do produto"
                      >
                        {(["1", "2", "3"] as Kit[]).map((option) => (
                          <label
                            className={`kit-option${kit === option ? " kit-option-selected" : ""}`}
                            key={option}
                          >
                            <input
                              type="radio"
                              name="kit"
                              value={option}
                              checked={kit === option}
                              onChange={() => setKit(option)}
                            />
                            <span>Kit {option}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                    <label
                      className={`payment-switch${pago ? " payment-switch-on" : ""}`}
                    >
                      <input
                        type="checkbox"
                        checked={pago}
                        onChange={(event) => setPago(event.target.checked)}
                      />
                      <span className="payment-switch-track" aria-hidden="true">
                        <span className="payment-switch-thumb" />
                      </span>
                      <span>Pagamento recebido</span>
                    </label>
                    <div className="insert-photo-actions">
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() => setInsertStep("crianca")}
                      >
                        Voltar
                      </Button>
                      <Button type="submit" disabled={insertLoading}>
                        {insertLoading ? "Salvando..." : "Inserir"}
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          )}
          <div className="filter-bar">
            {(["all", "pending", "paid", "completed"] as Filter[]).map(
              (option) => (
                <Button
                  key={option}
                  size="sm"
                  variant={filter === option ? "primary" : "ghost"}
                  onClick={() => setFilter(option)}
                >
                  {
                    {
                      all: "Todos",
                      pending: "Pendentes",
                      paid: "Pagos",
                      completed: "Concluídos",
                    }[option]
                  }
                </Button>
              ),
            )}
          </div>
          {loading ? (
            <div className="empty-state">
              <p>Carregando registros...</p>
            </div>
          ) : visibleRows.length === 0 ? (
            <div className="empty-state">
              <h2>Nenhum registro encontrado</h2>
              <p>Não há dados para os filtros selecionados.</p>
            </div>
          ) : (
            <TableWrapper>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableHeader>Nome</TableHeader>
                    <TableHeader>Responsável</TableHeader>
                    <TableHeader>Telefone</TableHeader>
                    <TableHeader>Kit</TableHeader>
                    <TableHeader>Pagamento</TableHeader>
                    <TableHeader>Trabalho</TableHeader>
                    <TableHeader aria-label="Ações" />
                  </TableRow>
                </TableHead>
                <TableBody>
                  {visibleRows.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell>
                        <div className="record-name">{row.crianca.nome}</div>
                        <div className="record-meta">
                          {row.crianca.turma}-{row.crianca.ano}
                        </div>
                      </TableCell>
                      <TableCell>
                        {row.responsavel?.nomeCompleto ?? "Não informado"}
                      </TableCell>
                      <TableCell>
                        {row.responsavel?.telefone ?? "Não informado"}
                      </TableCell>
                      <TableCell>
                        <Badge variant="info">Kit {row.kit}</Badge>
                      </TableCell>
                      <TableCell>
                        {row.pago ? (
                          <Badge className="status-paid" variant="success">
                            Pago
                          </Badge>
                        ) : (
                          <Badge className="status-pending" variant="warning">
                            Pendente
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        {row.concluido ? (
                          <Badge className="status-completed" variant="success">
                            Concluído
                          </Badge>
                        ) : (
                          <Badge
                            className="status-in-progress"
                            variant="neutral"
                          >
                            Em andamento
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="action-group">
                          {!row.pago && (
                            <Button
                              className="payment-action-button"
                              size="sm"
                              variant="secondary"
                              onClick={() =>
                                updateRecord(
                                  row.id,
                                  "pago",
                                  "Pagamento confirmado com sucesso.",
                                )
                              }
                              disabled={updating !== null}
                            >
                              <Icon name="banknote-arrow-down" size={16} />
                              {updating === `${row.id}:pago`
                                ? "Salvando..."
                                : "Confirmar pagamento"}
                            </Button>
                          )}
                          <Button
                            size="icon"
                            variant={row.concluido ? "ghost" : "secondary"}
                            className="complete-action-button"
                            type="button"
                            aria-label={
                              row.concluido
                                ? "Trabalho concluído"
                                : "Concluir trabalho"
                            }
                            title={
                              row.concluido
                                ? "Trabalho concluído"
                                : "Concluir trabalho"
                            }
                            onClick={() =>
                              updateRecord(
                                row.id,
                                "concluido",
                                "Trabalho marcado como concluído.",
                              )
                            }
                            disabled={row.concluido || updating !== null}
                          >
                            <Icon name="check" size={14} />
                          </Button>
                          <Button
                            type="button"
                            size="icon"
                            variant="destructive"
                            className="delete-action-button"
                            aria-label="Excluir registro"
                            title="Excluir registro"
                            onClick={() => setRecordToDelete(row)}
                            disabled={updating !== null}
                          >
                            <Icon name="trash" size={16} />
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
      {recordToDelete && (
        <div className="modal-backdrop" role="presentation">
          <div
            className="confirmation-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-record-title"
          >
            <h2 id="delete-record-title">Tem certeza?</h2>
            <p>
              O registro de <strong>{recordToDelete.crianca.nome}</strong> será
              excluído permanentemente.
            </p>
            <div className="confirmation-modal-actions">
              <Button
                type="button"
                variant="ghost"
                onClick={() => setRecordToDelete(null)}
                disabled={updating !== null}
              >
                Cancelar
              </Button>
              <Button
                type="button"
                variant="destructive"
                onClick={() => deleteRecord(recordToDelete.id)}
                disabled={updating !== null}
              >
                Excluir registro
              </Button>
            </div>
          </div>
        </div>
      )}
      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </AuthenticatedShell>
  );
}
