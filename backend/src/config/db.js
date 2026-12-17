import mongoose from 'mongoose'
<<<<<<< HEAD
import dotenv from 'dotenv'
import { dirname, resolve } from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Load .env from the backend directory regardless of current working directory
dotenv.config({ path: resolve(__dirname, '../../.env') })

// For development, use in-memory MongoDB
const useInMemory = process.env.USE_MEMORY_MONGODB === 'true'

// Don't set a fallback URI if we're using in-memory MongoDB
let MONGODB_URI = process.env.MONGODB_URI

console.log('🔗 MongoDB Mode:', useInMemory ? '(in-memory)' : ('using URI from env'))

let mongoMemoryServer = null

const connectDB = async (retries = 3) => {
  try {
    if (useInMemory) {
      // Dynamic import for mongodb-memory-server to avoid issues
      const { MongoMemoryServer } = await import('mongodb-memory-server')
      mongoMemoryServer = await MongoMemoryServer.create()
      MONGODB_URI = mongoMemoryServer.getUri()
      console.log('🔧 Using in-memory MongoDB:', MONGODB_URI)
    }

    await mongoose.connect(MONGODB_URI, {
=======
import { env } from './env.js'

const connectDB = async (retries = 3) => {
  try {
    const hostName = env.MONGODB_URI.split('@')[1] ? env.MONGODB_URI.split('@')[1].split('/')[0] : 'localhost'
    console.log(`🔗 Connecting to MongoDB host: ${hostName}`)
    await mongoose.connect(env.MONGODB_URI, {
>>>>>>> e2ad0d19f15763686384961c3a66f5086c5e404e
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })
    console.log('✅ MongoDB connected successfully')
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message)
    if (retries > 0) {
      console.log(`Retrying in 3s... (${retries} attempts left)`)
      setTimeout(() => connectDB(retries - 1), 3000)
    } else {
      process.exit(1)
    }
  }
}

// Graceful shutdown helper
export const closeDB = async () => {
  try {
    await mongoose.disconnect()
    if (mongoMemoryServer) {
      await mongoMemoryServer.stop()
    }
  } catch (error) {
    console.error('Error closing database:', error.message)
  }
}

export default connectDB
