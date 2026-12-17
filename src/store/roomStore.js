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

  setRoom: (roomCode, isHost = false, roomId = '', initialCode = null, initialLanguage = null) =>
    set((state) => ({
      roomCode,
      roomId,
      isHost,
<<<<<<< HEAD
      files: [{ name: 'main.js', content: DEFAULT_CODE, language: 'javascript' }],
      activeFile: 'main.js',
      participants: [],
    }),
=======
      code: initialCode !== null && initialCode !== undefined ? initialCode : (state.roomCode === roomCode ? state.code : DEFAULT_CODE),
      language: initialLanguage || (state.roomCode === roomCode ? state.language : 'javascript'),
      participants: [],
    })),
>>>>>>> e2ad0d19f15763686384961c3a66f5086c5e404e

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
        ...state.participants.filter((p) => String(p.id) !== String(participant.id)),
        participant,
      ],
    })),

  removeParticipant: (participantId) =>
    set((state) => ({
      participants: state.participants.filter((p) => String(p.id) !== String(participantId)),
    })),

  reset: () =>
    set({
      roomCode: '',
      roomId: '',
      language: 'javascript',
      code: DEFAULT_CODE,
      participants: [],
      isHost: false,
      output: '',
      isRunning: false,
    }),
}))
