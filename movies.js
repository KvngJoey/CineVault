import express from "express"
import mongoose from "mongoose"
import movieRouter from "./routes/movies.routes.js"
import 'dotenv/config'
import authRouter from './routes/auth.routes.js'
import cors from 'cors'
import helmet from "helmet"

const app = express()
const PORT = process.env.PORT || 4000

// Global Middleware
app.use(express.json())
app.use(helmet())
app.use(cors())
app.use(express.static("public"))

// Logger
app.use((req, res, next) => {
    const time = new Date().toLocaleTimeString();
    console.log(`[${time}] ${req.method} ${req.url}`);
    next()
})

app.use('/api/movies', movieRouter)
app.use('/api/auth', authRouter)

// 404 Handler: Catches any route that doesn't exist
app.use((req, res) => {
    res.status(404).json({ error: `Route ${req.method} ${req.url} not found` })
})

// Central Error Handler: catches all thrown errors
app.use((err, req, res, next) => {
    console.error("💥 An error occurred:", err.message);

    if (err.name === 'ValidationError') {
        const message = Object.values(err.errors).map(val =>
            val.message
        )
        return res.status(400).json({
            error : "validation Failed",
            detail : message
        })
    }
    // Default 500 Internal Server Error
    res.status(err.status || 500).json({
        error: "Internal Server Error",
        message: err.message || "Something went wrong on the server"
    })
})

// Connect to MongoDB first, THEN start the server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB Atlas!");
    app.listen(PORT, () => {
      console.log(`🚀 Server listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1); // Stop the server if DB connection fails
  });