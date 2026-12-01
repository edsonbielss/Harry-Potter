import { useState } from "react";
import { getYear } from "../../utils/getYear.js";
import "./BookDetails.css";

function BookDetails({ book }) {
  const [failedCover, setFailedCover] = useState(null);

  if (!book) {
    return (
      <p className="details-placeholder">
        Selecione um livro para visualizar os detalhes.
      </p>
    );
  }

  const year = getYear(book.releaseDate);
  const hasCover = Boolean(book.cover) && failedCover !== book.cover;

  return (
    <article className="book-card">
      {hasCover ? (
        <img
          className="book-card__cover"
          src={book.cover}
          alt={`Capa do livro ${book.title}`}
          onError={() => setFailedCover(book.cover)}
        />
      ) : (
        <div className="book-card__no-cover">Capa indisponível</div>
      )}

      <div className="book-card__info">
        <h2>{book.title}</h2>
        <p>
          <strong>Ano de publicação:</strong> {year}
        </p>
        <p className="book-card__description">
          {book.description || "Descrição não disponível."}
        </p>
        <p>
          <strong>Número de páginas:</strong>{" "}
          {book.pages ?? "Não informado"}
        </p>
      </div>
    </article>
  );
}

export default BookDetails;
