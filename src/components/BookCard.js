import React, { useState, useEffect } from 'react';

function BookCard({ book }) {
  const [coverUrl, setCoverUrl] = useState('');
  const [imageError, setImageError] = useState(false);

  // Fetch book cover from Open Library API
  useEffect(() => {
    const fetchBookCover = async () => {
      try {
        if (book.isbn) {
          // Try Open Library Covers API
          const url = `https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg?default=false`;
          setCoverUrl(url);
        }
      } catch (error) {
        console.error('Error fetching book cover:', error);
        setImageError(true);
      }
    };

    fetchBookCover();
  }, [book.isbn]);

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <article className="book-card" role="article" aria-label={`Book: ${book.title} by ${book.author}`}>
      <div className="book-image-container">
        {coverUrl && !imageError ? (
          <img 
            src={coverUrl} 
            alt={`Cover of ${book.title}`}
            className="book-image"
            onError={handleImageError}
            loading="lazy"
          />
        ) : (
          <div className="book-placeholder">
            <i className="fas fa-book-open"></i>
          </div>
        )}
      </div>
      
      <div className="book-content">
        <h3 className="book-title">{book.title}</h3>
        
        <div className="book-author">
          <i className="fas fa-user-pen"></i>
          {book.author}
        </div>
        
        <p className="book-description">{book.description}</p>
        
        <div className="book-meta">
          <span className="book-year">
            <i className="fas fa-calendar"></i>
            {book.year}
          </span>
          
          <span className="book-pages">
            <i className="fas fa-file-lines"></i>
            {book.pages} pages
          </span>
        </div>
        
        <div className="book-genres">
          {book.genre && book.genre.map((genre, index) => (
            <span key={index} className="genre-tag">
              {genre}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default BookCard;