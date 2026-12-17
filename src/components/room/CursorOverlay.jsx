<<<<<<< HEAD
/* ── BACKEND INTEGRATION POINTS ──
   - Listen for cursor:move events: socket.on('cursor:move')
   - Emit cursor position: socket.emit('cursor:move', { line, column })
   - Current status: Cursor overlay ready for Monaco integration
*/
=======
import { useEffect, useState } from 'react'
import { useSocket } from '../../hooks/useSocket'
import { useRoomStore } from '../../store/roomStore'
import { getColorForUser } from '../../utils/helpers'
import { SOCKET_EVENTS } from '../../utils/constants'
>>>>>>> e2ad0d19f15763686384961c3a66f5086c5e404e

import { useRoomStore } from '../../store/roomStore'

export const CursorOverlay = () => {
<<<<<<< HEAD
  const { participants } = useRoomStore()
  
  // TODO: Integrate with Monaco editor using monaco.editor.addCommand
  // This component provides the foundation for showing remote cursors
  // Each participant's cursor will be rendered as a decoration in the editor
  
=======
  const { socket, on, off } = useSocket()
  const { roomId } = useRoomStore()
  const [remoteCursors, setRemoteCursors] = useState({})

  useEffect(() => {
    if (!socket || !roomId) return

    const handleCursorMove = (data) => {
      if (data.senderId && data.senderId === socket.id) return
      if (!data.username) return

      setRemoteCursors((prev) => ({
        ...prev,
        [data.username]: {
          line: data.line,
          column: data.column,
          username: data.username,
          updatedAt: Date.now(),
        },
      }))
    }

    on(SOCKET_EVENTS.CURSOR_MOVE, handleCursorMove)

    return () => {
      off(SOCKET_EVENTS.CURSOR_MOVE, handleCursorMove)
    }
  }, [socket, roomId, on, off])

  // Clean up inactive cursors after 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now()
      setRemoteCursors((prev) => {
        const next = { ...prev }
        let changed = false
        Object.keys(next).forEach((user) => {
          if (now - next[user].updatedAt > 5000) {
            delete next[user]
            changed = true
          }
        })
        return changed ? next : prev
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [])

>>>>>>> e2ad0d19f15763686384961c3a66f5086c5e404e
  return null
}
