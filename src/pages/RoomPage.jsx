import { useEffect, useRef } from 'react'
import { useNavigate, useParams, useLocation } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuthStore } from '../store/authStore'
import { useSocket } from '../hooks/useSocket'
import { SOCKET_EVENTS } from '../utils/constants'
import { RoomLayout } from '../components/room/RoomLayout'

export const RoomPage = () => {
  const { roomCode } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { isLoggedIn, user } = useAuthStore()
  const { socket, emit } = useSocket()
  const hasEmittedLeave = useRef(false)

  // Emit leave event on page unload
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (socket && roomCode && !hasEmittedLeave.current) {
        emit(SOCKET_EVENTS.LEAVE_ROOM, {
          roomId: null,
          username: user?.username || 'User',
        })
        hasEmittedLeave.current = true
      }
      e.preventDefault()
      e.returnValue = ''
    }

    const handlePageExit = () => {
      if (socket && roomCode && !hasEmittedLeave.current) {
        emit(SOCKET_EVENTS.LEAVE_ROOM, {
          roomId: null,
          username: user?.username || 'User',
        })
        hasEmittedLeave.current = true
      }
    }

    window.addEventListener('beforeunload', handleBeforeUnload)
    window.addEventListener('pagehide', handlePageExit)

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
      window.removeEventListener('pagehide', handlePageExit)
    }
  }, [socket, roomCode, user, emit])

  // Handle navigation away
  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login')
      return
    }

    if (!roomCode) {
      toast.error('Invalid room code')
      navigate('/')
    }
  }, [roomCode, isLoggedIn, navigate])

  if (!roomCode) {
    return null
  }

  return <RoomLayout />
}
