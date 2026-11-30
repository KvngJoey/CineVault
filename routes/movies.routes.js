import express from 'express';
import { 
  getAllMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie} from '../controllers/movies.controller.js';
import { validateId } from '../middleware/validateId.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();


// 2. Your checkApiKey middleware
function checkApiKey(req, res, next) {
  const { apiKey } = req.query;
  if (apiKey !== process.env.API_KEY) {
    return res.status(403).json({ error: "Access Denied: Invalid or missing API key" });
  }
  next();
}

// 3. Your routes (notice: router.get('/') instead of app.get('/api/movies'))
router.get('/', getAllMovies);
router.get('/:id', validateId,getMovieById);
router.post('/', authenticate,createMovie);
router.put('/:id', authenticate, validateId,updateMovie);
router.delete('/:id',authenticate,validateId, deleteMovie);

// 4. Export the router so the main server can use it!
export default router;