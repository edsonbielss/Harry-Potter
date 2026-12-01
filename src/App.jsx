import { useState } from "react";
import BookList from "./components/BookList/BookList.jsx";
import BookDetails from "./components/BookDetails/BookDetails.jsx";
import "./App.css";

const API_BASE = "https://potterapi-fedeperin.vercel.app";

function App() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [language, setLanguage] = useState("en");

  async function buscarLivros() {
    setLoading(true);
    setError("");
    setSearched(true);
    setSelectedBook(null);

    try {
      const response = await fetch(`${API_BASE}/${language}/books`);

      if (!response.ok) {
        throw new Error(
          `Não foi possível consultar os livros (erro HTTP ${response.status}). Tente novamente.`
        );
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("A API retornou um formato inesperado de dados.");
      }

      setBooks(data);
    } catch (err) {
      // TypeError = falha de rede (fetch rejeitado antes de haver resposta HTTP)
      const message =
        err instanceof TypeError
          ? "Falha de rede. Verifique sua conexão com a internet e tente novamente."
          : err.message || "Ocorreu um erro inesperado.";
      setError(message);
      setBooks([]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="app">
      <header className="app-header">
        <h1>Catálogo de Livros — Harry Potter</h1>
        <div className="controls">
          <label className="language-select">
            Idioma dos livros:{" "}
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              disabled={loading}
            >
              <option value="en">Inglês</option>
              <option value="pt">Português</option>
            </select>
          </label>
          <button
            className="search-button"
            onClick={buscarLivros}
            disabled={loading}
          >
            {loading ? "Buscando..." : "Buscar Livros"}
          </button>
        </div>
      </header>

      <div className="status-area" aria-live="polite">
        {loading && <p className="loading">Carregando livros...</p>}
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
      </div>

      <div className="content">
        <section className="list-area" aria-label="Lista de livros">
          {!loading && !error && !searched && (
            <p className="hint">
              Clique em “Buscar Livros” para carregar a lista.
            </p>
          )}
          {!loading && !error && searched && books.length === 0 && (
            <p className="hint">Nenhum livro encontrado.</p>
          )}
          {books.length > 0 && (
            <BookList
              books={books}
              selectedBook={selectedBook}
              onSelectBook={setSelectedBook}
            />
          )}
        </section>

        <section className="details-area" aria-label="Detalhes do livro">
          <BookDetails book={selectedBook} />
        </section>
      </div>
    </main>
  );
}

export default App;
