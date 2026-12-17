import { Server } from 'socket.io'
import { verifyToken } from '../utils/generateToken.js'
import { handleRoomJoin, handleRoomLeave, handleKickUser, handleLockRoom, handleDisconnect } from './roomHandler.js'
import { handleCodeChange, handleCursorMove, handleFollowUser, handleLanguageChange } from './codeHandler.js'
import { handleChatMessage } from './chatHandler.js'
import { handleWebRTCSignaling } from './rtcHandler.js'
import { getCorsOrigins } from '../config/cors.js'

export const setupSocketIO = (server) => {
  const corsOrigins = getCorsOrigins()

  const io = new Server(server, {
    cors: {
      origin: (origin, callback) => {
        if (!origin || corsOrigins.includes(origin) || (process.env.NODE_ENV !== 'production' && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin))) {
          callback(null, true)
        } else {
          callback(new Error(`Socket origin ${origin} not allowed`))
        }
      },
      methods: ['GET', 'POST'],
      credentials: true,
    },
  })

  // JWT Auth Middleware
  io.use((socket, next) => {
    try {
      const token = socket.handshake.auth?.token

      if (!token) {
        return next(new Error('No token provided'))
      }

      const decoded = verifyToken(token)
      socket.user = decoded
      next()
    } catch (error) {
      next(new Error('Invalid token'))
    }
  })

  io.on('connection', (socket) => {
    handleRoomJoin(io, socket)
    handleRoomLeave(io, socket)
    handleKickUser(io, socket)
    handleLockRoom(io, socket)

    handleCodeChange(io, socket)
    handleCursorMove(io, socket)
    handleLanguageChange(io, socket)

    handleChatMessage(io, socket)
    handleWebRTCSignaling(io, socket)

    handleDisconnect(io, socket)
  })

  return io
}
