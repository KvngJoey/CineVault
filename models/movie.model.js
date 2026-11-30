import mongoose from 'mongoose';

// 1. The Blueprint (Schema)
const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Movie title is required'],
      trim: true, // removes accidental spaces  
      minlength: [2, 'Title must be at least 2 characters long'],
      maxlength: [100, 'Title cannot exceed 100 characters']
    },
    genre: {
      type: String,
      required: [true, 'Movie genre is required'],
      trim: true,
      enum: {
        values: ['Action', 'comedy', 'Drama', 
          'Sci-Fi', 'Horror', 'Animation', 'Documentary']
      }
    },
    watched: {
      type: Boolean,
      default: false // new movies start as unwatched!
    }
  },
  {
    timestamps: true // Automatically creates 'createdAt' and 'updatedAt' fields!
  }
);

// 2. The Model (creates the 'movies' collection in MongoDB)
const Movie = mongoose.model('Movie', movieSchema);

export default Movie;