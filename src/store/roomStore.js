import { create } from 'zustand'
import { DEFAULT_CODE } from '../utils/constants'

export const useRoomStore = create((set) => ({
  roomCode: '',
  roomId: '',
  files: [{ name: 'main.js', content: DEFAULT_CODE, language: 'javascript' }],
  activeFile: 'main.js',
  cursorPositions: {}, // { userId: { line, column, username } }
  isFollowing: false,
  followedUserId: null,

  setCursor: (userId, cursorData) =>
    set((state) => ({
      cursorPositions: {
        ...state.cursorPositions,
        [userId]: cursorData,
      },
    })),

  removeCursor: (userId) =>
    set((state) => {
      const newCursors = { ...state.cursorPositions }
      delete newCursors[userId]
      return { cursorPositions: newCursors }
    }),

  setFollowing: (isFollowing, followedUserId = null) =>
    set({ isFollowing, followedUserId }),

  setRoom: (roomCode, isHost = false, roomId = '') =>
    set({
      roomCode,
      roomId,
      isHost,
      files: [{ name: 'main.js', content: DEFAULT_CODE, language: 'javascript' }],
      activeFile: 'main.js',
      participants: [],
    }),

  setActiveFile: (fileName) => set({ activeFile: fileName }),

    addFile: (fileName, language = 'javascript') =>
      set((state) => ({
        files: [
          ...state.files,
          { name: fileName, content: '// New file\n', language },
        ],
        activeFile: fileName,
      })),

    removeFile: (fileName) =>
      set((state) => {
        const otherFiles = state.files.filter((f) => f.name !== fileName)
        return {
          files: otherFiles.length ? otherFiles : [{ name: 'main.js', content: '// Start coding here...\n', language: 'javascript' }],
          activeFile: otherFiles.length ? state.activeFile : 'main.js',
        }
      }),

  updateFile: (fileName, content) =>
    set((state) => ({
      files: state.files.map((f) => (f.name === fileName ? { ...f, content } : f)),
    })),

  setLanguage: (language) =>
    set({
      language,
    }),

  setOutput: (output) =>
    set({
      output,
    }),

  setIsRunning: (isRunning) =>
    set({
      isRunning,
    }),

  addParticipant: (participant) =>
    set((state) => ({
      participants: [
        ...state.participants.filter((p) => p.id !== participant.id),
        participant,
      ],
    })),

  removeParticipant: (participantId) =>
    set((state) => ({
      participants: state.participants.filter((p) => p.id !== participantId),
    })),

  reset: () =>
    set({
      roomCode: '',
      language: 'javascript',
      code: DEFAULT_CODE,
      participants: [],
      isHost: false,
      output: '',
      isRunning: false,
    }),
}))
