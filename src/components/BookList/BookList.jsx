import BookItem from "../BookItem/BookItem.jsx";
import "./BookList.css";

function BookList({ books, selectedBook, onSelectBook }) {
  return (
    <ul className="book-list">
      {books.map((book) => (
        <BookItem
          key={book.number}
          book={book}
          isSelected={selectedBook?.number === book.number}
          onSelectBook={onSelectBook}
        />
      ))}
    </ul>
  );
}

export default BookList;
