# Planejamento completo — MVP Presta

Este documento consolida as regras em `.cursor/rules` e o **estado real** do repositório para definir um plano de implementação do MVP: **apenas features básicas**, com código organizado, testado e escalável.

> **Importante:** este documento foi revisado cruzando com o código real. Antes de iniciar qualquer fase, confirme o estado dos arquivos citados na Seção 2.

---

## 0. Definição e decisões do projeto (fonte de verdade)

**Presta** é um aplicativo de avaliação de produtos:

- O usuário pode usar a **câmera do celular** para **escanear um produto** e **escrever uma avaliação** sobre ele.
- O usuário pode usar a **câmera do celular** para **escanear um produto** e **ler as avaliações** daquele produto.

### Decisões de negócio (já fechadas em `.cursor/rules/presta-core.mdc`)

| Tema | Decisão |
|---|---|
| Autenticação | Para avaliar precisa estar logado. Para ver avaliações, não. |
| Multi-tenant | App único para todos os usuários. |
| Escaneamento | Código de barras (EAN-13, EAN-8, UPC-A, UPC-E). QR code fica para o futuro. |
| Páginas | Home, Escanear, Minhas avaliações, Perfil. |
| Entidades | Produto, Avaliação, Usuário (perfil). |
| Unicidade | Mesmo barcode = mesmo produto. Novas avaliações vão para o produto já existente. |
| Cadastro do produto | Alimentado pelos usuários: ao escanear um barcode novo, o usuário informa nome (obrigatório) e marca (opcional). |
| Rating/comentário | Rating 1–5 **obrigatório**; comentário **opcional**. |
| Usuário na avaliação | Nome e avatar exibidos desde o MVP. |
| Futuro (fora do MVP) | Fotos nas avaliações, curtir/responder, categorias, QR code. |

---

## 1. Referência às regras (`.cursor/rules`)

Resumo apenas do que impacta decisões deste plano. Consulte os arquivos originais para detalhes.

- **`presta-core.mdc`**: stack (Vite + React 18 + TS + Tailwind + shadcn/ui + Supabase); fluxo obrigatório **Componente → Hook → Service**; regras absolutas (named exports; sem `any`; `logger` em vez de `console.*`; `secureStorage` em vez de `localStorage`; tokens de cor; sem `<DialogFooter>`); verificação `tsc → test → lint → build`.
- **`presta-code.mdc`**: tipos em `src/types/`; configs em `src/lib/config/`; validação Zod em `src/lib/validators/`; erros com `try/catch` + toast (sonner) + logger; TanStack Query em todos os hooks de dados, com `queryKeys` centralizados.
  - ⚠️ **Ajuste pendente na regra**: o arquivo ainda descreve i18n como função `t('chave')`, mas o padrão adotado neste projeto é **objeto** (`t.home.title`, ver Decisão 4.6). A regra deve ser atualizada para refletir isso.
- **`presta-tests.mdc`**: testes co-localizados; mocks em `@/test/mocks` (nunca inline); `toBe`/`toEqual` em vez de `toBeDefined`; cobertura 100% nos diretórios definidos em `vitest.config` (com exclusões documentadas).
- **`presta-ui.mdc`**: tom sério; nomenclatura (`*FormDialog`, `*ViewDialog`, `*Card`, `*List`, `*Scanner`, `*Stars`); tokens de cor; padrão de Dialog (header/body/footer estilizado, **sem `<DialogFooter>`**, tamanhos `sm:max-w-sm` para confirm e `sm:max-w-md` para form).

---

## 2. Estado atual do projeto (verificado contra o código)

### 2.1 Infra já instalada ✅

| Área | Status | Observação |
|---|---|---|
| Dependências | ✅ | `zod`, `sonner`, `@tanstack/react-query`, `@vitest/coverage-v8` já em `package.json`. |
| Toaster | ✅ | `<Toaster richColors position="top-center" />` já renderizado em `src/App.tsx`. |
| `src/lib/config/` | ✅ | `rating.ts`, `scanner.ts`, `review.ts` criados. |
| `src/lib/validators/` | ✅ | `reviewSchema.ts` existe (mas precisa correção, ver 2.3). |
| `src/test/mocks/` | ✅ | `index.ts`, `product.ts`, `review.ts`, `user.ts`, `contexts.ts`, `security.ts` criados. |
| Vitest + coverage | ✅ | Configurado em `vite.config.ts` (provider v8, include/exclude definidos). Script `test:coverage` existe. |
| Logger, secureStorage, supabase client | ✅ | Prontos. |
| AuthContext | ✅ | Expõe `user {id, email}`, `loading`, `signIn`, `signOut`. |
| Pages (esqueleto) | ✅ | `Home`, `Scan`, `MyReviews`, `Profile` existem. |
| `RatingStars` | ✅ | Já usa `text-yellow-400` e `text-muted-foreground`, conforme regra. |
| Mocks de contexts | ✅ | `MOCK_AUTH_CONTEXT_LOGGED_IN`, `MOCK_AUTH_CONTEXT_LOGGED_OUT`, `MOCK_LANGUAGE_CONTEXT` disponíveis. |

### 2.2 Faltando ❌

| Área | Faltando |
|---|---|
| Banco Supabase | Schema (tabelas, RLS, triggers, migrations) ainda não existe. |
| Tipo `Product` | Campos `brand?`, `average_rating`, `review_count`. |
| Tipo `Review` | `ReviewWithUser` (join com `profiles`). |
| Tipo `User` / `Profile` | Tabela `profiles` e campos `name?`, `avatar_url?` (no MVP só `name`; avatar é gerado em iniciais — ver Decisão 4.4). |
| Service `productService` | `getOrCreateByBarcode(barcode, payload)`. |
| Service `reviewService` | `getReviewsByProductId` com join em `profiles`; `getRecentReviews(limit)` para a Home. |
| Hooks | Migrar `useProducts`/`useReviews` para TanStack Query (hoje usam `useState` local). |
| Scanner | `useScanner` sem biblioteca real; `ScanView` é placeholder. |
| Página de detalhe do produto | Não existe; rota `/products/:id` precisa ser criada. |
| `ProductFormDialog` | Para cadastrar nome/marca ao escanear barcode novo. |
| `ReviewFormDialog` | Para criar avaliação. |
| `ProductCard`/`ReviewCard` | `ReviewCard` existe? Sim; `ProductCard` existe mas precisa exibir rating/contagem. |
| Traduções | Garantir `en.ts` espelhando `pt.ts`; adicionar chaves de login, formulários e erros. |

### 2.3 Problemas a corrigir ⚠️

| Arquivo | Problema |
|---|---|
| `src/lib/validators/reviewSchema.ts` | `comment` está **obrigatório** (`z.string().min()`). A regra e a Decisão 4.3 dizem **opcional** — corrigir para `.optional().nullable()` (validar min/max **quando preenchido**). |
| `src/components/common/ConfirmDialog.tsx` | Usa `sm:max-w-md`; regra `presta-ui` pede `sm:max-w-sm` para confirm. |
| `vite.config.ts` — bloco `test` | Tem `passWithNoTests: true`; remover quando houver testes reais (ou quando tarefa de adicionar testes começar). |
| `src/lib/validators/reviewSchema.ts` (eventual) | Depois de corrigir `comment`, revisar `MIN_COMMENT_LENGTH` em `src/lib/config/review.ts`: `10` só faz sentido quando o usuário decide comentar — manter como "mínimo quando preenchido". |

---

## 3. Escopo do MVP (apenas o básico)

**Incluído:**
- **Scan** com câmera + barcode (EAN/UPC) usando biblioteca gratuita.
- **Produto** único por barcode: ao escanear algo novo, abrir `ProductFormDialog` para nome/marca; ao escanear algo existente, ir direto para a rota de detalhe.
- **Avaliação**: criar (logado) com rating (1–5) obrigatório e comentário opcional; listar por produto e por usuário.
- **Autenticação** email/senha (inline no Profile) e logout.
- **Visualização sem login**: Home e detalhe de produto.
- **i18n pt/en** com mesmas chaves.
- **Autor** com nome (de `profiles`) e **avatar em iniciais** (gerado no front a partir do nome).

**Fora do MVP:**
- Fotos na avaliação, curtir/responder, categorias, QR code, upload de avatar (Supabase Storage), edição/exclusão de review pelo autor (entra no pós-MVP), moderação.

---

## 4. Decisões técnicas (todas fechadas)

| # | Tema | Decisão |
|---|---|---|
| 4.1 | Schema Supabase | Migrations versionadas em `supabase/migrations/` (padrão oficial). Tabelas: `products`, `reviews`, `profiles`. Campos de controle (`created_at`, `updated_at`) em todas. RLS: leitura pública em `products` e `reviews`; INSERT em `reviews` exige `auth.uid() = user_id`; `profiles` escrita restrita ao próprio usuário. |
| 4.2 | `average_rating` / `review_count` em `products` | **Trigger no Supabase** `AFTER INSERT/UPDATE/DELETE ON reviews FOR EACH ROW` que recalcula `COUNT(*)` e `AVG(rating)` do `product_id` afetado e atualiza `products`. Leituras denormalizadas (listagem e Home não pagam agregação). Custo em escrita: ~1 UPDATE single-row (ms). Testar em migration com dados sintéticos. |
| 4.3 | `comment` | **Opcional** (`z.string().min(MIN).max(MAX).optional().nullable()`). Banco: `comment text NULL`. Quando preenchido, respeitar min/max. |
| 4.4 | Avatar do usuário | **Iniciais do nome** geradas no front (componente `UserAvatar` com bg derivado do nome). Zero upload, zero Storage no MVP. Campo `avatar_url` fica fora do tipo/tabela por ora (adicionar no pós-MVP quando houver upload). |
| 4.5 | Biblioteca de barcode | **`@zxing/browser`** (gratuita, ativa, suporte EAN/UPC nativo). Formatos em `SUPPORTED_BARCODE_FORMATS`. Decisão reversível: se houver problema real no mobile, avaliar `html5-qrcode`. |
| 4.6 | i18n | **Objeto** (`t.home.title`). Já é o padrão do código atual. **Ação pendente fora deste plano**: atualizar `presta-code.mdc` para descrever objeto em vez de função. |
| 4.7 | TanStack Query | **Desde a Fase 1** (quando os hooks são refatorados). `QueryClientProvider` no `App.tsx`; `queryKeys` centralizados por domínio; `useQuery` para leitura, `useMutation` + `invalidateQueries` para escrita. Hooks atuais (`useState` local) serão substituídos, não complementados. |
| 4.8 | Fluxo pós-scan | Navegar para rota `/products/:id` (linkável, compartilhável, testável). Se o barcode não existir, abrir `ProductFormDialog` sobre a página Scan; ao salvar, navegar para `/products/:id` do produto recém-criado. |
| 4.9 | Login | **Inline no Profile** (não há rota `/login` no MVP). Se o usuário deslogado clicar em "Escrever avaliação", redireciona para `/profile` com toast informando. |
| 4.10 | Home | `reviewService.getRecentReviews(limit=20)` com join em `profiles` e `products`. Exibir `ReviewCard` com nome + avatar (iniciais) + produto + rating + comentário (se houver). Estado vazio com CTA para `/scan`. |
| 4.11 | Verificação | Usar `npm run typecheck`, `npm run test:run`, `npm run lint`, `npm run build` (alinhar com scripts do `package.json`). |

---

## 5. Fases de implementação

Cada fase termina com: `npm run typecheck`, `npm run test:run`, `npm run lint`, `npm run build`.

### Fase 0 — Ajustes pontuais (infra já existe)

**Objetivo:** Corrigir as pendências identificadas na Seção 2.3 e preparar a infraestrutura que **ainda** falta (TanStack Query provider).

- **0.1 Corrigir `reviewSchema.ts`** — `comment` opcional/nullable, mantendo min/max quando preenchido.
- **0.2 Ajustar `ConfirmDialog`** — trocar `sm:max-w-md` por `sm:max-w-sm`.
- **0.3 Configurar `QueryClientProvider`** no `src/App.tsx`, acima de `<BrowserRouter>`; criar `src/lib/queryClient.ts` com defaults razoáveis (`staleTime`, `retry`, etc.).
- **0.4 Espelhar traduções** `en.ts` com `pt.ts` (mesmas chaves, mesma ordem); adicionar chaves que serão usadas nas Fases 2–4 (login, form, toasts, estados vazios).
- **0.5 Testes de base** — adicionar testes para `reviewSchema` (caminhos feliz/erro, com/sem comentário), e para `RatingStars` e `ConfirmDialog`. Remover `passWithNoTests: true` do `vite.config.ts` quando houver >0 testes.

**Entregáveis:** `reviewSchema` correto; `ConfirmDialog` conforme regra; `QueryClientProvider` ativo; `en.ts` completo; testes de base rodando; `typecheck/test/lint/build` verdes.

---

### Fase 1 — Banco, tipos, services e hooks com Query

**Objetivo:** Schema Supabase + tipos corretos + services completos + hooks migrados para TanStack Query.

- **1.1 Banco Supabase**
  - Criar projeto Supabase (se ainda não houver) e conectar via `.env` (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`).
  - Criar `supabase/migrations/0001_init.sql` com:
    - `profiles (id uuid PK → auth.users, name text NOT NULL, created_at, updated_at)`.
    - `products (id uuid PK, barcode text UNIQUE NOT NULL, name text NOT NULL, brand text, average_rating numeric NOT NULL DEFAULT 0, review_count integer NOT NULL DEFAULT 0, created_at, updated_at)`.
    - `reviews (id uuid PK, product_id uuid FK products, user_id uuid FK auth.users, rating smallint CHECK (rating BETWEEN 1 AND 5), comment text NULL, created_at, updated_at)` — índice em `product_id` e `user_id`.
    - Trigger `trg_update_product_stats` conforme Decisão 4.2.
    - Trigger `set_updated_at` em todas as tabelas.
    - RLS conforme Decisão 4.1.
  - Documentar no README como aplicar migrations.

- **1.2 Tipos (`src/types/`)**
  - `Product`: `id, barcode, name, brand?, average_rating, review_count, created_at`.
  - `Review`: como está (já OK); adicionar `ReviewWithUser extends Review { user: { id: string; name: string }; product?: { id: string; name: string; barcode: string } }`.
  - `Profile`: `id, name, created_at` em `src/types/profile.ts`.
  - Remover ou ajustar `User` (manter só o que vem do `AuthContext`: `id, email`).

- **1.3 Services**
  - `productService.getOrCreateByBarcode(barcode, payload: { name, brand? })`: `getByBarcode`; se `null`, `createProduct`.
  - `reviewService.getReviewsByProductId(productId)`: `select` com join `profiles(id,name)` → mapear para `ReviewWithUser`.
  - `reviewService.getRecentReviews(limit = 20)`: join com `profiles` e `products`; `order by created_at desc`.
  - `profileService.getOrCreateProfile(userId, defaultName)`: garantir que cada user autenticado tenha linha em `profiles`.

- **1.4 Hooks com TanStack Query**
  - Substituir `useProducts`/`useReviews`. Exemplos:
    - `useProductByBarcode(barcode)` → `useQuery`.
    - `useProduct(id)` → `useQuery`.
    - `useReviewsByProduct(productId)` → `useQuery`.
    - `useMyReviews(userId)` → `useQuery`, `enabled: !!userId`.
    - `useRecentReviews()` → `useQuery`.
    - `useCreateReview()` → `useMutation` + `invalidate` das queries afetadas.
    - `useGetOrCreateProduct()` → `useMutation`.
  - `queryKeys` centralizados dentro de cada arquivo do hook.
  - Toasts e `logger.error` nos `onError` das mutations.

- **1.5 Testes**
  - Services (mock do supabase client via `@/test/mocks`).
  - Hooks (`renderHook` + `QueryClientProvider` de teste).
  - Atualizar mocks (`MOCK_PRODUCT` com novos campos; criar `MOCK_REVIEW_WITH_USER` e `MOCK_PROFILE`).

**Entregáveis:** Schema aplicado; tipos e services alinhados; hooks com Query; testes cobrindo services e hooks; build verde.

---

### Fase 2 — Autenticação e perfil

**Objetivo:** Login/logout funcional inline no Profile; proteção de escrita de avaliações; perfil do usuário em `profiles`.

- **2.1 Profile**
  - Se deslogado: formulário inline (email + senha) com `Label`/`Input`, botão "Entrar"; validação Zod; `useMutation` para `signIn`; toast de erro/sucesso.
  - Se logado: exibir `UserAvatar` (iniciais) + nome (de `profiles`) + email; botão "Sair".
  - Ao primeiro login bem-sucedido, chamar `profileService.getOrCreateProfile(user.id, user.email.split('@')[0])` para garantir linha em `profiles`.

- **2.2 Proteção de "escrever avaliação"**
  - Componente ou guarda (`useRequireAuth`) que, se `user === null`, fecha o dialog (ou bloqueia o botão) e mostra toast com link para `/profile`.

- **2.3 `UserAvatar`** (`src/components/common/UserAvatar.tsx`)
  - Props: `name: string`, `size?: 'sm'|'md'|'lg'`.
  - Gera iniciais (até 2 letras) e cor de fundo derivada do nome (hash simples). Usa tokens (`bg-secondary`, `text-foreground`).

- **2.4 i18n**
  - Chaves: `profile.emailLabel`, `profile.passwordLabel`, `profile.signInCta`, `profile.signOutCta`, `profile.loginRequiredToReview`, etc., em `pt.ts` e `en.ts`.

- **2.5 Testes**
  - `AuthContext` (mock `supabase.auth`).
  - `Profile` (logado/deslogado) usando `MOCK_AUTH_CONTEXT_LOGGED_IN`/`LOGGED_OUT`.
  - `UserAvatar` (iniciais corretas, classe de cor).

**Entregáveis:** Login/logout inline; `profiles` populado; proteção de escrita funcional; testes cobrindo os três fluxos.

---

### Fase 3 — Escaneamento (câmera + barcode)

**Objetivo:** Página `/scan` lê código de barras real com a câmera usando `@zxing/browser`.

- **3.1 Dependência e config**
  - Instalar `@zxing/browser` e `@zxing/library`.
  - Confirmar `SUPPORTED_BARCODE_FORMATS` em `src/lib/config/scanner.ts` (EAN-13, EAN-8, UPC-A, UPC-E).

- **3.2 `useScanner`**
  - Estados: `'idle' | 'requesting' | 'scanning' | 'success' | 'error'`.
  - API: `{ state, lastCode, start, stop, reset, videoRef, error }`.
  - Tratamento de permissão negada com mensagem amigável.
  - `logger.debug` em transições; `logger.error` em falhas reais.

- **3.3 `BarcodeScanner` (componente)**
  - Usa `useScanner`; renderiza `<video ref={videoRef}>` + overlay de linha de leitura + mensagens de estado.
  - Props: `onDetect: (barcode: string) => void`.
  - a11y: botões com `aria-label`; mensagem de erro legível.

- **3.4 Integração na página `Scan`**
  - Ao detectar barcode: chamar `useGetOrCreateProduct` (mutation):
    - Se produto existe → `navigate('/products/' + id)`.
    - Se não existe → abrir `ProductFormDialog` pré-preenchido com `barcode`; ao salvar, criar e navegar.

- **3.5 Testes**
  - `useScanner` com mock de `@zxing/browser`.
  - `BarcodeScanner` renderiza e chama `onDetect` no evento mockado.

**Entregáveis:** Scan real funcionando em dispositivo com câmera; fluxo de produto novo/existente cobre os dois casos; testes de hook e componente.

---

### Fase 4 — Fluxo E2E (produto + avaliações + Home)

**Objetivo:** Fechar o ciclo scan → produto → avaliações; Home e MyReviews com dados reais.

- **4.1 Rota `/products/:id`** — `ProductDetailsPage`
  - `useProduct(id)` + `useReviewsByProduct(id)`.
  - Cabeçalho: nome, marca, `RatingStars` (readonly), `review_count`.
  - Lista de `ReviewCard` (com `UserAvatar`).
  - Botão "Escrever avaliação" (destacado): abre `ReviewFormDialog` (bloqueia se deslogado — ver 2.2).

- **4.2 `ProductFormDialog`**
  - Campos: `name` (obrigatório), `brand` (opcional), `barcode` (readonly).
  - Zod schema em `src/lib/validators/productSchema.ts`.
  - Padrão de Dialog da regra (`sm:max-w-md`, body com overflow, footer `bg-secondary/30`).

- **4.3 `ReviewFormDialog`**
  - Campos: `RatingStars` (obrigatório), `comment` (Textarea, opcional).
  - `reviewSchema.parse` antes do submit.
  - `useCreateReview`; toast de sucesso; fecha dialog; invalida queries (`reviewsByProduct`, `myReviews`, `recentReviews`, `productById` — para atualizar `average_rating` após trigger).

- **4.4 `ReviewList` + `ReviewCard`**
  - `ReviewCard`: avatar (iniciais), nome, data, `RatingStars` readonly, comentário (truncado se longo — sem botão "ver mais" no MVP).
  - Estado vazio (`ReviewsEmpty`) com mensagem i18n.

- **4.5 Página MyReviews**
  - `useMyReviews(user.id)` quando logado; `ReviewCard` com link para o produto (navega para `/products/:id`).
  - Se deslogado: mensagem com CTA para `/profile`.

- **4.6 Página Home**
  - Remover `DUMMY_REVIEWS`; `useRecentReviews()`.
  - `ReviewCard` com link para `/products/:id`.
  - Estado vazio: CTA "Escanear primeiro produto".

- **4.7 Testes**
  - `ProductFormDialog` / `ReviewFormDialog`: validação Zod (casos inválidos), submit com mocks de mutation e auth.
  - `ProductDetailsPage` / `MyReviews` / `Home`: renderização com mocks de query.
  - Integração: um fluxo "scan → produto novo → form → detalhe → escrever review" com mocks.

**Entregáveis:** MVP funcional ponta-a-ponta; Home e MyReviews reais; testes dos componentes críticos e do fluxo.

---

### Fase 5 — Polimento e documentação

- **5.1 Auditoria de regras absolutas**
  - `rg "export default"` em `src/**` — zero resultados.
  - `rg ": any"` e `rg "as any"` — zero resultados.
  - `rg "console\\."` em `src/**` — zero resultados (exceto `logger`).
  - `rg "localStorage\\."` em `src/**` — zero resultados (exceto `secureStorage`).
  - `rg "DialogFooter"` — zero resultados.
  - `rg "text-gray-|bg-gray-"` — zero resultados.

- **5.2 a11y e i18n**
  - `aria-label` em todos os botões de ícone.
  - `Label htmlFor` pareado com `Input id`.
  - `en.ts` com mesmas chaves/ordem que `pt.ts`.

- **5.3 README**
  - Como rodar (dev/build/test/lint/typecheck).
  - `.env.example` com variáveis Supabase.
  - Como aplicar migrations (`supabase db push` ou via CLI/dashboard).
  - Escopo MVP e principais decisões (link para este doc).

- **5.4 Cobertura**
  - `npm run test:coverage` — validar 100% nos diretórios do `coverage.include`.
  - Documentar cada exclusão no comentário do `vite.config.ts`.

- **5.5 Regra pendente**
  - Atualizar `.cursor/rules/presta-code.mdc` para descrever i18n como **objeto** (`t.home.title`), alinhando com a Decisão 4.6 e o código real.

**Entregáveis:** Projeto alinhado às regras; README e `.env.example` completos; cobertura e verificações verdes; regra de código atualizada.

---

## 6. Verificação contínua

Em **toda** alteração de código:

1. `npm run typecheck`
2. `npm run test:run`
3. `npm run lint`
4. `npm run build`

Nenhum papel (Planejador/Executor/Revisor) pode pular essa verificação ou violar o fluxo **Componente → Hook → Service** e as regras absolutas.

---

## 7. Resumo de dependências entre fases

- **Fase 0** é puro ajuste do que já existe + `QueryClientProvider`. Pode começar imediatamente.
- **Fase 1** depende da Fase 0 (precisa do Query configurado) e cria a base de dados/tipos/hooks para todo o resto.
- **Fase 2** depende da Fase 1 (precisa de `profileService`/`profiles`).
- **Fase 3** é paralelizável com a Fase 2 depois que a Fase 1 termina.
- **Fase 4** depende de 1, 2 e 3 estarem prontas.
- **Fase 5** é final.

Todas as decisões técnicas (Seção 4) estão fechadas. O plano pode ser executado fase a fase, com verificação obrigatória ao fim de cada uma.
