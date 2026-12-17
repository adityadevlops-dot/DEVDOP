/* ── BACKEND INTEGRATION POINTS ──
   - Emit code changes through Socket.io: socket.emit('code:change', { code, language })
   - Listen for remote code changes: socket.on('code:change')
   - Handle remote cursor positions merged with local changes
   - Current status: State management only, no socket integration
*/

import { useCallback, useRef, useEffect } from 'react'
import { useRoomStore } from '../store/roomStore'
import { useSocket } from './useSocket'
import { SOCKET_EVENTS } from '../utils/constants'

export const useEditor = () => {
  const { code, language, setCode, setLanguage, roomId } = useRoomStore()
  const { emit, socket } = useSocket()
  
  // Debounce timer ref
  const debounceTimerRef = useRef(null)

  const handleCodeChange = useCallback(
    (newCode) => {
      setCode(newCode)
      
      // Debounce socket emission (500ms)
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }
      
      debounceTimerRef.current = setTimeout(() => {
        if (socket && roomId) {
          emit(SOCKET_EVENTS.CODE_CHANGE, { 
            roomId, 
            code: newCode, 
            language 
          })
          console.log('[EDITOR] code changed, length:', newCode.length, 'emitted to socket')
        }
      }, 500)
    },
    [setCode, emit, socket, roomId, language]
  )

  const handleLanguageChange = useCallback(
    (newLanguage) => {
      setLanguage(newLanguage)
      if (socket && roomId) {
        emit(SOCKET_EVENTS.LANGUAGE_CHANGE, { roomId, language: newLanguage })
        console.log('[EDITOR] language changed to:', newLanguage, 'emitted to socket')
      }
    },
    [setLanguage, emit, socket, roomId]
  )

  const resetCode = useCallback(() => {
    setCode('')
    console.log('[EDITOR] code reset')
  }, [setCode])

  // Cleanup debounce timer on unmount
  useEffect(() => {
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current)
      }
    }
  }, [])

  return {
    code,
    language,
    handleCodeChange,
    handleLanguageChange,
    resetCode,
  }
}
