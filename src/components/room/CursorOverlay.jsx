/* ── BACKEND INTEGRATION POINTS ──
   - Listen for cursor:move events: socket.on('cursor:move')
   - Emit cursor position: socket.emit('cursor:move', { line, column })
   - Current status: Cursor overlay ready for Monaco integration
*/

import { useRoomStore } from '../../store/roomStore'

export const CursorOverlay = () => {
  const { participants } = useRoomStore()
  
  // TODO: Integrate with Monaco editor using monaco.editor.addCommand
  // This component provides the foundation for showing remote cursors
  // Each participant's cursor will be rendered as a decoration in the editor
  
  return null
}
