# Comandos `curl` da API

Com a aplicação executando em `http://localhost:3000`, execute os comandos abaixo na ordem apresentada.

## Responsáveis

### Inserir responsável

```bash
curl -X POST 'http://localhost:3000/api/responsaveis' \
  -H 'Content-Type: application/json' \
  -d '{
    "nomeCompleto": "Maria da Silva",
    "telefone": "+55 11 99999-0000"
  }'
```

Copie o campo `id` da resposta para substituir `<RESPONSAVEL_ID>` nos comandos seguintes.

### Listar responsáveis

```bash
curl 'http://localhost:3000/api/responsaveis'
```

### Consultar responsável por ID

```bash
curl 'http://localhost:3000/api/responsaveis/01a27f4a-4570-73b4-a189-47d6f2b80497'
```

### Atualizar responsável

```bash
curl -X PATCH 'http://localhost:3000/api/responsaveis/01a27f4a-4570-73b4-a189-47d6f2b80497' \
  -H 'Content-Type: application/json' \
  -d '{
    "telefone": "+55 11 98888-1111"
  }'
```

### Excluir responsável

Execute somente depois de excluir as crianças e fotografias relacionadas.

```bash
curl -X DELETE 'http://localhost:3000/api/responsaveis/01a27f4a-4570-73b4-a189-47d6f2b80497'
```

## Escolas

### Inserir escola

```bash
curl -X POST 'http://localhost:3000/api/escolas' \
  -H 'Content-Type: application/json' \
  -d '{
    "nome": "Escola Central"
  }'
```

Copie o campo `id` da resposta para substituir `<ESCOLA_ID>` nos comandos de fotografia.

### Listar escolas

```bash
curl 'http://localhost:3000/api/escolas'
```

### Consultar escola por ID

```bash
curl 'http://localhost:3000/api/escolas/<ESCOLA_ID>'
```

### Listar fotografias da escola

```bash
curl 'http://localhost:3000/api/escolas/<ESCOLA_ID>/fotografias'
```

### Atualizar escola

```bash
curl -X PATCH 'http://localhost:3000/api/escolas/<ESCOLA_ID>' \
  -H 'Content-Type: application/json' \
  -d '{
    "nome": "Nova Escola Central"
  }'
```

### Excluir escola

```bash
curl -X DELETE 'http://localhost:3000/api/escolas/<ESCOLA_ID>'
```

## Crianças

### Inserir criança

```bash
curl -X POST 'http://localhost:3000/api/criancas' \
  -H 'Content-Type: application/json' \
  -d '{
    "nome": "João da Silva",
    "idResponsavel": "<RESPONSAVEL_ID>",
    "escola": "Escola Central",
    "turma": "3A",
    "ano": 2026
  }'
```

Copie o campo `id` da resposta para substituir `<CRIANCA_ID>` nos comandos seguintes.

### Listar crianças

```bash
curl 'http://localhost:3000/api/criancas'
```

### Consultar criança por ID

```bash
curl 'http://localhost:3000/api/criancas/<CRIANCA_ID>'
```

### Atualizar criança

```bash
curl -X PATCH 'http://localhost:3000/api/criancas/<CRIANCA_ID>' \
  -H 'Content-Type: application/json' \
  -d '{
    "turma": "3B",
    "escola": "Nova Escola Central"
  }'
```

### Excluir criança

Execute somente depois de excluir as fotografias relacionadas.

```bash
curl -X DELETE 'http://localhost:3000/api/criancas/<CRIANCA_ID>'
```

## Fotografias

### Inserir fotografia

Os valores válidos para `kit` são `1`, `2` e `3`.

```bash
curl -X POST 'http://localhost:3000/api/fotografias' \
  -H 'Content-Type: application/json' \
  -d '{
    "idCrianca": "<CRIANCA_ID>",
    "idResponsavel": "<RESPONSAVEL_ID>",
    "idEscola": "<ESCOLA_ID>",
    "kit": "1",
    "pago": false
  }'
```

Copie o campo `id` da resposta para substituir `<FOTOGRAFIA_ID>` nos comandos seguintes.

### Listar fotografias

```bash
curl 'http://localhost:3000/api/fotografias'
```

### Consultar fotografia por ID

```bash
curl 'http://localhost:3000/api/fotografias/<FOTOGRAFIA_ID>'
```

### Atualizar fotografia

```bash
curl -X PATCH 'http://localhost:3000/api/fotografias/<FOTOGRAFIA_ID>' \
  -H 'Content-Type: application/json' \
  -d '{
    "kit": "2",
    "pago": true
  }'
```

### Excluir fotografia

```bash
curl -X DELETE 'http://localhost:3000/api/fotografias/<FOTOGRAFIA_ID>'
```

## Ordem recomendada para exclusão

Como os relacionamentos usam `onDelete: Restrict`, exclua nesta ordem:

```bash
curl -X DELETE 'http://localhost:3000/api/fotografias/<FOTOGRAFIA_ID>'
curl -X DELETE 'http://localhost:3000/api/criancas/<CRIANCA_ID>'
curl -X DELETE 'http://localhost:3000/api/responsaveis/<RESPONSAVEL_ID>'
```
