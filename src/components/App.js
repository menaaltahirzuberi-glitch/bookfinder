import React, { useState, useEffect } from 'react';
import SearchBar from './SearchBar';
import BookList from './BookList';
import LoadingSpinner from './LoadingSpinner';
import booksData from '../data/books.json';
import '../styles/style.css';
import '../styles/responsive.css';

function App() {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load initial book data
  useEffect(() => {
    const loadBooks = async () => {
      setIsLoading(true);
      try {
        // Simulate API loading delay
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Set books from JSON data
        setBooks(booksData);
        setFilteredBooks(booksData);
        setError(null);
      } catch (err) {
        setError('Failed to load books. Please try again later.');
        console.error('Error loading books:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadBooks();
  }, []);

  // Handle search functionality
  const handleSearch = (term) => {
    setSearchTerm(term);
    
    if (!term.trim()) {
      setFilteredBooks(books);
      return;
    }

    const filtered = books.filter(book => {
      const searchLower = term.toLowerCase();
      return (
        book.title.toLowerCase().includes(searchLower) ||
        book.author.toLowerCase().includes(searchLower) ||
        book.genre.some(g => g.toLowerCase().includes(searchLower)) ||
        book.description.toLowerCase().includes(searchLower)
      );
    });

    setFilteredBooks(filtered);
  };

  // Clear search
  const handleClearSearch = () => {
    setSearchTerm('');
    setFilteredBooks(books);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <i className="fas fa-book"></i>
            BookFinder
          </h1>
          <p className="tagline">Find your next favorite read from our collection of classic literature</p>
        </div>
      </header>

      <main className="main-content">
        <section className="search-section">
          <SearchBar 
            onSearch={handleSearch}
            onClear={handleClearSearch}
            initialValue={searchTerm}
          />
          <div className="search-stats">
            {searchTerm ? (
              <p>Showing {filteredBooks.length} result{filteredBooks.length !== 1 ? 's' : ''} for "{searchTerm}"</p>
            ) : (
              <p>Browse our collection of {books.length} books</p>
            )}
          </div>
        </section>

        <section className="results-section">
          <div className="section-header">
            <h2 className="section-title">
              {searchTerm ? 'Search Results' : 'Featured Books'}
            </h2>
            <div className="result-count">
              {filteredBooks.length} Book{filteredBooks.length !== 1 ? 's' : ''}
            </div>
          </div>

          {isLoading ? (
            <LoadingSpinner />
          ) : error ? (
            <div className="error-message">
              <i className="fas fa-exclamation-triangle"></i>
              <p>{error}</p>
            </div>
          ) : (
            <BookList books={filteredBooks} />
          )}
        </section>
      </main>

      <footer className="app-footer">
        <div className="footer-content">
          <p className="footer-text">© {new Date().getFullYear()} BookSearch. All rights reserved.</p>
          <p className="api-attribution">
            Book covers provided by <a href="https://openlibrary.org/developers/api" target="_blank" rel="noopener noreferrer">Open Library API</a>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;