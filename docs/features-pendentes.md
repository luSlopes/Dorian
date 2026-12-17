# Features pendentes

Este documento registra funcionalidades e ajustes que ainda precisam ser implementados para que o sistema esteja completo em produção.

## Prioridade alta

### Autorização nas rotas da API

As rotas de crianças, responsáveis e fotografias ainda podem ser acessadas sem validar o cookie `auth_token`. É necessário:

- Validar o JWT em todas as rotas protegidas.
- Retornar `401` quando não houver sessão válida.
- Retornar `403` quando o usuário não tiver permissão para a operação.
- Evitar que um usuário consulte ou altere dados de outro usuário.

### Associação entre usuário e escolas

A entidade `Escola` e a relação `Escola 1:N Fotografia` já existem no contrato e a UI já permite criar e consultar escolas. Ainda falta relacionar escolas aos usuários, proteger o acesso e concluir a migração dos dados legados. A entidade `Crianca` ainda mantém o campo textual `escola`, sem uma relação formal com `Escola`.

Implementar:

- Relacionamento entre `User` e `Escola`.
- Criação, edição e ativação/desativação de escolas.
- Filtragem dos dados por usuário e escola autorizada.

### Aplicação da migration de conclusão

O campo `Fotografia.concluido` foi adicionado ao contrato e possui migration criada, mas precisa ser aplicado no banco:

```bash
bun prisma db migrate
```

### Tratamento de erros e observabilidade

Os erros internos da API ainda retornam apenas `Erro interno do servidor.`. É necessário adicionar:

- Logs estruturados no backend.
- Identificador de correlação por requisição.
- Tratamento específico para erros de banco, JWT e conflito de dados.
- Monitoramento de falhas em produção.

## Prioridade média

### Cadastro de usuário pela interface

Existe a rota `/api/auth/register`, mas a UI possui apenas a tela de login. Criar uma tela de cadastro com:

- Nome de usuário.
- Senha e confirmação de senha.
- Validação de força da senha.
- Feedback de usuário já existente.

### Recuperação e alteração de senha

Ainda não existem:

- Recuperação de senha.
- Expiração ou revogação de sessões.
- Alteração de senha pelo usuário.
- Rotação de tokens.

### Proteção de sessão no servidor

A UI valida a sessão usando `/api/auth/me`, mas a autorização ainda não está centralizada em middleware ou helper reutilizável para páginas e APIs.

Implementar um guard compartilhado para:

- Rotas de API.
- Páginas protegidas.
- Redirecionamento de sessão expirada.

### Paginação, ordenação e filtros no backend

Busca e filtros atualmente são aplicados no cliente após carregar todos os registros. Para volumes maiores, implementar no backend:

- Paginação.
- Ordenação.
- Busca por nome e identificador.
- Filtros por pagamento e conclusão.

### Cadastro e edição operacional

A UI permite consultar e atualizar pagamento/conclusão, mas ainda não possui telas para:

- Criar crianças.
- Editar crianças.
- Criar fotografias.
- Editar responsáveis.
- Excluir registros com confirmação.

## Prioridade baixa

### Melhorias de experiência

- Toast reutilizável para feedbacks.
- Dialog de confirmação para ações irreversíveis.
- Skeleton loaders.
- Paginação visual.
- Estado offline e tentativa de repetição.
- Menu de perfil com informações da conta.

### Acessibilidade e qualidade visual

- Revisão completa de navegação por teclado.
- Testes de contraste automatizados.
- Testes em mobile e tablet.
- Testes com `prefers-reduced-motion`.

### Testes automatizados

Adicionar cobertura para:

- Login válido e inválido.
- Cadastro e conflito de nome.
- Verificação e expiração do JWT.
- Cookie de autenticação.
- Logout.
- Proteção das rotas privadas.
- Ações independentes de pagamento e conclusão.
- Estados vazios e erros da UI.

### Configuração de produção

Antes do deploy, revisar:

- `DB_URL` configurada no ambiente de produção.
- `DB_URL_DEV` restrita ao desenvolvimento.
- `JWT_SECRET` forte e armazenada em secret manager.
- HTTPS habilitado para cookies seguros.
- Política de CORS, se a UI e a API forem hospedadas em domínios diferentes.
- Processo de aplicação de migrations no deploy.

## Resumo

O fluxo básico de login, sessão, seleção de escolas e atualização de fotografias já está estruturado. Os principais pontos que impedem o uso seguro em produção são autorização por usuário, entidade de escola, aplicação da migration pendente e observabilidade dos erros.
