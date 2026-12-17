# DESIGN SYSTEM — SCHOOL OPERATIONS

**Versão:** 1.0  
**Tipo:** SaaS / Dashboard administrativo  
**Estética:** Minimalista, sofisticada e moderna  
**Referência visual:** Figma Dashboard, Linear e interfaces SaaS contemporâneas.

---

# 1. Conceito visual

A aplicação deve apresentar uma experiência administrativa moderna, com foco em consulta de registros e execução de ações operacionais.

A interface deve transmitir:

- Organização.
- Clareza.
- Confiabilidade.
- Simplicidade.
- Eficiência operacional.

## Princípios

1. Minimalismo: evitar elementos visuais desnecessários.
2. Hierarquia: informações importantes devem ser facilmente identificáveis.
3. Consistência: todas as páginas devem compartilhar os mesmos padrões.
4. Funcionalidade: as ações devem ser claras e acessíveis.
5. Discrição: utilizar cores de destaque apenas quando necessário.
6. Densidade controlada: apresentar informações suficientes sem sobrecarregar a interface.

# 2. Identidade visual

## 2.1 Paleta de cores

A identidade utiliza uma base neutra com azul como cor de destaque.

### Primary

| Token       | Hexadecimal | Aplicação              |
| ----------- | ----------- | ---------------------- |
| Primary 50  | #EAFBFE     | Background de destaque |
| Primary 100 | #D6F4FD     | Seleções               |
| Primary 500 | #07AFF8     | Elementos principais   |
| Primary 600 | #07AFF8     | Botões principais      |
| Primary 700 | #0589C4     | Hover                  |

### Neutral

| Token             | Hexadecimal | Aplicação                   |
| ----------------- | ----------- | --------------------------- |
| Background        | #F8F9FB     | Fundo da aplicação          |
| Surface           | #FFFFFF     | Cards e tabelas             |
| Surface Secondary | #F3F4F6     | Áreas secundárias           |
| Border            | #E8E9EE     | Bordas e divisores          |
| Text Primary      | #202127     | Títulos e textos principais |
| Text Secondary    | #737783     | Informações auxiliares      |
| Text Muted        | #A0A4AE     | Placeholders                |
| Sidebar           | #FFFFFF     | Navegação                   |

### Semantic Colors

| Token              | Hexadecimal | Aplicação          |
| ------------------ | ----------- | ------------------ |
| Success            | #16A36A     | Concluído          |
| Success Background | #EAF8F0     | Badge de conclusão |
| Warning            | #D99525     | Pendente           |
| Warning Background | #FFF6E5     | Badge de pendência |
| Danger             | #DC5555     | Erros              |
| Danger Background  | #FFF0F0     | Alertas            |
| Info               | #4786D9     | Informações        |

As cores semânticas devem ser utilizadas para comunicar estados, não como elementos decorativos.

# 3. Tipografia

**Fonte principal: Inter**

Utilizar uma tipografia limpa e moderna, com preferência por pesos 400, 500, 600 e 700.

| Elemento      | Tamanho | Peso |
| ------------- | ------- | ---- |
| Page Title    | 28px    | 600  |
| Section Title | 20px    | 600  |
| Card Title    | 16px    | 600  |
| Body          | 14px    | 400  |
| Body Emphasis | 14px    | 500  |
| Label         | 13px    | 500  |
| Caption       | 12px    | 400  |

Títulos devem possuir boa hierarquia, sem utilização excessiva de fontes grandes.

# 4. Espaçamento e dimensões

Utilizar escala de espaçamento baseada em múltiplos de 4px.

| Token | Valor |
| ----- | ----- |
| xs    | 4px   |
| sm    | 8px   |
| md    | 12px  |
| lg    | 16px  |
| xl    | 24px  |
| 2xl   | 32px  |
| 3xl   | 48px  |
| 4xl   | 64px  |

### Layout

- Altura padrão do header: 64px.
- Largura da sidebar: 240px.
- Padding do conteúdo principal: 32px.
- Padding interno dos cards: 20px.
- Espaçamento entre seções: 32px.
- Largura máxima do conteúdo: 1440px.

# 5. Componentes

## 5.1 Buttons

### Variantes

**Primary**

- Background: Primary 600.
- Texto: branco.
- Border radius: 8px.
- Altura: 40px.
- Hover: Primary 700.

**Secondary**

- Background: branco.
- Border: Border.
- Texto: Text Primary.
- Hover: Surface Secondary.

**Ghost**

- Background transparente.
- Texto: Text Secondary.
- Hover: Surface Secondary.

**Destructive**

- Background: Danger.
- Texto: branco.
- Utilização restrita a ações destrutivas.

### Estados

- Default.
- Hover.
- Active.
- Focus.
- Disabled.
- Loading.

Todos os botões devem apresentar feedback visual durante a execução de operações assíncronas.

## 5.2 Inputs

- Altura: 40px.
- Border radius: 8px.
- Border: 1px solid Border.
- Background: branco.
- Padding horizontal: 12px.

Focus:

- Border Primary 500.
- Ring discreto utilizando Primary 100.

## 5.3 Cards

- Background: Surface.
- Border: 1px solid Border.
- Border radius: 12px.
- Padding: 20px.
- Shadow: discreta ou inexistente.

Cards devem possuir uma aparência limpa, sem sombras exageradas.

## 5.4 Badges

Utilizar badges compactas para representar estados.

Exemplos:

- Pendente.
- Pago.
- Concluído.
- Em andamento.

Formato:

- Border radius: 6px.
- Padding: 4px 8px.
- Font size: 12px.
- Font weight: 500.

# 6. Estrutura das páginas

## 6.1 Login / Landing Page

Objetivo: oferecer uma entrada simples e profissional para a aplicação.

### Layout

- Fundo neutro.
- Logo no topo.
- Área de autenticação centralizada.
- Card de login com largura aproximada de 400px.
- Elementos visuais mínimos.

### Elementos

- Logotipo.
- Título: "Bem-vindo de volta".
- Subtítulo explicativo.
- Campo de e-mail.
- Campo de senha.
- Botão de autenticação.
- Link de recuperação de senha, caso exista esse recurso.

Evitar imagens genéricas, gradientes chamativos ou elementos decorativos excessivos.

## 6.2 Seleção de escolas

Objetivo: permitir que o usuário selecione uma escola para consultar seus registros.

### Layout

Header:

- Logo.
- Nome do sistema.
- Avatar do usuário.
- Menu de conta.

Conteúdo:

- Breadcrumb: Início.
- Título: "Suas escolas".
- Subtítulo: "Selecione uma escola para acessar seus registros."
- Campo de busca.
- Grid de cards de escolas.

### School Card

Cada card deve apresentar:

- Nome da escola.
- Identificação secundária, quando disponível.
- Quantidade de registros, caso essa informação esteja disponível.
- Indicador visual discreto de acesso.
- Ação para acessar a escola.

Interação:

- Hover discreto.
- Cursor pointer.
- Transição suave.
- Card inteiro clicável.

Utilizar grid responsivo:

- Desktop: 3 colunas.
- Tablet: 2 colunas.
- Mobile: 1 coluna.

## 6.3 Dashboard da escola

Esta é a principal página operacional do sistema.

### Estrutura

Header:

- Logo.
- Identificação da escola.
- Avatar e opções da conta.

Sidebar:

- Visão geral.
- Registros.
- Escolas (quando aplicável).
- Configurações (se implementadas).

Área principal:

- Breadcrumb.
- Título com nome da escola.
- Descrição.
- Indicadores resumidos.
- Área de filtros.
- Tabela de registros.

### Indicadores

Exibir cards compactos com:

- Total de registros.
- Pagamentos pendentes.
- Pagamentos confirmados.
- Trabalhos concluídos.

Os indicadores devem refletir os dados reais do banco, sem valores fictícios.

# 7. Tabela de registros

A tabela é o componente central da aplicação.

### Estrutura de colunas

| Coluna        | Descrição                  |
| ------------- | -------------------------- |
| Identificação | Identificador do registro  |
| Nome          | Nome associado ao registro |
| Data          | Data do registro           |
| Pagamento     | Estado do pagamento        |
| Trabalho      | Estado de conclusão        |
| Ações         | Operações disponíveis      |

Os campos devem ser adaptados ao schema real do banco de dados. Não inventar atributos inexistentes.

### Aparência

- Background branco.
- Border radius de 12px no container.
- Cabeçalho com fundo #FAFAFC.
- Divisores horizontais discretos.
- Altura das linhas entre 56px e 64px.
- Texto de 13px a 14px.
- Alinhamento consistente.
- Sem bordas verticais desnecessárias.

### Comportamento

- Hover discreto nas linhas.
- Ordenação por colunas relevantes.
- Paginação.
- Busca por nome ou identificador.
- Filtros por status.
- Indicador de carregamento.
- Estado vazio quando não houver registros.
- Estado de erro quando a consulta falhar.

# 8. Ações operacionais

Existem duas operações independentes.

## 8.1 Confirmar pagamento

Botão: "Confirmar pagamento"

Comportamento:

1. Usuário solicita a confirmação.
2. Sistema executa a operação no backend.
3. Backend valida a operação.
4. Banco de dados é atualizado.
5. Interface atualiza o status do pagamento.

Após sucesso:

- Badge verde: "Pago".
- Botão deixa de aparecer ou fica desabilitado, conforme a regra de negócio.

Durante a operação:

- Exibir loading no botão.
- Impedir cliques duplicados.

Em caso de erro:

- Exibir feedback por toast.
- Preservar o estado anterior.

## 8.2 Confirmar conclusão do trabalho

Botão: "Concluir trabalho"

Comportamento:

1. Usuário solicita a conclusão.
2. Sistema executa a operação no backend.
3. Backend valida a operação.
4. Banco de dados é atualizado.
5. Interface atualiza o status.

Após sucesso:

- Badge verde: "Concluído".
- Botão deixa de aparecer ou fica desabilitado.

As duas operações devem funcionar de maneira independente. Confirmar o pagamento não pode concluir automaticamente o trabalho, e vice-versa.

# 9. Feedback visual

Utilizar Toast para comunicar o resultado das ações.

Exemplos:

- "Pagamento confirmado com sucesso."
- "Trabalho marcado como concluído."
- "Não foi possível atualizar o registro."
- "Ocorreu um erro ao carregar os dados."

Modais de confirmação devem ser utilizados quando a operação for irreversível ou quando houver risco relevante de erro operacional.

# 10. Responsividade

### Desktop

- Sidebar fixa.
- Tabela completa.
- Cards de indicadores em linha.
- Conteúdo centralizado.

### Tablet

- Sidebar compacta ou recolhível.
- Grid de indicadores adaptado.
- Tabela com scroll horizontal quando necessário.

### Mobile

- Navegação compacta.
- Cards em coluna.
- Filtros adaptados.
- Tabela substituída por cards de registros quando necessário.
- Botões de ação acessíveis e com área de toque adequada.

# 11. Acessibilidade

- Contraste adequado.
- Navegação por teclado.
- Focus visível.
- Labels nos formulários.
- Ícones acompanhados de textos acessíveis.
- Estados semânticos não devem depender exclusivamente de cores.
- Respeitar prefers-reduced-motion.

# 12. Stack de implementação

- React.
- TypeScript.
- Tailwind CSS.
- Lucide React.
- Componentes reutilizáveis.
- Integração com a API backend existente.

A biblioteca de componentes deve ser escolhida considerando compatibilidade com a stack já instalada. Não introduzir dependências desnecessárias.

# 13. Organização sugerida

```text
src/
├── components/
│   ├── ui/
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── dialog.tsx
│   │   └── table.tsx
│   │
│   ├── layout/
│   │   ├── header.tsx
│   │   ├── sidebar.tsx
│   │   └── page-container.tsx
│   │
│   └── records/
│       ├── records-table.tsx
│       ├── record-actions.tsx
│       └── record-filters.tsx
│
├── pages/
│   ├── login/
│   ├── schools/
│   └── dashboard/
│
├── styles/
│   ├── globals.css
│   └── tokens.css
│
└── lib/
    └── utils.ts
```

# 14. Regras para o agente de programação

1. Este documento é a fonte de verdade visual da aplicação.
2. Antes de criar uma página, consulte os padrões definidos.
3. Não invente novas cores, fontes, espaçamentos ou estilos sem justificativa.
4. Priorize componentes reutilizáveis.
5. Não replique componentes já existentes.
6. Utilize os tokens de design em vez de valores arbitrários.
7. Mantenha consistência entre as três páginas.
8. Não introduza animações excessivas.
9. Não utilize dados fictícios na integração final.
10. Não altere as regras de negócio para atender a uma decisão visual.
11. Todas as ações devem possuir estados de loading, sucesso e erro.
12. Nunca simule uma confirmação de pagamento ou conclusão sem persistência bem-sucedida no backend.
13. Preserve a acessibilidade e a responsividade.
14. Caso seja necessário modificar o Design System, apresente a justificativa antes de alterar seus padrões.

# 15. Critérios de aceitação

- [ ] Identidade visual consistente.
- [ ] Login minimalista.
- [ ] Seleção de escolas intuitiva.
- [ ] Dashboard organizado.
- [ ] Tabela legível e funcional.
- [ ] Busca e filtros.
- [ ] Confirmação de pagamento independente.
- [ ] Confirmação de conclusão independente.
- [ ] Feedback de sucesso e erro.
- [ ] Responsividade.
- [ ] Acessibilidade básica.
- [ ] Nenhuma inconsistência visual entre páginas.
