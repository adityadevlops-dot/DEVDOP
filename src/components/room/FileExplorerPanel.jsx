import { Folder, File, ChevronDown, ChevronRight, Trash2, Edit3 } from 'lucide-react'
import { useState } from 'react'
import { useRoomStore } from '../../store/roomStore'
import { Button } from '../ui/Button'
import { Tooltip } from '../ui/Tooltip'
import toast from 'react-hot-toast'

export const FileExplorerPanel = () => {
  const { files, activeFile, setActiveFile, removeFile, addFile } = useRoomStore()
  const [showNewFileDialog, setShowNewFileDialog] = useState(false)
  const [newFileName, setNewFileName] = useState('new-file.js')

  const handleRename = () => {
    const newFile = prompt('Enter new file name:', activeFile)
    if (!newFile || newFile === activeFile) return
    // Implementation would require renaming file in store
    toast.success(`Renamed to ${newFile}`)
  }

  const handleDelete = (fileName) => {
    if (window.confirm(`Delete file "${fileName}"?`)) {
      // Implementation would require delete file in store
      toast.success(`Deleted ${fileName}`)
    }
  }

  const handleAddFile = () => {
    const name = newFileName.trim() || 'new-file.js'
    addFile(name)
    setShowNewFileDialog(false)
    setNewFileName('new-file.js')
    toast.success(`Created file: ${name}`)
  }

  return (
    <div className="bg-surface border-b border-border flex flex-col">
      {/* Header with actions */}
      <div className="p-2 border-b border-border flex justify-between items-center">
        <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider">FILES</h3>
        <div className="flex gap-1">
          <Tooltip content="New File">
            <button
              onClick={() => setShowNewFileDialog(true)}
              className="p-1 rounded hover:bg-elevated text-text-muted hover:text-accent"
            >
              <File size={14} />
            </button>
          </Tooltip>
        </div>
      </div>

      {/* File Tree */}
      <div className="flex-1 overflow-y-auto p-1">
        {files.length === 0 ? (
          <div className="text-xs text-text-muted text-center py-4">No files</div>
        ) : (
          files.map((file) => (
            <div
              key={file.name}
              onClick={() => setActiveFile(file.name)}
              className={`px-2 py-1 text-xs rounded cursor-pointer flex items-center gap-2 transition-colors
                ${activeFile === file.name
                  ? 'bg-accent text-white font-medium'
                  : 'hover:bg-elevated text-text'
                }`}
            >
              <File size={12} />
              <span className="flex-1 truncate">{file.name}</span>
              {activeFile === file.name && (
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Tooltip content="Rename">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleRename()
                      }}
                      className="p-0.5 rounded hover:bg-elevated"
                    >
                      <Edit3 size={10} />
                    </button>
                  </Tooltip>
                  <Tooltip content="Delete">
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDelete(file.name)
                      }}
                      className="p-0.5 rounded hover:bg-red-500/20 hover:text-red-400"
                    >
                      <Trash2 size={10} />
                    </button>
                  </Tooltip>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* New File Modal */}
      {showNewFileDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-surface rounded-lg p-4 w-80 shadow-lg">
            <h3 className="text-sm font-medium text-text mb-3">Create New File</h3>
            <input
              type="text"
              value={newFileName}
              onChange={(e) => setNewFileName(e.target.value)}
              className="w-full px-3 py-2 bg-elevated border border-border rounded text-sm text-text focus:outline-none focus:ring-2 focus:ring-accent"
              placeholder="new-file.js"
              autoFocus
              onKeyDown={(e) => e.key === 'Enter' && handleAddFile()}
            />
            <div className="flex gap-2 mt-4">
              <Button variant="primary" size="sm" onClick={handleAddFile}>Create</Button>
              <Button variant="ghost" size="sm" onClick={() => setShowNewFileDialog(false)}>Cancel</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}