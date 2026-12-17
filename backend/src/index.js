import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import http from 'http'
import dotenv from 'dotenv'
import { dirname, resolve } from 'path'
import { fileURLToPath } from 'url'
import connectDB from './config/db.js'
import User from './models/User.js'
import { setupSocketIO } from './socket/index.js'
import { errorHandler } from './middleware/errorHandler.js'
import { apiLimiter } from './middleware/rateLimiter.js'

// Routes
import authRoutes from './routes/auth.js'
import roomRoutes from './routes/rooms.js'
import sessionRoutes from './routes/sessions.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)
dotenv.config({ path: resolve(__dirname, '../.env') })

const app = express()
const server = http.createServer(app)
const PORT = process.env.PORT || 5000

// Middleware
app.use(helmet())

// Parse CORS origins from environment variable
const corsOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(',').map((origin) => origin.trim())
  : ['http://localhost:5173', 'http://localhost:3000']

const isDevOrigin = (origin) => {
  if (!origin) return true
  if (corsOrigins.includes(origin)) return true
  if (process.env.NODE_ENV !== 'production') {
    return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)
  }
  return false
}

console.log('[CORS] allowed origins:', corsOrigins)

app.use(
  cors({
    origin: (origin, callback) => {
      if (isDevOrigin(origin)) {
        callback(null, true)
      } else {
        callback(new Error(`Origin ${origin} not allowed by CORS`))
      }
    },
    credentials: true,
  })
)
app.use(express.json())
app.use(apiLimiter)

const seedInMemoryUsers = async () => {
  if (process.env.USE_MEMORY_MONGODB !== 'true') return
  try {
    const count = await User.countDocuments()
    if (count === 0) {
      await User.create([
        {
          username: 'alex',
          email: 'alex@devdop.com',
          password: 'password123',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
        },
        {
          username: 'jordan',
          email: 'jordan@devdop.com',
          password: 'password123',
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jordan',
        },
      ])
      console.log('🌱 Seeded demo users for in-memory DB: alex@devdop.com & jordan@devdop.com (password: password123)')
    }
  } catch (err) {
    console.error('⚠️ Demo user seed warning:', err.message)
  }
}

// Connect to MongoDB and seed demo users if running in-memory
connectDB().then(seedInMemoryUsers)

// Setup Socket.io
setupSocketIO(server)

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/rooms', roomRoutes)
app.use('/api/sessions', sessionRoutes)

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() })
})

// Error handling middleware
app.use(errorHandler)

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('👋 Shutting down gracefully...')
  server.close(() => {
    console.log('✅ Server closed')
    process.exit(0)
  })
})

// Start server
server.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════╗
║   🚀 Devdop Backend Server Ready   ║
║   ✅ Server running on port ${PORT}      ║
║   🔗 Socket.io enabled             ║
║   💾 MongoDB connected             ║
╚════════════════════════════════════╝
  `)
})
