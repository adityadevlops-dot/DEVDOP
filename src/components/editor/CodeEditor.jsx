<<<<<<< HEAD
/* ── BACKEND INTEGRATION POINTS ──
   - Emit code changes: socket.emit('code-change', { code, language })
   - Listen for remote changes: socket.on('code-change')
   - Handle remote cursor decorations
   - Current status: Editor UI with sync integration
*/

=======
>>>>>>> e2ad0d19f15763686384961c3a66f5086c5e404e
import { useEffect, useRef } from 'react'
import { Editor } from '@monaco-editor/react'
import { useSocket } from '../../hooks/useSocket'
import { useRoomStore } from '../../store/roomStore'
import { useAuthStore } from '../../store/authStore'
import { SOCKET_EVENTS } from '../../utils/constants'
<<<<<<< HEAD
import { getColorForUser } from '../../utils/helpers'
=======
import { defaultEditorOptions, defineMonacoTheme } from './editorConfig'
>>>>>>> e2ad0d19f15763686384961c3a66f5086c5e404e

export const CodeEditor = ({
  value,
  onChange,
  language = 'javascript',
  readOnly = false,
  height = '100%',
}) => {
  const { socket, on, off, emit } = useSocket()
<<<<<<< HEAD
  const { user } = useAuthStore()
  const { roomId, files, activeFile, updateFile, cursorPositions, setCursor, removeCursor } = useRoomStore()
  const editorRef = useRef(null)
  const decorationsRef = useRef({})

  const currentFile = files.find(f => f.name === activeFile) || files[0]
=======
  const { roomId } = useRoomStore()
  const emitTimerRef = useRef(null)
>>>>>>> e2ad0d19f15763686384961c3a66f5086c5e404e

  useEffect(() => {
    if (!socket || !roomId) return

    const handleCodeChange = (data) => {
<<<<<<< HEAD
      updateFile(data.fileName, data.content)
    }

    const handleCursorMove = (data) => {
      if (data.userId !== user?._id) {
        setCursor(data.userId, {
          line: data.line,
          column: data.column,
          username: data.username
        })
      }
    }

    const handleUserLeft = (data) => {
      // data: { userId, username }
      removeCursor(data.userId)
=======
      if (data.senderId && data.senderId === socket.id) {
        return
      }
      if (data.code !== undefined && data.code !== value) {
        onChange(data.code)
      }
>>>>>>> e2ad0d19f15763686384961c3a66f5086c5e404e
    }

    on(SOCKET_EVENTS.CODE_CHANGE, handleCodeChange)
    on(SOCKET_EVENTS.CURSOR_MOVE, handleCursorMove)
    on(SOCKET_EVENTS.USER_LEFT, handleUserLeft)

    return () => {
      off(SOCKET_EVENTS.CODE_CHANGE, handleCodeChange)
      off(SOCKET_EVENTS.CURSOR_MOVE, handleCursorMove)
      off(SOCKET_EVENTS.USER_LEFT, handleUserLeft)
    }
<<<<<<< HEAD
  }, [socket, roomId, on, off, updateFile, setCursor, removeCursor, user?._id])

  // Update cursor decorations when cursorPositions change
  useEffect(() => {
    if (!editorRef.current) return

    const monaco = window.monaco
    if (!monaco) return

    const editor = editorRef.current
    const newDecorations = []

    Object.entries(cursorPositions).forEach(([userId, pos]) => {
      const color = getColorForUser(pos.username || 'User')
      
      newDecorations.push({
        range: new monaco.Range(pos.line, pos.column, pos.line, pos.column + 1),
        options: {
          className: `remote-cursor-${userId}`,
          beforeContentClassName: `remote-cursor-line-${userId}`,
          stickiness: monaco.editor.TrackedRangeStickiness.NeverGrowsWhenTypingAtEdges,
          hoverMessage: { value: pos.username },
        }
      })

      // Add dynamic styles for the cursor
      let styleTag = document.getElementById(`cursor-style-${userId}`)
      if (!styleTag) {
        styleTag = document.createElement('style')
        styleTag.id = `cursor-style-${userId}`
        document.head.appendChild(styleTag)
      }
      styleTag.innerHTML = `
        .remote-cursor-${userId} {
          border-left: 2px solid ${color};
          margin-left: -1px;
        }
        .remote-cursor-${userId}::after {
          content: "${pos.username}";
          position: absolute;
          top: -15px;
          left: 0;
          background: ${color};
          color: white;
          font-size: 10px;
          padding: 1px 4px;
          border-radius: 2px;
          white-space: nowrap;
          z-index: 10;
          opacity: 0.8;
        }
      `
    })

    // Apply decorations
    const decorationIds = editor.deltaDecorations(
      Object.values(decorationsRef.current),
      newDecorations
    )
    decorationsRef.current = decorationIds
  }, [cursorPositions])

  const handleEditorDidMount = (editor, monaco) => {
    editorRef.current = editor
    window.monaco = monaco

    editor.onDidChangeCursorPosition((e) => {
      if (roomId && user) {
        emit(SOCKET_EVENTS.CURSOR_MOVE, {
          roomId,
          line: e.position.lineNumber,
          column: e.position.column,
          username: user.username,
          userId: user._id
        })
      }
    })
  }

  const handleChange = (val) => {
    const newValue = val || ''
    updateFile(activeFile, newValue)
    
    if (roomId) {
      emit(SOCKET_EVENTS.CODE_CHANGE, { 
        roomId,
        fileName: activeFile,
        content: newValue
      })
=======
  }, [socket, roomId, on, off, onChange, value])

  const handleChange = (val) => {
    const newValue = val || ''
    onChange(newValue)

    if (roomId) {
      if (emitTimerRef.current) {
        clearTimeout(emitTimerRef.current)
      }

      emitTimerRef.current = setTimeout(() => {
        emit(SOCKET_EVENTS.CODE_CHANGE, {
          roomId,
          code: newValue,
          language,
        })
      }, 150)
>>>>>>> e2ad0d19f15763686384961c3a66f5086c5e404e
    }
  }

  return (
    <div className="w-full h-full border-t border-b border-border">
      <Editor
        height={height}
        defaultLanguage={currentFile.language}
        language={currentFile.language}
        value={currentFile.content}
        onChange={handleChange}
        onMount={handleEditorDidMount}
        theme="vs-dark"
        options={{
          ...defaultEditorOptions,
          readOnly,
        }}
        beforeMount={defineMonacoTheme}
      />
    </div>
  )
}
