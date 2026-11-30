// ========================================================
// 1. STATE & DOM ELEMENTS
// ========================================================
const authSection = document.getElementById('authSection');
const addMovieSection = document.getElementById('addMovieSection');
const userStatus = document.getElementById('userStatus');
const logoutBtn = document.getElementById('logoutBtn');
const authHint = document.getElementById('authHint');
const toast = document.getElementById('toast');

const showLoginTab = document.getElementById('showLoginTab');
const showRegisterTab = document.getElementById('showRegisterTab');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const addMovieForm = document.getElementById('addMovieForm');

const moviesGrid = document.getElementById('moviesGrid');
const movieCount = document.getElementById('movieCount');

// Helper: Show temporary banner messages
function showToast(message, type = 'success') {
  toast.textContent = message;
  toast.className = `toast ${type}`;
  setTimeout(() => {
    toast.className = 'toast hidden';
  }, 3500);
}

// Helper: Get saved JWT token from browser localStorage
function getToken() {
  return localStorage.getItem('token');
}

function getUser() {
  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
}

// ========================================================
// 2. UI STATE UPDATER (Logged In vs Logged Out)
// ========================================================
function updateAuthUI() {
  const token = getToken();
  const user = getUser();

  if (token && user) {
    // Logged IN state
    authSection.classList.add('hidden');
    addMovieSection.classList.remove('hidden');
    logoutBtn.classList.remove('hidden');
    authHint.classList.add('hidden');
    userStatus.textContent = `Logged in as ${user.username}`;
  } else {
    // Logged OUT state
    authSection.classList.remove('hidden');
    addMovieSection.classList.add('hidden');
    logoutBtn.classList.add('hidden');
    authHint.classList.remove('hidden');
    userStatus.textContent = 'Guest Mode';
  }
}

// ========================================================
// 3. AUTHENTICATION HANDLERS (Register, Login, Logout)
// ========================================================
showLoginTab.addEventListener('click', () => {
  showLoginTab.classList.add('active');
  showRegisterTab.classList.remove('active');
  loginForm.classList.remove('hidden');
  registerForm.classList.add('hidden');
});

showRegisterTab.addEventListener('click', () => {
  showRegisterTab.classList.add('active');
  showLoginTab.classList.remove('active');
  registerForm.classList.remove('hidden');
  loginForm.classList.add('hidden');
});

// Register Submit
registerForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = document.getElementById('regUsername').value;
  const email = document.getElementById('regEmail').value;
  const password = document.getElementById('regPassword').value;

  try {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password })
    });
    const data = await res.json();

    if (!res.ok) {
      return showToast(data.error || data.detail?.[0] || 'Registration failed', 'error');
    }

    showToast('Account created! Now log in with your credentials.', 'success');
    registerForm.reset();
    showLoginTab.click();
  } catch (err) {
    showToast('Network error during registration', 'error');
  }
});

// Login Submit
loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  try {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();

    if (!res.ok) {
      return showToast(data.error || 'Login failed', 'error');
    }

    // Save JWT token and user details in browser storage!
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));

    showToast(`Welcome back, ${data.user.username}!`, 'success');
    loginForm.reset();
    updateAuthUI();
    loadMovies(); // Reload to show action buttons
  } catch (err) {
    showToast('Network error during login', 'error');
  }
});

// Logout
logoutBtn.addEventListener('click', () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  showToast('Logged out successfully', 'success');
  updateAuthUI();
  loadMovies();
});

// ========================================================
// 4. MOVIE CRUD OPERATIONS (Using JWT Authorization Header)
// ========================================================

// READ: Fetch all movies (Public)
async function loadMovies() {
  try {
    const res = await fetch('/api/movies');
    const movies = await res.json();

    movieCount.textContent = movies.length;
    moviesGrid.innerHTML = '';

    if (movies.length === 0) {
      moviesGrid.innerHTML = '<p style="color:#94a3b8;">No movies yet. Log in and add one!</p>';
      return;
    }

    const isLoggedIn = Boolean(getToken());

    movies.forEach((movie) => {
      const card = document.createElement('div');
      card.className = `movie-card ${movie.watched ? 'watched-card' : ''}`;

      const info = document.createElement('div');
      info.innerHTML = `
        <span class="movie-genre">${movie.genre}</span>
        <div class="movie-title">${movie.title}</div>
      `;
      card.appendChild(info);

      // Show Update & Delete buttons only if user is logged in
      if (isLoggedIn) {
        const actions = document.createElement('div');
        actions.className = 'movie-actions';

        const toggleBtn = document.createElement('button');
        toggleBtn.className = `btn btn-watched ${movie.watched ? 'is-watched' : ''}`;
        toggleBtn.textContent = movie.watched ? '✓ Watched' : 'Mark Watched';
        toggleBtn.addEventListener('click', () => toggleWatched(movie._id, !movie.watched));

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'btn btn-danger';
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', () => deleteMovie(movie._id));

        actions.appendChild(toggleBtn);
        actions.appendChild(deleteBtn);
        card.appendChild(actions);
      }

      moviesGrid.appendChild(card);
    });
  } catch (err) {
    showToast('Failed to load movies', 'error');
  }
}

// CREATE: Add a new movie (Protected by JWT)
addMovieForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = document.getElementById('movieTitle').value;
  const genre = document.getElementById('movieGenre').value;

  try {
    const res = await fetch('/api/movies', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getToken()}`
      },
      body: JSON.stringify({ title, genre })
    });
    const data = await res.json();

    if (!res.ok) {
      return showToast(data.error || data.detail?.[0] || 'Failed to add movie', 'error');
    }

    showToast(`Added "${data.title}"!`, 'success');
    addMovieForm.reset();
    loadMovies();
  } catch (err) {
    showToast('Network error adding movie', 'error');
  }
});

// UPDATE: Toggle watched status (Protected by JWT)
async function toggleWatched(id, newWatchedState) {
  try {
    const res = await fetch(`/api/movies/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${getToken()}`
      },
      body: JSON.stringify({ watched: newWatchedState })
    });

    if (res.ok) {
      loadMovies();
    } else {
      const data = await res.json();
      showToast(data.error || 'Failed to update movie', 'error');
    }
  } catch (err) {
    showToast('Network error updating movie', 'error');
  }
}

// DELETE: Remove movie (Protected by JWT)
async function deleteMovie(id) {
  try {
    const res = await fetch(`/api/movies/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${getToken()}`
      }
    });

    if (res.ok) {
      showToast('Movie deleted', 'success');
      loadMovies();
    } else {
      const data = await res.json();
      showToast(data.error || 'Failed to delete movie', 'error');
    }
  } catch (err) {
    showToast('Network error deleting movie', 'error');
  }
}

// Initialize on page load
updateAuthUI();
loadMovies();
