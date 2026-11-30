import Movie  from "../models/movie.model.js";

export const getAllMovies = async (req, res, next) => {
  try{
      const allMovies = await Movie.find()
      res.json(allMovies)
  }
  catch (err) {
    next(err)
  }
}

export const getMovieById = async (req, res, next) => {
  try{
    const movie = await Movie.findById(req.params.id)
    if(!movie) {
      return res.status(404).json({error : "Movie not found"})
    }
    res.json(movie)
  }
  catch(err) {
    next(err)
  }
}

export const createMovie = async (req, res, next) => {
  try{
    const { title, genre } = req.body
    if (!title || !genre) {
      return res.status(400).json({error: "Title and genre required"})
    }
    const newMovie = await Movie.create({ title, genre})
    res.status(201).json(newMovie)
  }
  catch (err){
    next(err)
  }
}

export const updateMovie = async (req, res, next) => {
  try {
    const movie = await Movie.findByIdAndUpdate(
      req.params.id,
      req.body,
      {new: true, runValidators: true}
    )
    if (!movie) {
      return res.status(404).json({error: "movie not found"})
    }
    res.json(movie)
  } catch (err) {
    next(err)
  }
}

export const deleteMovie = async (req, res, next) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id)
    if (!movie) {
      return res.status(404).json({ error: "Movie not found"})
    }
    res.json({message: "movie deleted successfully"})
  } catch (err) {
    next(err)
  }
}