import { useEffect, useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { DashboardHeader } from '../components/dashboard/DashboardHeader'
import { CodeViewModal } from '../components/dashboard/CodeViewModal'
import { SessionList } from '../components/dashboard/SessionList'
import { useAuthStore } from '../store/authStore'
import * as api from '../api/index'

export const DashboardPage = () => {
  const navigate = useNavigate()
  const { user } = useAuthStore()

  const [sessions, setSessions] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [isCreatingRoom, setIsCreatingRoom] = useState(false)
  const [joinRoomCode, setJoinRoomCode] = useState('')

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedLanguage, setSelectedLanguage] = useState('all')

  const [selectedSession, setSelectedSession] = useState(null)
  const [sessionDetails, setSessionDetails] = useState(null)
  const [isLoadingCode, setIsLoadingCode] = useState(false)

  const fetchSessions = async () => {
    setIsLoading(true)
    try {
      const data = await api.getSessions()
      setSessions(Array.isArray(data) ? data : [])
    } catch (error) {
      toast.error('Failed to load sessions')
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchSessions()
  }, [])

  const handleCreateRoom = async () => {
    setIsCreatingRoom(true)
    try {
      const room = await api.createRoom()
      toast.success(`Room ${room.roomCode} created!`)
      navigate(`/room/${room.roomCode}`)
    } catch (error) {
      const errorMsg = error?.message || error?.data?.message || 'Failed to create room'
      toast.error(errorMsg)
    } finally {
      setIsCreatingRoom(false)
    }
  }

  const handleJoinByCode = (e) => {
    e.preventDefault()
    const code = joinRoomCode.trim().toUpperCase()
    if (!code) {
      toast.error('Please enter a room code')
      return
    }
    navigate(`/room/${code}`)
  }

  const handleViewCode = async (session) => {
    setSelectedSession(session)
    setIsLoadingCode(true)
    try {
      const details = await api.getSession(session.id)
      setSessionDetails(details)
    } catch (error) {
      console.error('Failed to load session details:', error)
      toast.error('Could not fetch session code')
      setSessionDetails({
        files: [{ name: 'main.js', content: '// No code recorded in history', language: session.language || 'javascript' }],
      })
    } finally {
      setIsLoadingCode(false)
    }
  }

  const filteredSessions = useMemo(() => {
    return sessions.filter((s) => {
      const matchesSearch =
        searchQuery === '' ||
        (s.roomCode && s.roomCode.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (s.participants && s.participants.some((p) => p.toLowerCase().includes(searchQuery.toLowerCase())))
      const matchesLang =
        selectedLanguage === 'all' || s.language?.toLowerCase() === selectedLanguage.toLowerCase()
      return matchesSearch && matchesLang
    })
  }, [sessions, searchQuery, selectedLanguage])

  const stats = useMemo(() => {
    const total = sessions.length
    const uniqueParticipants = new Set()
    sessions.forEach((s) => {
      if (Array.isArray(s.participants)) {
        s.participants.forEach((p) => uniqueParticipants.add(p))
      }
    })
    const languagesCount = new Set(sessions.map((s) => s.language).filter(Boolean)).size
    return {
      total,
      collaborators: uniqueParticipants.size,
      languages: languagesCount,
    }
  }, [sessions])

  return (
    <div className="min-h-screen bg-primary text-text-primary">
      <DashboardHeader
        username={user?.username}
        sessionCount={sessions.length}
        stats={stats}
        joinRoomCode={joinRoomCode}
        setJoinRoomCode={setJoinRoomCode}
        onJoinByCode={handleJoinByCode}
        onCreateRoom={handleCreateRoom}
        isCreatingRoom={isCreatingRoom}
        onRefresh={fetchSessions}
        isLoading={isLoading}
      />

      <SessionList
        sessions={filteredSessions}
        isLoading={isLoading}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedLanguage={selectedLanguage}
        setSelectedLanguage={setSelectedLanguage}
        onViewCode={handleViewCode}
        onEnterRoom={(code) => navigate(`/room/${code}`)}
        onCreateRoom={handleCreateRoom}
      />

      <CodeViewModal
        selectedSession={selectedSession}
        sessionDetails={sessionDetails}
        isLoadingCode={isLoadingCode}
        onClose={() => {
          setSelectedSession(null)
          setSessionDetails(null)
        }}
      />
    </div>
  )
}

