import React from 'react';
import BookCard from './BookCard';

function BookList({ books }) {
  if (books.length === 0) {
    return (
      <div className="no-results">
        <i className="fas fa-book-open"></i>
        <h3>No books found</h3>
        <p>Try searching with different keywords or browse all books.</p>
      </div>
    );
  }

  return (
    <div className="book-grid" role="list" aria-label="Book search results">
      {books.map(book => (
        <div key={book.id} role="listitem">
          <BookCard book={book} />
        </div>
      ))}
    </div>
  );
}

export default BookList;