import { History, Clock, Copy, RotateCcw } from 'lucide-react'
import { useState } from 'react'
import { useRoomStore } from '../../store/roomStore'
import { Button } from '../ui/Button'
import { Tooltip } from '../ui/Tooltip'
import toast from 'react-hot-toast'

// Mock history data - would come from backend in real app
const mockHistory = [
  { id: 1, timestamp: Date.now() - 1800000, content: '// Initial setup\nconst config = { debug: true };\nconsole.log(config);', line: 5 },
  { id: 2, timestamp: Date.now() - 1200000, content: '// Added helper function\nfunction add(a, b) {\n  return a + b;\n}', line: 8 },
  { id: 3, timestamp: Date.now() - 600000, content: '// Main logic\nconst result = add(5, 3);\nconsole.log(result);', line: 10 },
]

export const SessionHistoryPanel = () => {
  const { files, activeFile, setActiveFile, updateFile } = useRoomStore()
  const [history, setHistory] = useState(mockHistory)
  const [showHistory, setShowHistory] = useState(false)

  const formatTimeAgo = (timestamp) => {
    const diff = Date.now() - timestamp
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (days > 0) return `${days}d ago`
    if (hours > 0) return `${hours}h ago`
    if (minutes > 0) return `${minutes}m ago`
    return 'just now'
  }

  const handleRestore = (item) => {
    if (window.confirm(`Restore code from ${formatTimeAgo(item.timestamp)}?`)) {
      updateFile(activeFile, item.content)
      toast.success('Code restored from history')
    }
  }

  const handleCopySnapshot = (item) => {
    navigator.clipboard.writeText(item.content)
    toast.success('Snapshot copied to clipboard')
  }

  return (
    <div className="bg-surface border-b border-border flex flex-col">
      {/* Header */}
      <div className="p-2 border-b border-border flex justify-between items-center">
        <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider">HISTORY</h3>
        <Tooltip content="Toggle History">
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="p-1 rounded hover:bg-elevated text-text-muted"
          >
            {showHistory ? <RotateCcw size={14} /> : <History size={14} />}
          </button>
        </Tooltip>
      </div>

      {/* History List */}
      {showHistory && (
        <div className="flex-1 overflow-y-auto p-2">
          {history.length === 0 ? (
            <div className="text-xs text-text-muted text-center py-4">No history saved</div>
          ) : (
            <div className="space-y-2">
              {history.map((item, idx) => (
                <div
                  key={item.id}
                  className="p-2 bg-elevated rounded border border-border hover:border-accent transition-all"
                >
                  <div className="flex items-start gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-text-muted mb-1">
                        <Clock size={10} className="inline mr-1" />
                        {formatTimeAgo(item.timestamp)}
                      </div>
                      <div className="font-mono text-xs text-text break-all">
                        {item.content.split('\n')[0].substring(0, 40)}...
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Tooltip content="Restore">
                        <button
                          onClick={() => handleRestore(item)}
                          className="p-1 rounded hover:bg-elevated text-text-muted hover:text-accent"
                        >
                          <RotateCcw size={12} />
                        </button>
                      </Tooltip>
                      <Tooltip content="Copy">
                        <button
                          onClick={() => handleCopySnapshot(item)}
                          className="p-1 rounded hover:bg-elevated text-text-muted hover:text-accent"
                        >
                          <Copy size={12} />
                        </button>
                      </Tooltip>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Stats */}
      <div className="p-2 border-t border-border">
        <div className="text-xs text-text-muted">
          <History size={10} className="inline mr-1" />
          {history.length} snapshots saved
        </div>
      </div>
    </div>
  )
}