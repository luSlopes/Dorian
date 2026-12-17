# Estado atual do sistema

Última atualização: 16/12/2026

Este documento serve como ponto de continuidade para a próxima sessão de desenvolvimento.

## Visão geral

O projeto possui uma aplicação Next.js com Bun, PostgreSQL e Prisma 8 em modo de contrato. A arquitetura do backend está organizada em módulos com `repository`, `service`, `controller` e rotas da API. A interface já permite autenticação, acesso ao dashboard, criação de escolas e consulta das fotografias agrupadas por escola.

## Backend implementado

- Autenticação com cadastro, login, consulta da sessão e logout.
- Senhas protegidas com Argon2i por meio de `Bun.password`.
- JWT emitido com `id` e `name` do usuário.
- Cookie `auth_token` configurado como `HttpOnly`, `SameSite=Lax` e `Secure` em requisições HTTPS.
- CRUD básico de responsáveis, crianças, fotografias e escolas.
- Rota `GET /api/escolas/:id/fotografias` para consultar as fotografias de uma escola.
- Validação dos corpos das requisições com Zod.
- Atualização de fotografia para marcar pagamento e conclusão.

## Modelo de dados atual

- `User`: usuário, nome e senha persistida em hash.
- `Responsavel 1:N Crianca`.
- `Crianca 1:1 Fotografia`.
- `Responsavel 1:N Fotografia`.
- `Escola 1:N Fotografia` por meio de `Fotografia.idEscola`.
- `Fotografia` possui `kit`, `pago` e `concluido`.

As migrations existentes estão em `migrations/app/`:

- `20261216T1535_baseline`
- `20261216T1608_add_photography_completion`
- `20261216T1633_align_photo_school_relations`

## Interface atual

- Landing page com login e imagem dividida em painel visual e card de autenticação.
- Dashboard com saudação do usuário autenticado.
- Header com perfil resumido e logout.
- Busca de escolas.
- Botão `Nova escola`, com contorno verde `#1ae572` e ícone de adição.
- Formulário para criar escolas pelo dashboard.
- Cards de escolas com quantidade de crianças e fotografias.
- Página individual da escola com tabela de fotografias, filtros e ações de pagamento/conclusão.
- Design system documentado em `docs/design-system.md`.

## Configuração do ambiente

`src/prisma/db.ts` seleciona a conexão conforme o ambiente:

- Produção: `DB_URL`.
- Desenvolvimento: `DB_URL_DEV`.

No `.env` atual, `DB_URL_DEV` aponta para o PostgreSQL local `vivia_db` e `DB_URL` está vazio. Antes de executar em produção, preencher `DB_URL` com a conexão real e configurar um `JWT_SECRET` seguro.

## Verificações realizadas

Os comandos abaixo estão passando:

```bash
bun run lint
bun test
```

Resultado atual: 15 testes passando e nenhuma falha. O lint ainda exibe somente o warning existente sobre o uso de `<img>` na tela de login.

## Pontos importantes para a próxima sessão

1. Confirmar no banco se todas as migrations foram aplicadas. A migration que adiciona `Fotografia.idEscola` exige atenção caso já existam fotografias sem escola; os registros antigos precisam ser associados antes de tornar o campo obrigatório.
2. Resolver a diferença entre o contrato Prisma e a validação de usuário: `User` no contrato possui `email` obrigatório, mas os schemas Zod e as rotas atuais trabalham apenas com `nome` e `senha`.
3. Adicionar autenticação/autorização às rotas de crianças, responsáveis, fotografias e escolas. Atualmente o cookie é validado pela UI, mas as rotas de domínio ainda não estão protegidas por usuário.
4. Criar a relação entre `User` e `Escola` para que cada usuário consulte somente suas escolas e fotografias autorizadas.
5. Associar crianças à entidade `Escola`. No momento, `Crianca.escola` ainda é um texto, enquanto `Fotografia.idEscola` usa a relação formal com `Escola`.
6. Atualizar o dashboard para não depender de dados globais quando a autorização por usuário estiver implementada.
7. Adicionar testes de autenticação, cookie, autorização, criação de escola e consulta filtrada de fotografias.
8. Substituir o `<img>` da tela de login por `next/image` ou decidir conscientemente manter a imagem externa e aceitar o warning do lint.
9. Implementar cadastro de usuário na interface, recuperação de senha, paginação e tratamento mais detalhado de erros.

## Comandos úteis

```bash
bun run dev
bun run lint
bun test
bun prisma migration status
bun prisma db migrate
```
