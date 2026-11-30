// Connect HTML elements
const booksGrid = document.getElementById('booksGrid');
const bookCount = document.getElementById('bookCount');
const addBookForm = document.getElementById('addBookForm');

// ========================================================
// 1. READ: Fetch all books from Express API (GET /api/books)
// ========================================================
async function loadBooks() {
  try {
    const res = await fetch('/api/books');
    const books = await res.json();

    bookCount.textContent = books.length;
    booksGrid.innerHTML = '';

    if (books.length === 0) {
      booksGrid.innerHTML = '<p style="color: #718096;">No books in inventory yet.</p>';
      return;
    }

    // Render each book as a card
    books.forEach(book => {
      const card = document.createElement('div');
      card.className = 'book-card';
      card.innerHTML = `
        <div>
          <div class="book-title">${book.title}</div>
          <div class="book-author">By ${book.author}</div>
        </div>
        <div class="book-footer">
          <span class="book-price">$${Number(book.price).toFixed(2)}</span>
          <button class="btn btn-danger" onclick="deleteBook(${book.id})">Delete</button>
        </div>
      `;
      booksGrid.appendChild(card);
    });
  } catch (error) {
    console.error('Error loading books:', error);
  }
}

// ========================================================
// 2. CREATE: Send a new book to Express API (POST /api/books)
// ========================================================
addBookForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const title = document.getElementById('title').value;
  const author = document.getElementById('author').value;
  const price = parseFloat(document.getElementById('price').value);

  try {
    const res = await fetch('/api/books', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, author, price })
    });

    if (res.ok) {
      addBookForm.reset();
      loadBooks(); // Refresh UI with updated list
    } else {
      const err = await res.json();
      alert(err.error || 'Failed to add book');
    }
  } catch (error) {
    console.error('Error adding book:', error);
  }
});

// ========================================================
// 3. DELETE: Remove a book from Express API (DELETE /api/books/:id)
// ========================================================
async function deleteBook(id) {
  if (!confirm('Are you sure you want to delete this book?')) return;

  try {
    const res = await fetch(`/api/books/${id}`, {
      method: 'DELETE'
    });

    if (res.ok) {
      loadBooks(); // Refresh UI
    } else {
      alert('Failed to delete book');
    }
  } catch (error) {
    console.error('Error deleting book:', error);
  }
}

// Initial load on page startup
loadBooks();
