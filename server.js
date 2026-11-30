import express from 'express';

const app = express();
const PORT = 3000;

// ----------------------------------------------------
// MIDDLEWARE: Parse incoming JSON in request bodies
// ----------------------------------------------------
app.use(express.json());

// Serve static frontend files (HTML, CSS, JS) from the "public" folder
app.use(express.static('public'));

// ----------------------------------------------------
// IN-MEMORY DATABASE (Sample Data)
// ----------------------------------------------------
let books = [
  { id: 1, title: 'The Pragmatic Programmer', author: 'Andy Hunt', price: 39.99 },
  { id: 2, title: 'Clean Code', author: 'Robert C. Martin', price: 29.99 },
  { id: 3, title: 'JavaScript: The Good Parts', author: 'Douglas Crockford', price: 19.99 }
];

// ----------------------------------------------------
// ROUTES
// ----------------------------------------------------

// 1. GET ALL books (with optional ?author= query filter)
app.get('/api/books', (req, res) => {
  const { author } = req.query;

  if (author) {
    const filtered = books.filter(b => b.author.toLowerCase().includes(author.toLowerCase()));
    return res.json(filtered);
  }

  res.json(books);
});

// 2. GET a single book by ID
app.get('/api/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id, 10);
  const book = books.find(b => b.id === bookId);

  if (!book) {
    // 404 means "Not Found"
    return res.status(404).json({ error: `Book with id ${bookId} not found` });
  }

  res.json(book);
});

// 3. POST - Create a new book
app.post('/api/books', (req, res) => {
  const { title, author, price } = req.body;

  // Basic validation
  if (!title || !author) {
    // 400 means "Bad Request" (client forgot required fields)
    return res.status(400).json({ error: 'Title and author are required!' });
  }

  const newBook = {
    id: books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1,
    title,
    author,
    price: price || 0
  };

  books.push(newBook);

  // 201 means "Created successfully"
  res.status(201).json({
    message: 'Book created successfully!',
    book: newBook
  });
});

// 4. DELETE a book by ID
app.delete('/api/books/:id', (req, res) => {
  const bookId = parseInt(req.params.id, 10);
  const initialLength = books.length;
  
  books = books.filter(b => b.id !== bookId);

  if (books.length === initialLength) {
    return res.status(404).json({ error: `Book with id ${bookId} not found` });
  }

  res.json({ message: `Book ${bookId} deleted successfully` });
});

app.put('/api/books/:id' , (req , res) => {
  const bookId = parseInt(req.params.id, 10);
  const bookIndex = books.findIndex(b => b.id === bookId);

  if (bookIndex === -1) {
    return res.status(404).json({error: `Book with id ${bookId} not found`})
  }
  books[bookIndex] = {
    ...books[bookIndex],
    ...req.body,
    id: bookId
  };

  res.json({
    message: 'Book updated successfully!',
    book: books[bookIndex]
  })
})
// Start the server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
