"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function HomePage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(data?.error ?? "Não foi possível iniciar sua sessão.");
      }

      router.push("/dashboard");
      router.refresh();
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Não foi possível iniciar sua sessão.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-shell">
      <section className="login-panel" aria-label="Acesso">
        <div className="login-wrap">
          <Card className="login-card">
            <h1 className="login-title">Bem-vindo de volta</h1>
            <p className="login-description">
              Acesse seus registros escolares com segurança e clareza.
            </p>
            <form className="login-form" onSubmit={submit}>
              {error && (
                <div className="alert" role="alert">
                  {error}
                </div>
              )}
              <label className="field">
                <span className="field-label">Email</span>
                <Input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  autoComplete="email"
                  required
                />
              </label>
              <label className="field">
                <span className="field-label">Senha</span>
                <Input
                  type="password"
                  value={senha}
                  onChange={(event) => setSenha(event.target.value)}
                  autoComplete="current-password"
                  required
                />
              </label>
              <Button className="login-submit" type="submit" disabled={loading}>
                {loading ? "Entrando..." : "Entrar"}
              </Button>
            </form>
          </Card>
        </div>
      </section>
      <aside
        className="login-visual"
        aria-label="Fotografia de um homem usando uma câmera"
      >
        <img
          className="login-visual-image"
          src="https://images.unsplash.com/photo-1766039132515-ea88dc3950bd?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
          alt="Homem segurando uma câmera para tirar uma fotografia"
        />
        <div className="login-visual-copy">
          <p>Organize cada momento com clareza.</p>
        </div>
      </aside>
    </main>
  );
}
