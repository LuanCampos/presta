# Presta — Visão de Produto

Este documento descreve **o que é o Presta**, **o que ele faz** e **como o usuário o utiliza**. Aqui não há decisões técnicas, apenas produto e experiência. Para o plano de implementação, ver `MVP-PLANNING.md`.

---

## 1. O que é o Presta

**Presta** é um aplicativo mobile-first de **avaliação de produtos**. O usuário escaneia um produto com a câmera do celular e, a partir daí, pode:

- **Ler avaliações** de outras pessoas sobre aquele produto, ou
- **Escrever uma avaliação** própria.

É um app comunitário: os próprios usuários alimentam o catálogo e as opiniões. A ideia é dar ao consumidor uma forma rápida e honesta de decidir se vale a pena comprar algo enquanto ele está no corredor do mercado, na farmácia ou em casa olhando um produto que já tem.

### Inspiração

A experiência lembra o **Desrotulando**, mas com um foco diferente: em vez de classificar produtos por qualidade nutricional ou "saúde", o Presta é sobre **opinião real de quem já usou** — nota e comentário. Qualquer categoria de produto serve.

---

## 2. Para quem é

- **Consumidores** que querem uma opinião rápida antes de comprar.
- **Usuários engajados** que gostam de compartilhar experiências com produtos.

Não há perfis diferentes (comprador/fabricante/loja). Todo mundo tem o mesmo tipo de conta.

---

## 3. O que o usuário pode fazer

### Sem precisar fazer login
- Abrir o app.
- Escanear qualquer produto.
- Ver todas as avaliações de um produto.
- Navegar pelo feed da Home (avaliações recentes da comunidade).

### Precisa estar logado
- Escrever uma avaliação (notas de Qualidade e Custo-Benefício, 1 a 5 estrelas cada, + comentário opcional).
- Cadastrar um produto novo (quando o código de barras não existe no app).
- **Sugerir uma correção** quando um produto foi cadastrado com alguma informação errada (nome, marca, categoria ou foto).
- **Votar** em correções pendentes de outros usuários (aprovar ou rejeitar).
- Ver suas próprias avaliações em "Minhas avaliações".
- Editar seu perfil.

**Regra simples:** consumir conteúdo é livre; contribuir exige conta.

### Papel de administrador
Existe o papel de **admin** (equipe do Presta), com duas capacidades extras:
- Aprovar ou rejeitar uma correção pendente **sozinho**, sem esperar os votos da comunidade.
- Participar da moderação mesmo quando é autor de alguma correção ou do cadastro original (os outros usuários têm essa restrição — ver seção 6.5).

---

## 4. Regras de negócio essenciais

| Regra | Como funciona |
|---|---|
| **Um barcode = um produto** | Não existem duplicatas. Escanear o mesmo código de barras sempre leva ao mesmo produto, independente de quem escaneou. Novas avaliações se somam às existentes. |
| **Cadastro por barcode** | O produto é criado na primeira vez que alguém escaneia o código. Esse usuário informa **nome**, **marca**, **categoria** e **foto** — todos obrigatórios. |
| **Categoria vem de uma lista fixa** | A categoria é escolhida de uma **lista pré-definida pelo Presta** (ex.: Alimentos, Bebidas, Cosméticos, Higiene, Limpeza, Eletrônicos...). O usuário não digita categorias livres, apenas escolhe. Filtrar/navegar por categoria **não está no MVP** (ver seção 9) — a categoria entra agora só como informação estruturada do produto. |
| **Foto é obrigatória** | O cadastro exige uma foto do produto. Isso reduz duplicatas acidentais, ajuda a identificar o produto visualmente e serve de base para as correções. |
| **Avaliação tem múltiplas notas** | O sistema de avaliação é **baseado em dimensões configuráveis**. No MVP existem duas dimensões, ambas **obrigatórias**: **Qualidade** (1–5) e **Custo-Benefício** (1–5). Cada dimensão pode ser, individualmente, obrigatória ou opcional — estas duas nascem obrigatórias. O **comentário** segue opcional. |
| **Nota final = média das dimensões** | A "nota do produto" exibida em destaque (resumo, cards do feed, "Minhas avaliações") é a **média simples de todas as dimensões** avaliadas. Por ora cada dimensão tem peso igual; pesos configuráveis ficam para o futuro. Isso permite adicionar novas dimensões depois (durabilidade, entrega, etc.) sem refazer o modelo. |
| **Correções da comunidade** | Qualquer usuário logado pode sugerir uma correção em qualquer campo do produto (nome, marca, categoria ou foto). Correções ficam **pendentes** e são visíveis a todos. Uma correção é **aprovada** quando acumula **3 votos a favor** (ou 1 voto de admin) e **descartada** quando acumula **3 votos contra** (ou 1 voto de admin). **Quem não vota:** o autor da correção e o autor do cadastro original — exceto se for admin. |
| **Várias correções simultâneas** | Um mesmo produto pode ter várias correções pendentes ao mesmo tempo, inclusive sobre o mesmo campo. Cada uma é votada de forma independente. Quando uma é aprovada, o campo do produto é atualizado e as demais correções pendentes sobre aquele mesmo campo continuam válidas (passam a ser comparadas contra o novo valor). |
| **Autor identificado** | Toda avaliação e toda correção mostram o **nome** e um **avatar** (iniciais do nome) do autor desde o primeiro dia. |
| **Conteúdo público** | Qualquer pessoa, logada ou não, pode ler qualquer avaliação e visualizar qualquer correção pendente. Votar e propor correções exige login. |

---

## 5. Estrutura de navegação (layout geral)

A tela segue o mesmo esqueleto em todas as páginas principais:

```
┌──────────────────────────────────────────┐
│  HEADER                                  │
│  [ Presta ]                    [ Perfil ]│
├──────────────────────────────────────────┤
│                                          │
│                                          │
│         CONTEÚDO DA PÁGINA               │
│                                          │
│                                          │
├──────────────────────────────────────────┤
│  FOOTER (barra de navegação)             │
│  [ Início ] [ Scan ] [ Minhas ]          │
└──────────────────────────────────────────┘
```

### Header (topo, fixo)
- **Esquerda:** nome do app ("Presta"), como identidade visual.
- **Direita:** ícone/avatar do usuário. Clicar abre a página de **Perfil**, que concentra:
  - Login/logout.
  - Dados do usuário (nome).
  - Configurações gerais (tema claro/escuro, idioma PT/EN).

Por ser o único ponto de entrada para configurações, o avatar no header está presente em **todas as páginas**.

### Footer (barra de navegação, fixo)
Três destinos principais, sempre acessíveis:

| Ícone | Label | Destino |
|---|---|---|
| 🏠 | Início | Feed de avaliações recentes da comunidade. |
| 📷 | Scan | Câmera para ler código de barras (ação principal do app). |
| ⭐ | Minhas | Lista das avaliações que o usuário logado fez. |

A página de Perfil **não** fica no footer (fica no header), para não competir com as ações principais.

### Página principal (Home / Início)

A Home tem dois papéis:

1. **Destaque absoluto para o Scan.** O ícone/botão de escanear é **grande, centralizado e visualmente dominante** — a ação mais importante do app, sempre a um toque de distância.
2. **Feed abaixo** com as avaliações mais recentes da comunidade (resumo: produto, autor, nota, trecho do comentário). Toque em qualquer card leva à página do produto.

```
┌──────────────────────────────────────────┐
│ Presta                          (avatar) │
├──────────────────────────────────────────┤
│                                          │
│                                          │
│              ╔══════════╗                │
│              ║          ║                │
│              ║   📷     ║   ← grande,    │
│              ║  SCAN    ║    central,    │
│              ║          ║    destaque    │
│              ╚══════════╝                │
│                                          │
│     Avaliações recentes                  │
│     ┌───────────────────────────┐        │
│     │ (card de avaliação)       │        │
│     └───────────────────────────┘        │
│     ┌───────────────────────────┐        │
│     │ (card de avaliação)       │        │
│     └───────────────────────────┘        │
│                                          │
├──────────────────────────────────────────┤
│  [Início]  [Scan]  [Minhas]              │
└──────────────────────────────────────────┘
```

O botão grande na Home e o botão Scan no footer levam **ao mesmo lugar**. A duplicação é proposital: reforça que escanear é a ação central.

---

## 6. Fluxo principal do usuário

### 6.1 Jornada feliz (produto já cadastrado)

1. Usuário abre o app → cai na **Home**.
2. Toca no ícone grande de **Scan** (ou no Scan do footer).
3. A câmera abre e lê o código de barras do produto.
4. O app identifica o produto e navega para a **página do produto**.
5. Usuário lê o cabeçalho (foto, nome, marca, categoria), o resumo (nota final + notas por dimensão + quantidade) e as avaliações individuais.
6. Se quiser contribuir, toca em **"Avaliar"** (ou faz login antes, se não estiver logado). Se identificar algo errado no cadastro, toca em **"Sugerir correção"**.

### 6.2 Produto novo (barcode não existe no app)

1. Após o scan, o app detecta que aquele código de barras nunca foi cadastrado.
2. Mostra uma tela de **"Produto novo"** com:
   - O barcode escaneado.
   - Uma mensagem convidando a cadastrar: *"Esse produto ainda não está no Presta. Quer ser o primeiro a cadastrá-lo?"*
   - Um formulário com **todos os campos obrigatórios**:
     - **Nome** do produto.
     - **Marca**.
     - **Categoria** — selecionada de uma lista pré-definida.
     - **Foto** — tirada na hora (câmera) ou escolhida da galeria.
   - Botão **"Cadastrar produto"** (desabilitado até todos os campos estarem preenchidos).
3. Se o usuário **não está logado**, ele é convidado a entrar antes (cadastrar exige conta).
4. Após salvar, o usuário é levado direto para a **página do produto** recém-criado, onde pode (e é incentivado a) escrever a primeira avaliação.

> **Por que tanta informação logo no cadastro?** Porque quem escaneia o produto pela primeira vez está com ele na mão — é o melhor momento para capturar dados corretos. Se algo estiver errado ou faltando, o mecanismo de correção (seção 6.5) resolve depois.

### 6.3 Página do produto — dois cenários

A página do produto é o coração do app. Ela se adapta conforme há ou não avaliações. Em ambos os cenários, a página tem **duas seções principais** (em ordem de destaque):

1. **Avaliações** — resumo + lista (ou estado vazio).
2. **Correções pendentes** — seção dedicada com as sugestões em votação (quando houver). Detalhes em 6.5.

O cabeçalho do produto (nome, marca, categoria, foto) é compartilhado pelos dois cenários.

#### Cenário A — **Ainda não há avaliações**

```
┌──────────────────────────────────────────┐
│ Presta                          (avatar) │
├──────────────────────────────────────────┤
│   ← voltar                               │
│                                          │
│   ┌──────────┐                           │
│   │  (foto)  │   Nome do Produto         │
│   │          │   Marca · Categoria       │
│   └──────────┘                           │
│                        [ Sugerir correção ]│
│                                          │
│   ─────────────────────────────────      │
│                                          │
│          Ainda não há avaliações         │
│         para esse produto.               │
│                                          │
│         Seja o primeiro a avaliar!       │
│                                          │
│          ┌────────────────────┐          │
│          │   ⭐ Avaliar       │  ← CTA  │
│          └────────────────────┘          │
│                                          │
├──────────────────────────────────────────┤
│  [Início]  [Scan]  [Minhas]              │
└──────────────────────────────────────────┘
```

- Mensagem acolhedora sinalizando o vazio.
- Chamada clara para ser o primeiro.
- Botão **"Avaliar"** em destaque.
- Botão discreto **"Sugerir correção"** próximo ao cabeçalho (abre o fluxo da seção 6.5). Se não houver correções pendentes, a seção "Correções pendentes" não é mostrada.
- Se o usuário não está logado, o toque em "Avaliar" ou "Sugerir correção" leva ao login (com mensagem correspondente).

#### Cenário B — **Já há avaliações**

```
┌──────────────────────────────────────────┐
│ Presta                          (avatar) │
├──────────────────────────────────────────┤
│   ← voltar                               │
│                                          │
│   ┌──────────┐                           │
│   │  (foto)  │   Nome do Produto         │
│   │          │   Marca · Categoria       │
│   └──────────┘                           │
│                        [ Sugerir correção ]│
│                                          │
│   ★★★★☆  4.2   (28 avaliações)          │ ← nota final (média)
│   Qualidade 4.5  ·  Custo-Benefício 3.8  │ ← dimensões
│                                          │
│          ┌────────────────────┐          │
│          │   ⭐ Avaliar       │  ← CTA  │
│          └────────────────────┘          │
│                                          │
│   ─────────────────────────────────      │
│   Avaliações                             │
│                                          │
│   ┌────────────────────────────────┐     │
│   │ (JC) João            há 2d     │     │
│   │ Qual. ★★★★★  C/B ★★★★☆        │     │
│   │ "Ótimo produto, recomendo..."  │     │
│   └────────────────────────────────┘     │
│   ┌────────────────────────────────┐     │
│   │ (MS) Maria           há 5d     │     │
│   │ Qual. ★★★★☆  C/B ★★☆☆☆        │     │
│   │ "Ok, mas achei o preço alto"   │     │
│   └────────────────────────────────┘     │
│   ...                                    │
│                                          │
│   ─────────────────────────────────      │
│   Correções pendentes (2)                │ ← só aparece se houver
│   ┌────────────────────────────────┐     │
│   │ Nome: "Iogurte X" → "Iogurte Y"│     │
│   │ por Ana · [👍 1]  [👎 0]       │     │
│   └────────────────────────────────┘     │
│   ...                                    │
│                                          │
├──────────────────────────────────────────┤
│  [Início]  [Scan]  [Minhas]              │
└──────────────────────────────────────────┘
```

- **Cabeçalho com foto, nome, marca e categoria.**
- **Resumo de avaliações**: a **nota final** (média de todas as dimensões) em destaque — `★★★★☆ 4.2` — com o total de avaliações; logo abaixo, a decomposição por dimensão (`Qualidade 4.5 · Custo-Benefício 3.8`).
- **Botão "Avaliar" em destaque**, logo abaixo do resumo.
- **Lista de avaliações**, ordenadas da mais recente para a mais antiga. Cada card mostra: avatar (iniciais) + nome + quando foi feita + as duas notas (por dimensão) + comentário (se houver).
- **Seção "Correções pendentes"** no fim da página, só aparece quando existe ao menos uma correção em votação (detalhes em 6.5).

### 6.4 Escrever uma avaliação

Ao tocar em **"Avaliar"**:

1. Abre um diálogo/tela simples com:
   - **Qualidade** (1 a 5 estrelas) — obrigatório.
   - **Custo-Benefício** (1 a 5 estrelas) — obrigatório.
   - **Comentário** (área de texto) — opcional, com placeholder tipo *"Conte como foi sua experiência (opcional)"*.
2. Botões **"Cancelar"** e **"Publicar"** — "Publicar" só habilita quando as duas notas estão preenchidas.
3. Ao publicar, a avaliação aparece imediatamente no topo da lista do produto e também em "Minhas avaliações", e a nota final do produto é recalculada.

Se o usuário não estiver logado quando tentar avaliar, ele é levado ao Perfil para entrar e, após o login, volta ao produto e ao formulário.

> **Sobre o sistema de dimensões:** as duas notas (Qualidade e Custo-Benefício) não estão "chumbadas" no código. Elas são a **primeira configuração** de um modelo que aceita N dimensões. No futuro, podemos adicionar Durabilidade, Embalagem, Entrega, etc., e inclusive marcar dimensões como opcionais — sem mexer na interface do usuário além de acrescentar um campo a mais no formulário.

### 6.5 Sugerir e votar em correções

Qualquer usuário logado que acha que um produto está cadastrado com alguma informação errada pode **sugerir uma correção**. O objetivo é deixar a comunidade limpar os próprios erros sem depender de moderação ativa.

#### Fluxo de sugerir uma correção

1. Na página do produto, o usuário toca em **"Sugerir correção"** (botão discreto perto do cabeçalho).
2. Abre uma tela com os campos atuais do produto (nome, marca, categoria, foto) já preenchidos. O usuário muda **apenas o(s) campo(s) que quer corrigir** — os demais ficam como estão e não entram na votação.
3. Um campo opcional de **justificativa** permite explicar o porquê (ex.: *"O nome correto está na embalagem"*). Aparece para os outros votarem com mais contexto.
4. Ao enviar, a correção entra como **pendente** e passa a ser visível na seção "Correções pendentes" da página do produto.

#### Como a votação funciona

- Cada correção pendente mostra: autor, data, **o que mudou** (valor antigo → valor proposto), a justificativa (se houver) e dois botões: **👍 Aprovar** e **👎 Rejeitar**.
- **Pode votar:** qualquer usuário logado, **exceto**:
  - O autor da própria correção.
  - O autor do cadastro original do produto (quem criou, no sentido da seção 6.2).
  - *Exceção:* um **admin** pode votar em qualquer caso, mesmo se for autor de uma das coisas acima.
- Cada usuário vota **uma vez** em cada correção (aprovar ou rejeitar, não os dois).
- **Desfechos:**
  - **3 aprovações** OU **1 voto de admin a favor** → correção é **aplicada** (o campo do produto é atualizado) e a correção some da lista de pendentes.
  - **3 rejeições** OU **1 voto de admin contra** → correção é **descartada** e some da lista.
- **Múltiplas correções pendentes** no mesmo produto coexistem e são votadas de forma independente. Duas correções simultâneas no mesmo campo (ex.: dois nomes diferentes propostos) também são válidas — a que fechar 3 aprovações primeiro se aplica; as outras continuam pendentes, agora comparando-se contra o novo valor.

#### Quem vê o quê

- **Qualquer pessoa** (inclusive deslogada) **pode ver** as correções pendentes — isso é importante para que quem está avaliando o produto saiba que há uma disputa sobre a informação.
- **Só usuário logado** pode **propor** e **votar**.

---

## 7. Páginas do app — em detalhe

### 7.1 Home (Início)
- **Papel:** ponto de entrada, CTA para Scan, descoberta passiva via feed.
- **Conteúdo:** botão grande de Scan + feed de avaliações recentes. Cada card do feed mostra: miniatura da foto do produto, nome e marca, a **nota final** (média das dimensões) daquela avaliação, autor (avatar + nome) e um trecho do comentário.
- **Quem acessa:** qualquer pessoa.

### 7.2 Scan
- **Papel:** abrir a câmera e ler um código de barras.
- **Conteúdo:** viewport da câmera com uma área de leitura destacada; instrução curta ("Aponte para o código de barras"); botão de cancelar.
- **Após leitura:** navega para a página do produto (ou para o cadastro, se barcode novo).
- **Quem acessa:** qualquer pessoa (o login só é pedido quando for de fato necessário — ao avaliar ou cadastrar).

### 7.3 Produto
- **Papel:** mostrar tudo sobre um produto, permitir avaliar e permitir sugerir/votar correções.
- **Conteúdo:** cabeçalho (foto, nome, marca, categoria), botão "Sugerir correção", resumo (nota final em destaque + decomposição por dimensão + contagem), botão "Avaliar" em destaque, lista de avaliações (cada uma com suas dimensões + comentário) — ou estado vazio quando não há nenhuma — e seção "Correções pendentes" (quando houver).
- **Quem acessa:** qualquer pessoa (leitura livre; avaliar, sugerir correção e votar exigem login).

### 7.4 Minhas avaliações
- **Papel:** histórico do que o usuário já avaliou.
- **Conteúdo:** lista das avaliações feitas pelo usuário logado. Cada item mostra o produto (foto em miniatura + nome + marca), as notas por dimensão (Qualidade, Custo-Benefício) e o comentário, com link para a página do produto. Estado vazio com CTA para o Scan.
- **Quem acessa:** apenas usuários logados. Deslogado vê mensagem "entre para ver suas avaliações" com link para Perfil.

### 7.5 Perfil (via header)
- **Papel:** conta + configurações gerais.
- **Conteúdo (deslogado):** formulário de login (email + senha); mensagem sobre por que vale a pena entrar.
- **Conteúdo (logado):** avatar (iniciais), nome, email, botão "Sair"; configurações de **tema** (claro/escuro) e **idioma** (PT/EN).
- **Quem acessa:** qualquer pessoa (e é aqui que deslogado vira logado).

---

## 8. Tom e identidade visual

- **Sério e profissional**, não lúdico. A interface deve transmitir confiança — o usuário está usando opinião real de outras pessoas para decidir uma compra.
- **Claro e direto**, sem jargões. Textos curtos e objetivos.
- **Mobile-first.** O uso típico é em pé, com uma mão, no corredor de um mercado. Toques grandes, hierarquia clara, zero fricção para chegar ao Scan.
- **Idiomas:** português (padrão) e inglês.

---

## 9. Fora do MVP (roadmap futuro)

Ideias já consideradas e **explicitamente adiadas** para não inflar o MVP:

- **Fotos nas avaliações** (o usuário, ao escrever uma avaliação, tira uma foto do produto em uso — diferente da **foto do produto** que é MVP).
- **Interações** entre usuários: curtir e responder avaliações.
- **Edição/exclusão** da própria avaliação.
- **QR code** como segundo formato de escaneamento.
- **Navegação e filtros por categoria** (a categoria em si é MVP como campo estruturado do produto; o que fica para depois é explorar/filtrar o app por ela — feeds por categoria, páginas de categoria, busca filtrada, etc.).
- **Novas dimensões de avaliação** além de Qualidade e Custo-Benefício (ex.: Durabilidade, Embalagem, Entrega). O modelo já suporta N dimensões, mas as primeiras são essas duas.
- **Pesos configuráveis** por dimensão no cálculo da nota final (hoje: peso igual para todas).
- **Painel de administração** para admins (a aprovação/rejeição de correções por admin existe como regra, mas a interface de admin em si fica para depois).
- **Avatar por upload** (hoje: iniciais geradas automaticamente a partir do nome).
- **Moderação** de conteúdo ofensivo em avaliações e comentários.
- **Busca** por nome de produto (hoje: só via barcode).
- **Perfil público** de outros usuários (ver histórico de avaliações de alguém).

Esses itens são explicitamente deixados de fora do MVP. Entram em versões seguintes, conforme validação.

---

## 10. Resumo em uma frase

> **Presta é o atalho entre "já ouvi falar desse produto" e "vale a pena?": aponta a câmera, lê o barcode e você tem a opinião real de quem já usou — ou deixa a sua.**
