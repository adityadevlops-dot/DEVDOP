import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { FileCode, ExternalLink, RefreshCw } from 'lucide-react'
import toast from 'react-hot-toast'
import { Modal } from '../ui/Modal'
import { LANGUAGES } from '../../utils/constants'

export const CodeViewModal = ({
  selectedSession,
  sessionDetails,
  isLoadingCode,
  onClose,
}) => {
  const navigate = useNavigate()
  const [activeFileIndex, setActiveFileIndex] = useState(0)
  const [copiedCode, setCopiedCode] = useState(false)

  const currentFiles = useMemo(() => {
    if (!sessionDetails) return []
    const filesList = []
    if (Array.isArray(sessionDetails.files) && sessionDetails.files.length > 0) {
      filesList.push(...sessionDetails.files)
    }
    if (Array.isArray(sessionDetails.executionLogs) && sessionDetails.executionLogs.length > 0) {
      const lastLog = sessionDetails.executionLogs[sessionDetails.executionLogs.length - 1]
      if (lastLog?.code) {
        filesList.push({
          name: 'last_executed.txt',
          content: lastLog.code,
          language: selectedSession?.language || 'javascript',
        })
      }
    }
    if (filesList.length === 0) {
      const langInfo = LANGUAGES.find((l) => l.id === selectedSession?.language)
      filesList.push({
        name: `main${langInfo?.ext || '.js'}`,
        content: '// No code recorded for this session yet.\n// Join the room to start writing code!',
        language: selectedSession?.language || 'javascript',
      })
    }
    return filesList
  }, [sessionDetails, selectedSession])

  const activeFile = currentFiles[activeFileIndex] || currentFiles[0] || { name: 'code.txt', content: '' }

  const handleCopyCode = () => {
    if (!activeFile?.content) return
    navigator.clipboard.writeText(activeFile.content)
    setCopiedCode(true)
    toast.success('Code copied!')
    setTimeout(() => setCopiedCode(false), 2000)
  }

  const handleDownloadCode = () => {
    if (!activeFile?.content) return
    const langInfo = LANGUAGES.find((l) => l.id === (activeFile.language || selectedSession?.language))
    let fileName = activeFile.name || `${selectedSession?.roomCode || 'session'}${langInfo?.ext || '.txt'}`
    if (!fileName.includes('.') && langInfo?.ext) fileName += langInfo.ext
    const blob = new Blob([activeFile.content], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    toast.success(`Saved ${fileName}`)
  }

  return (
    <Modal
      isOpen={!!selectedSession}
      onClose={onClose}
      title={`Session Code — ${selectedSession?.roomCode || ''}`}
      size="xl"
      actions={[
        { label: 'Close', onClick: onClose, variant: 'ghost' },
        { label: copiedCode ? 'Copied!' : 'Copy Code', onClick: handleCopyCode, variant: 'secondary' },
        { label: 'Save / Download File', onClick: handleDownloadCode, variant: 'primary' },
      ]}
    >
      {isLoadingCode ? (
        <div className="py-16 text-center">
          <RefreshCw size={24} className="animate-spin text-accent-red mx-auto mb-2" />
          <p className="text-xs font-mono text-text-muted">Fetching saved code...</p>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-border/60">
            <div className="flex items-center gap-1 overflow-x-auto">
              {currentFiles.map((f, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveFileIndex(idx)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono transition-colors ${
                    activeFileIndex === idx
                      ? 'bg-surface border border-accent-blue text-text-primary font-semibold'
                      : 'text-text-muted hover:text-text-primary'
                  }`}
                >
                  <FileCode size={13} className={activeFileIndex === idx ? 'text-accent-blue' : ''} />
                  <span>{f.name}</span>
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-text-hint">{activeFile.language || 'text'}</span>
              {selectedSession?.roomCode && (
                <button
                  onClick={() => navigate(`/room/${selectedSession.roomCode}`)}
                  className="flex items-center gap-1 text-xs font-mono text-accent-red hover:underline"
                >
                  <span>Reopen Room</span>
                  <ExternalLink size={12} />
                </button>
              )}
            </div>
          </div>

          <div className="relative rounded-lg overflow-hidden border border-border bg-[#0d0d0d]">
            <div className="max-h-[380px] overflow-auto p-4 font-mono text-xs text-text-primary leading-relaxed">
              {(activeFile.content || '// (Empty file)').split('\n').map((line, i) => (
                <div key={i} className="flex">
                  <span className="select-none w-8 pr-3 text-right text-text-hint/60 flex-shrink-0">{i + 1}</span>
                  <span className="whitespace-pre">{line || ' '}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-text-hint pt-1">
            <span>{(activeFile.content || '').split('\n').length} lines</span>
            <span>Use "Save / Download File" to save a local copy</span>
          </div>
        </div>
      )}
    </Modal>
  )
}
