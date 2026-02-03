# Planejamento completo — MVP Presta

Este documento consolida as regras em `.cursor/rules` e o estado atual do repositório para definir um plano de implementação do MVP: **apenas features básicas**, com código organizado, testado e escalável.

---

## 0. Definição e decisões do projeto (fonte de verdade)

**Presta** é um aplicativo de avaliação de produtos que funciona da seguinte forma:

- O usuário pode utilizar a **câmera do celular** para **escanear um produto** e **escrever uma avaliação** sobre ele.
- O usuário pode utilizar a **câmera do celular** para **escanear um produto** e **ler as avaliações** daquele produto.

**Decisões confirmadas (refletidas em .cursor/rules):**

| Dúvida | Resposta |
|--------|----------|
| Autenticação | Para avaliar precisa estar logado. Para ver avaliações, não precisa. |
| Multi-tenant | App único para todos os usuários. |
| Tecnologia de escaneamento | Código de barras; possivelmente QR code no futuro. |
| Páginas principais | Home (feed de avaliações), Escanear produto, Minhas avaliações, Perfil do usuário. Parecido com Desrotulando, focado em avaliações (não só "saúde"). |
| Entidades principais | Produto (escaneado), Avaliação (nota + texto), Usuário (quem avalia). Outras se forem importantes. |
| Informações do produto | Os próprios usuários alimentam o app. Sem múltiplas versões do mesmo produto (mesmo barcode = um produto). Novas avaliações vão para o já criado. |
| Funcionalidades extras | Rating (1–5) e comentários. Futuro: fotos na avaliação e interações (curtir/responder). |

---

## 1. Referência às regras (.cursor/rules)

### 1.1 presta-core.mdc (sempre aplicar)
- **Produto:** escanear por código de barras; escrever e ler avaliações (rating 1–5 + comentário).
- **Regras de negócio:** avaliar exige login; ver avaliações não; mesmo barcode = mesmo produto.
- **Stack:** Vite + React 18 + TypeScript + Tailwind + shadcn/ui + Supabase.
- **Fluxo obrigatório:** Componente → Hook → Service (Supabase). Componentes nunca usam `supabase.from()` direto.
- **Estrutura:** `pages/`, `components/{domain}/`, `components/common/`, `components/ui/` (não editar), `hooks/`, `lib/services/`, `contexts/`, `i18n/translations/`, `types/`.
- **Regras absolutas:** named exports; sem `any`; logger em vez de console; secureStorage em vez de localStorage; footer de dialog estilizado (sem `<DialogFooter>`); tokens de cor (muted-foreground, secondary/50, etc.); verificação tsc → test:run → lint → build.

### 1.2 presta-code.mdc (código TS/TSX)
- Tipos em `src/types/`: entidade base, `*Create`, `*Update`, `*WithDetails`, `*Input` (Zod).
- Logger: `@/lib/logger`; storage: `@/lib/storage/secureStorage`.
- Config em `src/lib/config/`: rating, scanner, review (nunca hardcoded).
- i18n: pt.ts e en.ts com mesmas chaves/ordem; UI sem texto hardcoded.
- Validação Zod em `src/lib/validators/`; schemas com `z.infer` para tipos.
- Erros: try/catch + toast (sonner) + logger.error; sucesso com toast.success.
- TanStack Query: queryKeys centralizados; hooks usam service como queryFn.

### 1.3 presta-tests.mdc
- Teste falha → primeiro investigar se o código está errado.
- Não usar `toBeDefined()`/`toBeTruthy()` como critério; usar `toBe`/`toEqual` e comportamento observável.
- Mocks centralizados em `@/test/mocks` (nunca inline).
- Testes co-localizados: `arquivo.test.ts` / `ComponentName.test.tsx`.
- Cobertura 100% em lib, hooks, components, contexts, pages (exclusões só em vitest.config).

### 1.4 presta-ui.mdc
- Tom: sério, profissional, claro.
- Nomenclatura: `*FormDialog`, `*ViewDialog`, `*Card`, `*List`, `*Section`, `*Scanner`, `*Stars`, etc.; nunca `*Manager`, `*Container`, `*Modal`, `*Form` (para dialogs), `*Wrapper`.
- Tokens de cor obrigatórios; padrão de Dialog com header/content/footer estilizado.
- ConfirmDialog para exclusão; RatingStars com size; a11y: aria-label em botões de ícone, Label+Input pareados.

---

## 2. Estado atual do projeto (resumo)

| Área | Existe | Observação |
|------|--------|------------|
| Estrutura pastas | Sim | Falta `lib/config/`, `lib/validators/`, `test/mocks/` |
| Tipos Product/Review/User | Parcial | Product sem `brand`, `average_rating`, `review_count`; Review sem `ReviewWithUser`; User sem `name`/`avatar_url` |
| Services product/review | Sim | Seguem fluxo; productService sem “get or create by barcode” |
| Hooks useProducts/useReviews | Sim | Estado local; não usam TanStack Query |
| AuthContext | Sim | user: id + email |
| LanguageProvider (i18n) | Sim | `t` é objeto (ex.: `t.home.title`), não função `t('chave')` |
| Páginas Home, Scan, MyReviews, Profile | Sim | Home com dados dummy; Scan com placeholder |
| ScanView / useScanner | Parcial | Placeholder UI; useScanner sem biblioteca de câmera/barcode |
| ConfirmDialog, RatingStars | Sim | RatingStars usa amber-500 (regra: yellow-400) |
| Logger, secureStorage, supabase | Sim | — |
| Vitest | Sim | setup.ts; sem vitest.config.ts; sem coverage; passWithNoTests |
| Sonner (toast) | Não | Não está em package.json |
| Zod | Não | Não está em package.json |
| TanStack Query | Não | Não está em package.json |
| test/mocks | Não | Pasta não existe |
| Dialog padrão UI | Parcial | ConfirmDialog não segue exatamente o layout (DialogContent className, etc.) |

---

## 3. Escopo do MVP (apenas o básico)

- **Escaneamento:** usuário abre Scan → usa câmera para ler código de barras → obtém barcode (uma biblioteca JS para barcode no navegador).
- **Produto:** por barcode: buscar produto existente ou criar um novo (nome editável pelo usuário no MVP, ex.: “Produto EAN 7891234567890” ou input simples). Garantir unicidade por barcode.
- **Avaliações:** listar por produto; listar “minhas avaliações” (usuário logado); criar avaliação (rating 1–5 + comentário, usuário logado); validação Zod; toast em sucesso/erro.
- **Autenticação:** login (email/senha) e logout; Profile com estado de login e botão sair; proteger “escrever avaliação” por login.
- **Visualização sem login:** Home com avaliações recentes (ou por produto); ver lista de avaliações de um produto sem estar logado.
- **i18n:** pt e en com mesmas chaves; troca de idioma no Profile (ou onde fizer sentido).
- **Sem fotos, sem curtir/responder, sem QR code:** deixados para fora do MVP.

---

## 4. Decisões do projeto (confirmadas — refletidas em .cursor/rules)

As decisões estão na **seção 0** deste documento e em **presta-core.mdc** (tabela "Decisões do projeto"). Resumo: avaliar exige login; ver avaliações não; app único; escaneamento por código de barras (QR no futuro); páginas Home, Escanear, Minhas avaliações, Perfil; entidades Produto, Avaliação, Usuário; usuários alimentam o app sem duplicar produto (mesmo barcode = um produto); rating e comentários hoje; fotos e interações no futuro. Não assumir o contrário ao implementar.

## 4.1 Decisões técnicas (respostas)

| # | Dúvida | Resposta |
|---|--------|----------|
| 1 | **Schema Supabase** | Precisamos criar o SQL. Tabelas devem seguir padrões limpos e boas práticas do Supabase, com **campos de controle** (ex.: `created_at`, `updated_at`). Incluir RLS e documento de migração/criação. |
| 2 | **Produto: `average_rating` e `review_count`** | Adotar a abordagem mais **performática e fácil de manter a longo prazo** (avaliar: colunas calculadas/trigger no DB vs. cálculo no app; documentar a escolha no README). |
| 3 | **Review: comentário obrigatório ou opcional?** | **Comentário não é obrigatório** ao avaliar. Manter `comment` como `string | null`; Zod permite opcional (sem min length obrigatório). |
| 4 | **Usuário em avaliações** | **Nome e avatar desde o MVP.** Fonte: tabela `profiles` (ou equivalente) vinculada a `auth.users`; tipos e serviços devem expor `ReviewWithUser` com `user: { id, name?, avatar_url? }`. |
| 5 | **Biblioteca de código de barras** | Usar a biblioteca **considerada melhor** para o caso de uso (câmera no navegador, EAN-13, EAN-8, UPC etc.), desde que seja **gratuita** (ex.: html5-qrcode, @zxing/browser). Escolher na Fase 3 e documentar. |
| 6 | **i18n: `t` objeto vs função** | Adotar o **melhor padrão** (objeto `t.home.title` vs. função `t('home.title')`); migrar o atual se necessário para alinhar ao padrão escolhido. |
| 7 | **TanStack Query no MVP** | **Padronizar da forma correta desde já:** usar TanStack Query (useQuery/useMutation, queryKeys centralizados) nos hooks do MVP, sem deixar migração para depois. |

---

## 5. Fases de implementação (ordem sugerida)

Cada fase termina com: `npx tsc --noEmit`, `npm run test:run`, `npm run lint`, `npm run build`.

---

### Fase 0 — Fundação (config, libs, testes, mocks)

**Objetivo:** Ter base de config, validação, toasts, mocks e cobertura sem mudar fluxo de negócio.

- **0.1 Dependências**
  - Adicionar: `zod`, `sonner`, `@tanstack/react-query`.
  - Garantir que `vitest` e Testing Library estão configurados (já estão no package.json).

- **0.2 Config (src/lib/config/)**
  - `rating.ts`: MIN_RATING = 1, MAX_RATING = 5.
  - `review.ts`: MIN_COMMENT_LENGTH, MAX_COMMENT_LENGTH (valores alinhados ao Zod).
  - `scanner.ts`: SUPPORTED_BARCODE_FORMATS (ex.: ean_13, ean_8, upc_a, upc_e).

- **0.3 Validators (src/lib/validators/)**
  - `reviewSchema.ts`: productId (uuid), rating (min/max), comment **opcional** (min/max quando preenchido); exportar tipo `ReviewInput`.

- **0.4 Toast**
  - Instalar e configurar Sonner; renderizar `<Toaster />` no App (ou layout raiz).
  - Onde houver criação de review / produto, usar toast.success e toast.error conforme presta-code.

- **0.5 Vitest**
  - Criar `vitest.config.ts` (ou estender em vite.config) com coverage para `src/lib`, `src/hooks`, `src/components`, `src/contexts`, `src/pages`; exclusões: supabase, main.tsx, App.tsx, index.ts quando fizer sentido.
  - Adicionar script `test:coverage` no package.json.

- **0.6 Mocks centralizados (src/test/mocks/)**
  - `index.ts` (ou por domínio): MOCK_USER_ID, MOCK_PRODUCT, MOCK_REVIEW, createMockProduct(), createMockReview(); alinhados aos tipos atuais (e futuros quando ajustados).
  - `security.ts`: XSS_HTML_PAYLOADS para testes de sanitização, se aplicável.
  - Contextos: MOCK_AUTH_CONTEXT, MOCK_LANGUAGE_CONTEXT para vi.mock('@/contexts/...').
  - Re-exportar de `@/test/mocks` para uso nos testes.

- **0.7 Ajustes pontuais**
  - RatingStars: usar `text-yellow-400` para estrelas preenchidas (e `text-muted-foreground` para vazias) conforme presta-ui.
  - ConfirmDialog: alinhar ao padrão de Dialog das regras (DialogContent className, footer com bg-secondary/30, etc.).
  - Traduções: garantir en.ts com mesmas chaves que pt.ts; adicionar chaves que faltem (toast saved/error, review form, etc.).

**Entregáveis:** Config e validators usados onde fizer sentido; toasts em operações críticas; testes existentes passando; mocks disponíveis; coverage configurado; nenhuma regra absoluta violada.

---

### Fase 1 — Tipos e dados (Supabase e serviços)

**Objetivo:** Tipos alinhados às regras e ao schema real; serviços prontos para “get or create product by barcode” e reviews com usuário.

- **1.1 Banco Supabase: criação, conexão e refinamento**
  - **Criar o projeto Supabase** (ou ambiente) e **conectar à aplicação** (variáveis de ambiente, client configurado no código).
  - **Refinamento na implementação:** Os detalhes das primeiras tabelas (colunas, tipos, constraints, RLS) e suas regras serão refinados **no momento da implementação**, logo antes de gerar o SQL. Esses detalhes não precisam estar fixados nesta documentação; o que importa é que esse refinamento ocorra antes do SQL ser gerado de fato.
  - **Em seguida:** gerar e aplicar o SQL de migração/criação com **boas práticas Supabase** e **campos de controle** (ex.: `created_at`, `updated_at`). Ex.: `products` (id, barcode UNIQUE, name, brand?, average_rating?, review_count?, created_at, updated_at); `reviews` (id, product_id, user_id, rating, comment nullable, created_at, updated_at); `profiles` (id, user_id FK auth.users, name?, avatar_url?, created_at, updated_at). RLS conforme regras de negócio.
  - average_rating/review_count: implementar a abordagem mais performática e fácil de manter (ex.: trigger no DB ou cálculo no app; documentar no README).

- **1.2 Tipos (src/types/)**
  - **Product:** alinhar ao schema (brand?, average_rating, review_count conforme origem definida).
  - **Review:** `comment` opcional (`string | null`); **ReviewWithUser** com `user: { id, name?, avatar_url? }` (fonte: tabela profiles).
  - **User:** adicionar `name?`, `avatar_url?` (de profiles).

- **1.3 Services**
  - **productService:** `getOrCreateByBarcode(barcode, defaultName?)`: getByBarcode; se null, create com barcode e nome padrão; retornar produto. Unicidade por barcode (constraint no DB).
  - **reviewService:** getReviewsByProductId retornar com join em profiles (ReviewWithUser) para exibir nome e avatar desde o MVP.
  - Tratamento de erro: lançar para o hook; hooks/componentes usam toast + logger conforme presta-code.

- **1.4 Testes**
  - Testes unitários para productService e reviewService (mock do Supabase client); usar mocks de `@/test/mocks`.
  - Atualizar mocks quando tipos mudarem.

**Entregáveis:** Tipos e serviços consistentes com schema e regras; testes de serviços passando; build e lint ok.

---

### Fase 2 — Autenticação e perfil

**Objetivo:** Login/logout funcionando; Profile refletindo estado; “escrever avaliação” só para logado.

- **2.1 Auth**
  - Garantir que AuthContext expõe user (id, email e nome se houver); telas de login podem ser inline no Profile ou rota `/login` (definir).
  - Profile: se não logado, mostrar botão “Entrar” (e formulário ou link para login); se logado, mostrar email e “Sair”.
  - Usar toast e logger em signIn/signOut (sucesso/erro).

- **2.2 Proteção de “escrever avaliação”**
  - Na UI onde o usuário cria avaliação (ex.: após escanear e selecionar produto), checar `useAuth().user`; se null, redirecionar para login ou mostrar mensagem e link para login.

- **2.3 i18n**
  - Chaves para login, logout, perfil, “é preciso estar logado para avaliar”, etc. em pt e en.

- **2.4 Testes**
  - AuthContext: testes com mock do Supabase auth (getSession, signInWithPassword, signOut); estados loading e user.
  - Componentes que dependem de auth: mockar useAuth com MOCK_AUTH_CONTEXT.

**Entregáveis:** Login/logout e Profile ok; criação de avaliação protegida; testes de auth e componentes afetados; cobertura mantida.

---

### Fase 3 — Escaneamento (câmera + barcode)

**Objetivo:** Na página Scan, usar câmera para ler código de barras e obter um barcode válido.

- **3.1 Escolha da biblioteca**
  - Escolher biblioteca **gratuita** considerada melhor para o caso (câmera no browser, EAN-13, EAN-8, UPC), ex.: html5-qrcode ou @zxing/browser; definir SUPPORTED_BARCODE_FORMATS em config.
  - Documentar no código ou em README.

- **3.2 useScanner**
  - Integrar com a biblioteca: acesso à câmera, callback onDetect(barcode), estados idle/scanning/success/error.
  - useScanner continua expondo state, lastCode, start, stop, reset, setVideoRef (ou o que a lib exigir).
  - Tratamento de permissão de câmera e erros com logger e, se fizer sentido, toast.

- **3.3 ScanView (ou BarcodeScanner)**
  - Componente que usa useScanner e exibe vídeo + área de scan; ao detectar, chamar onDetect(barcode) para o pai.
  - Nomenclatura: manter ScanView ou renomear para BarcodeScanner conforme presta-ui.
  - A11y e tokens de cor conforme regras.

- **3.4 Página Scan**
  - Após sucesso do scan: navegar para “detalhe do produto” ou modal com produto + lista de avaliações + botão “Escrever avaliação” (se logado). Definir fluxo exato (ver Fase 4).

- **3.5 Testes**
  - useScanner: mock da biblioteca de barcode; testar transição de estados e callback onDetect.
  - ScanView/BarcodeScanner: testar render e integração com useScanner mockado.

**Entregáveis:** Scan funcional no dispositivo com câmera; testes de hook e componente; build/lint/coverage ok.

---

### Fase 4 — Fluxo produto + avaliações (E2E do MVP)

**Objetivo:** Do barcode ao produto e à lista de avaliações; criar avaliação (logado); listar “minhas avaliações”; Home com dados reais.

- **4.1 Fluxo Scan → Produto**
  - Após scan: chamar productService.getOrCreateByBarcode(barcode) (ou via hook); exibir ProductCard ou ProductDetailsDialog; listar avaliações do produto (reviewService.getReviewsByProductId).
  - Botão “Escrever avaliação”: abre ReviewFormDialog (ou inline form); só visível/habilitado se logado.

- **4.2 ReviewFormDialog (ou equivalente)**
  - Campos: rating (RatingStars), comment (Textarea); validação com reviewSchema.parse antes de submit.
  - Submit: hook useReviews.create com product_id, user_id (do AuthContext), rating, comment; toast e fechar dialog em sucesso.
  - Padrão de Dialog das regras (header, body, footer bg-secondary/30); nomenclatura presta-ui.

- **4.3 Listagem de avaliações por produto**
  - Componente de lista (ReviewList ou uso de ReviewCard em lista); dados via hook → reviewService (ReviewWithUser).
  - Exibir nome e avatar do usuário (desde o MVP, via profiles).

- **4.4 Página “Minhas avaliações”**
  - useReviews.getByUserId(user.id) quando logado; lista de ReviewCard (ou com link para o produto).
  - Estado vazio com mensagem i18n; botão para ir ao Scan.

- **4.5 Home**
  - Remover DUMMY_REVIEWS; buscar “avaliações recentes” (novo método em reviewService se necessário, ex.: getRecentReviews(limit)) ou listar por produtos recentes; exibir lista real via hook.
  - Se não houver endpoint “recentes”, alternativa: mostrar CTA para Scan e link para My Reviews; ou lista vazia até haver dados.

- **4.6 TanStack Query**
  - Padronizar desde já: useProducts/useReviews com useQuery/useMutation e queryKeys centralizados nos hooks (conforme decisão 4.1).

- **4.7 Testes**
  - ReviewFormDialog: validação Zod (campos inválidos); submit com mock de useReviews e useAuth.
  - Páginas (Home, MyReviews, Scan → produto): testes com mocks de hooks e serviços; verificar renderização e comportamento esperado.
  - Integração: um teste de fluxo “scan → produto → lista de reviews” com mocks pode fechar o MVP.

**Entregáveis:** Fluxo completo: scan → produto → ver avaliações → criar avaliação (logado); My Reviews e Home com dados reais; testes cobrindo componentes e fluxos críticos; tsc, test, lint, build verdes.

---

### Fase 5 — Ajustes finais e documentação

- **5.1 Revisão de regras**
  - Conferir todas as regras absolutas (exports, logger, storage, Dialog footer, tokens, fluxo Hook → Service).
  - Corrigir qualquer violação (ex.: DialogFooter, cores hardcoded, console.*).

- **5.2 i18n e a11y**
  - Revisar todas as chaves pt/en; aria-labels em botões de ícone; Label+Input; alt em imagens.

- **5.3 README**
  - Como rodar (dev, build, test, lint); variáveis de ambiente (.env.example); como configurar Supabase (tabelas, RLS, link ou doc do SQL).
  - Escopo do MVP e decisões (ex.: comentário opcional; origem de average_rating/review_count; nome/avatar via profiles).

- **5.4 Cobertura**
  - `npm run test:coverage`; garantir 100% nos diretórios definidos, com exclusões documentadas no vitest.config.

**Entregáveis:** Projeto alinhado às regras; README atualizado; cobertura e verificações estáveis.

---

## 6. Verificação contínua

Em **toda** alteração de código:

1. `npx tsc --noEmit`
2. `npm run test:run`
3. `npm run lint`
4. `npm run build`

Nenhum papel (Planejador/Executor/Revisor) pode pular essa verificação ou violar o fluxo Component → Hook → Service e as regras absolutas.

---

## 7. Resumo de dependências do plano

- **Fase 0** não depende das decisões técnicas; pode ser iniciada já.
- **Fase 1** usa as decisões 4.1: criar SQL (tabelas + RLS + campos de controle); average_rating/review_count pela abordagem mais performática; comentário opcional; profiles para nome/avatar; ReviewWithUser.
- **Fase 2** depende apenas de Auth já existente; profiles será usada para nome/avatar na listagem de reviews.
- **Fase 3** escolhe biblioteca de barcode gratuita considerada melhor e documenta.
- **Fase 4** consolida tudo com TanStack Query desde o início; i18n no melhor padrão (migrar se necessário).

As decisões da seção 4.1 estão fechadas. O plano pode ser executado fase a fase, com testes e verificações em cada etapa.
