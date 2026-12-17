import mongoose from 'mongoose'

const sessionSchema = new mongoose.Schema(
  {
    roomId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Room',
      required: true,
    },
    users: [
      {
        userId: mongoose.Schema.Types.ObjectId,
        username: String,
      },
    ],
    files: [
      {
        name: { type: String, default: 'main.js' },
        content: { type: String, default: '// Start coding here... \n' },
        language: { type: String, default: 'javascript' },
      },
    ],
    activeFile: { type: String, default: 'main.js' },
    language: {
      type: String,
      enum: ['javascript', 'python', 'java', 'cpp', 'go', 'typescript', 'rust', 'c'],
      default: 'javascript',
    },
    executionLogs: [
      {
        timestamp: { type: Date, default: Date.now },
        code: String,
        output: String,
        status: String,
        executedBy: String,
        durationMs: { type: Number, default: 0 },
      },
    ],
    messages: [
      {
        id: String,
        clientMsgId: String,
        userId: String,
        username: String,
        message: String,
        timestamp: { type: Date, default: Date.now },
      },
    ],
  },
  {
    timestamps: true,
  }
)

sessionSchema.index({ roomId: 1 })
sessionSchema.index({ 'users.userId': 1 })
sessionSchema.index({ createdAt: 1 }, { expireAfterSeconds: 2592000 })

export default mongoose.model('Session', sessionSchema)
