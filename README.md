# Catálogo de Livros — Harry Potter

Aplicação React (Vite) que consome a [PotterAPI](https://github.com/fedeperin/potterapi), lista os livros (título e ano) e mostra um card com os detalhes e a capa do livro selecionado.

## Como executar

```bash
npm install
npm run dev
```

Abra o endereço local informado pelo Vite (normalmente http://localhost:5173).

## Estrutura

```
src/
├── components/
│   ├── BookList/      # lista de livros (map + key estável)
│   ├── BookItem/      # item clicável: apenas título e ano
│   └── BookDetails/   # card com capa, título, ano, descrição e páginas
├── utils/getYear.js   # extrai o ano de releaseDate
├── App.jsx            # estados e função buscarLivros()
└── main.jsx
```

## Requisitos atendidos

- Botão com o texto exato **Buscar Livros**; nenhuma consulta automática (só após o clique).
- `fetch` com verificação de `response.ok` e `response.json()`.
- Estados: `books`, `selectedBook`, `loading`, `error`, `searched`.
- Mensagem **Carregando livros...** e botão desabilitado durante a requisição.
- Tratamento de erro HTTP e de falha de rede com mensagem compreensível.
- Lista renderizada com `map()`, `key={book.number}`, mostrando somente título e ano.
- Card de detalhes com título, ano, descrição, páginas e capa (`object-fit: contain`, sem distorção).
- Fallback quando não há capa (ou a imagem falha ao carregar).
- Orientação inicial: "Selecione um livro para visualizar os detalhes."
- Layout responsivo e animação discreta ao abrir o card (desafio complementar).

## Teste de falha de rede

No DevTools do navegador (aba Network), marque **Offline** e clique em **Buscar Livros**.
