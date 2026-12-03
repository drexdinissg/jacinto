# JACINTO — Umá loja di qualhidadi

Projeto final do Módulo 5 de RC: uma coleção de **jogos** com um server Express que expõe uma API e uma app React (Vite) que a utiliza.

## 1. Tema, grupo e features

**Turma:** TGPSI24-T

**Tema:** loja de jogos inspirada na Steam. Cada jogo tem um nome, um género (campo de escolha), um preço e uma avaliação (números), e um `url` que o identifica.

| Aluno | Nº | Feature | Foco |
|---|---|---|---|
| Dinis Gonçalves | 2224087 | **A · Acrescentar** e filtros | Frontend |
| Afonso Santos | 2224081 | **B · Apagar**, página principal e ordenação | Backend |

### Dinis Gonçalves — Feature A
- Rota `POST /api/jogos` no `server/server.js`, com a validação dos dados.
- Página de criar jogos (`CriarJogo` em `client/src/App.jsx`, rota `/criar-jogo`).
- Filtros da loja: «Grátis», género (tipo) e «Avaliação positiva» (≥ 70).

### Afonso Santos — Feature B
- Rota `DELETE /api/jogos/:url` no `server/server.js`.
- Botão de apagar no cartão do jogo (`client/src/jogos.jsx`, prop `onDelete`) e a função `removerJogo` em `App.jsx`.
- Página principal (`Loja` em `App.jsx`): cabeçalho, lista de jogos e cartões.
- Ordenação da lista: por avaliação, nome (A-Z) e preço.

### Feito pelos dois
- O CSS(maioria Dinis) (`client/src/index.css`).
- O `server/server.js` (base do Express, `GET /api/jogos`, leitura e gravação do `jogos.json`).
- Os jogos do `server/jogos.json`: primeiro adicionados à mão e, mais tarde, pelo próprio site.
- A página de cada jogo (`PaginaJogo`, rota `/jogo/:url`) com o banner.

## 2. Como pôr a app a correr

Requisitos: [Node.js](https://nodejs.org/) 18 ou superior e Git.

```bash
git clone <url-do-repositorio>
cd <pasta-do-repositorio>
```

São precisos dois terminais, um para o server e outro para o client.

**Terminal 1 — server (porta 3000)**

```bash
cd server
npm install
node server.js
```

(`npm start` faz o mesmo.)

Deve aparecer `Servidor ativo em http://localhost:3000`.

**Terminal 2 — client (Vite)**

```bash
cd client
npm install
npm run dev
```

Abra o endereço que o Vite mostra (normalmente `http://localhost:5173`).

O server tem que estar a correr antes de abrir a app; se não estiver, a lista mostra os jogos do ficheiro importado mas não é possível criar nem apagar pois para isso é necessário o server.js ligado.

### Estrutura

```
.
├── README.md
├── server/
│   ├── server.js        # API Express
│   ├── jogos.json       # "base de dados" (lida e gravada pelo server)
│   └── package.json
└── client/
    ├── index.html
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx      # rotas, loja, filtros, formulário de criar, página do jogo
        ├── jogos.jsx    # cartão de um jogo (imagem, nome, botão de apagar)
        ├── index.css
        └── assets/      # capas, banners/ e lixo.png
```

## 3. API (contrato)

Base: `http://localhost:3000/api`

Os dados ficam em `server/jogos.json`. O server lê o ficheiro em cada pedido e reescreve-o depois de cada `POST` ou `DELETE`, por isso as alterações mantêm-se depois de reiniciar o server.

### Formato de um jogo

```json
{
  "name": "ULTRAKILL",
  "url": "ultrakill",
  "type": "shooter",
  "avaliacao": 98,
  "preco": 21.49,
  "imagem": "./assets/ULTRAKILL.PNG",
  "banner": "./assets/banners/uk-b.png",
  "lixo": "./assets/lixo.png"
}
```

| Campo | Tipo | Descrição |
|---|---|---|
| `name` | texto | Nome do jogo (obrigatório) |
| `url` | texto | Identificador único, usado no endereço `/jogo/:url`, no `DELETE` e como referência do item (obrigatório, não pode repetir) |
| `type` | texto | Género — é o campo de escolha usado no filtro (obrigatório) |
| `preco` | número | Preço em euros, `≥ 0` (0 = grátis) |
| `avaliacao` | número | Avaliação de 0 a 100 |
| `imagem` | texto | Caminho da capa em `client/src/assets/` |
| `banner` | texto | Caminho do banner em `client/src/assets/banners/` |
| `lixo` | texto | Ícone do botão de apagar; o server põe sempre `./assets/lixo.png` |

> O identificador do item é o `url` (em vez de um `id` numérico). É escolhido por quem cria o jogo e o server recusa repetidos.

### `GET /api/jogos`

Devolve a lista de todos os jogos.

| Status | Corpo |
|---|---|
| `200 OK` | array de jogos |
| `500 Internal Server Error` | `{ "erro": "Erro ao carregar jogos" }` |

### `POST /api/jogos`

Cria um jogo novo. Corpo em JSON (`Content-Type: application/json`):

```json
{
  "name": "Hollow Knight",
  "type": "aventura",
  "preco": 14.79,
  "avaliacao": 97,
  "url": "hollow-knight",
  "imagem": "./assets/hollow-knight.png",
  "banner": "./assets/banners/hk-b.png"
}
```

Validação no server:
- `name`, `type`, `url`, `imagem` e `banner` são obrigatórios e têm de ser texto;
- `preco` e `avaliacao` são obrigatórios e têm de ser números;
- `preco ≥ 0` e `0 ≤ avaliacao ≤ 100`;
- o `url` não pode já existir.

Os campos de texto são guardados sem espaços no início e no fim (`trim`).

| Status | Quando | Corpo |
|---|---|---|
| `201 Created` | jogo criado e gravado | o jogo criado (mesmo formato do `GET`) |
| `400 Bad Request` | falta um campo | `{ "erro": "Preenche todos os campos" }` |
| `400 Bad Request` | tipo ou valor inválido | `{ "erro": "Dados inválidos" }` |
| `409 Conflict` | o `url` já existe | `{ "erro": "Este URL já existe" }` |
| `500 Internal Server Error` | erro ao ler/gravar | `{ "erro": "Erro ao criar jogo" }` |

### `DELETE /api/jogos/:url`

Apaga o jogo com esse `url`. O client envia o valor com `encodeURIComponent`.

| Status | Quando | Corpo |
|---|---|---|
| `204 No Content` | jogo apagado e ficheiro gravado | vazio |
| `404 Not Found` | não existe jogo com esse `url` | `{ "erro": "Jogo não encontrado" }` |
| `500 Internal Server Error` | erro ao ler/gravar | `{ "erro": "Erro ao remover jogo" }` |

### Rotas do client

| Caminho | Página |
|---|---|
| `/` | Loja: lista, ordenação (avaliação, nome, preço), filtro por tipo, «Grátis», «Avaliação positiva» (≥ 70) |
| `/criar-jogo` | Formulário para criar um jogo |
| `/jogo/:url` | Página de um jogo com o banner |
| qualquer outro | 404 — «jogo não encontrado!» |

## 4. Revisão do colega

### Revisão da feature A (Dinis), por Afonso Santos

O Afonso fez o apagar jogos. Cada cartão tem um botão com o ícone do lixo que chama onDelete(url). Isso vai à função removerJogo no App.jsx, que pede confirmação e faz um fetch com DELETE para /api/jogos/:url. No server, a rota procura o jogo pelo url com findIndex, tira-o com splice, grava o jogos.json e responde 204. Se não existir, responde 404. Uma coisa bem feita é que o jogo só sai da lista depois de o server confirmar, por isso a página nunca mostra uma coisa diferente do ficheiro. O que eu mudava era o erro: aparece num alert e não mostra a mensagem que vem do server. Ficava melhor numa mensagem na própria página.

### Revisão da feature B (Afonso), por Dinis Gonçalves

O Dinis fez os filtros da loja. No topo antes dos jogos tem os filtros junto com o botão de criar jogos e de ordenar usando uma label para o tipo de jogo e checkboxes para ver se o jogo é grátis ou se está com avaliações positivas. Os filtros estão cada um localizados em labels, os labels estão localizados no return da function loja() no App.jsx sendo que as funções funcionam como esperado, o filtro tipo vai buscar o tipo do jogo descrito no jogos.json, se colocar um tipo novo em um jogo qualquer adiciona aos tipos da tabela, a checkbox Grátis verifica no jogos.json se o jogo tem o custo assinalado como 0 e se sim deixa vísivel, se não tira do catálogo, a checkbox avaliação positiva verifica se o jogo tem uma classificação de pelo menos 70 (classificação usada pela steam para mostrar que o jogo é bom) a partir do jogos.json. O que eu mudaria: honestamente eu não acho que haja algo para mudar nesta função e mesmo se achasse teria falado com antecedência ao meu colega para chegar-mos a uma conclusão do resultado final.

## 5. Registo da semana

| Dia | Quem | O que fez | O que bloqueou e como se resolveu |
|---|---|---|---|
| Dia 1 | Dinis | Criação do Repositório, Instalação das Ferramentas, Estilização inicial e organização | Nada no geral porque era apenas a estilização |
| Dia 1 | Afonso | Página Principal, Bases, Imagens e organização | não tive problemas significativos nesta parte do projeto |
| Dia 2 | Dinis | Estilização, Página dos jogos, Filtros, Adição de Jogos e Criação de Jogos | Na página principal o carregamento das imagens estava bloqueado porque o Vite não reconhecia diretamente os caminhos guardados no JSON, tendo sido resolvido através de um import.meta.glob() para importar e gerar os URLs das imagens automaticamente. |
| Dia 2 | Afonso | Adição de jogos, Adição de Emojis, Estilização, Página 404 e Delete | tive problemas na adição da imagem do lixo mas o meu colega Dinis ajudou-me a resolver | tive problemas na página 404 mas fui ver a fixas anteriores como resolver | A unica coisa que eu fiz na estilização desse dia foi umas alterações pequenas que decorresem problemas | |
| Dia 3 | Dinis | Adição de jogos, melhorias nas imagens e README | Nada no geral |
| Dia 3 | Afonso | Adição de jogos, Estilização e README | estava a ter duvidas do que faltava eu fazer no README mas liguei ao Dinis e ele esclareceu-me as dúvidas |


## Uso de IA

- Dinis Gonçalves: Usei IA para me ajudar a interpretar alguns códigos do meu colega para não destruir o código, organizar-me e para me ajudar a implementar o server.js no final, já que começamos sem server.js, começamos por apenas utilizar as ferramentas do VITE. Também no final pedi ajuda na estilização dos botões e filtros. Também para correção de um bug que estava a acontecer nos filtros e para a estrutura do readme para deixar bonito.

- Afonso Santos: Usei IA para explicar-me que erros que eu estava a cometer e como corrigir, muitas vezes quando estava sem vontade de procurar pedia ajuda para a IA dizer onde estava a parte que eu queria editar (cheguei a pedir ajuda para me orientar a como fazer certas coisas na parte da estilização mas a IA mostrou que não dava para fazer o que eu queria de forma fácil por isso descartei a ideia) tambem cheguei a pedir informações de como se fazia certas coisas que eu não me lembrava.