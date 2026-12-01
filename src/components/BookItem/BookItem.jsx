import { getYear } from "../../utils/getYear.js";
import "./BookItem.css";

function BookItem({ book, isSelected, onSelectBook }) {
  return (
    <li>
      <button
        type="button"
        className={`book-item ${isSelected ? "book-item--selected" : ""}`}
        onClick={() => onSelectBook(book)}
        aria-pressed={isSelected}
      >
        <strong className="book-item__title">{book.title}</strong>
        <span className="book-item__year">{getYear(book.releaseDate)}</span>
      </button>
    </li>
  );
}

export default BookItem;
