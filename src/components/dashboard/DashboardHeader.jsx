import { Plus, RefreshCw, Terminal, Code2, Users, Sparkles } from 'lucide-react'
import { Button } from '../ui/Button'

export const DashboardHeader = ({
  username,
  sessionCount,
  stats,
  joinRoomCode,
  setJoinRoomCode,
  onJoinByCode,
  onCreateRoom,
  isCreatingRoom,
  onRefresh,
  isLoading,
}) => {
  return (
    <div className="border-b border-border/60 bg-surface/40 backdrop-blur-md px-6 py-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Top-Left Title & Breadcrumb */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2 text-xs font-mono text-text-hint uppercase tracking-wider mb-1">
            <span>Workspace</span>
            <span>/</span>
            <span className="text-accent-red font-semibold">{username || 'Developer'}</span>
            <span>/</span>
            <span className="text-text-muted">Sessions</span>
          </div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold font-mono tracking-tight text-text-primary">
              Sessions Dashboard
            </h1>
            <span className="px-2 py-0.5 rounded text-xs font-mono font-medium bg-elevated border border-border text-accent-blue">
              {sessionCount} {sessionCount === 1 ? 'Room' : 'Rooms'}
            </span>
          </div>
          <p className="text-xs text-text-muted mt-1">
            Access saved code snapshots, past pair programming sessions, or jump into a new room.
          </p>
        </div>

        {/* Top-Right Actions */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Quick Join Input */}
          <form onSubmit={onJoinByCode} className="flex items-center">
            <input
              type="text"
              placeholder="Enter Room Code..."
              value={joinRoomCode}
              onChange={(e) => setJoinRoomCode(e.target.value.toUpperCase())}
              maxLength={10}
              className="w-36 sm:w-44 bg-elevated border border-border hover:border-text-hint focus:border-accent-blue rounded-l-md px-3 py-1.5 text-xs font-mono text-text-primary placeholder:text-text-hint outline-none transition-all uppercase"
            />
            <button
              type="submit"
              className="bg-elevated border-y border-r border-border hover:border-accent-blue hover:text-accent-blue rounded-r-md px-3 py-1.5 text-xs font-mono font-semibold text-text-muted transition-all"
            >
              Join
            </button>
          </form>

          {/* Refresh Button */}
          <button
            onClick={onRefresh}
            disabled={isLoading}
            title="Refresh sessions"
            className="p-2 rounded-md bg-elevated border border-border hover:border-text-hint text-text-muted hover:text-text-primary transition-all"
          >
            <RefreshCw size={14} className={isLoading ? 'animate-spin' : ''} />
          </button>

          {/* Create Room Button */}
          <Button
            variant="primary"
            size="sm"
            onClick={onCreateRoom}
            disabled={isCreatingRoom}
            className="flex items-center gap-2"
          >
            <Plus size={16} />
            <span>{isCreatingRoom ? 'Creating...' : 'New Room'}</span>
          </Button>
        </div>
      </div>

      {/* Mini Stats Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mt-4 pt-4 border-t border-border/40">
        <div className="bg-elevated/60 border border-border/40 rounded-lg p-2.5 flex items-center gap-3">
          <div className="p-2 rounded bg-surface border border-border text-accent-red">
            <Terminal size={15} />
          </div>
          <div>
            <div className="text-[11px] text-text-hint uppercase font-mono">Total Sessions</div>
            <div className="text-sm font-bold font-mono text-text-primary">{stats.total}</div>
          </div>
        </div>

        <div className="bg-elevated/60 border border-border/40 rounded-lg p-2.5 flex items-center gap-3">
          <div className="p-2 rounded bg-surface border border-border text-accent-blue">
            <Code2 size={15} />
          </div>
          <div>
            <div className="text-[11px] text-text-hint uppercase font-mono">Languages</div>
            <div className="text-sm font-bold font-mono text-text-primary">{stats.languages || 1}</div>
          </div>
        </div>

        <div className="bg-elevated/60 border border-border/40 rounded-lg p-2.5 flex items-center gap-3">
          <div className="p-2 rounded bg-surface border border-border text-accent-green">
            <Users size={15} />
          </div>
          <div>
            <div className="text-[11px] text-text-hint uppercase font-mono">Collaborators</div>
            <div className="text-sm font-bold font-mono text-text-primary">{stats.collaborators}</div>
          </div>
        </div>

        <div className="hidden md:flex bg-elevated/60 border border-border/40 rounded-lg p-2.5 items-center gap-3">
          <div className="p-2 rounded bg-surface border border-border text-accent-gold">
            <Sparkles size={15} />
          </div>
          <div>
            <div className="text-[11px] text-text-hint uppercase font-mono">Status</div>
            <div className="text-xs font-semibold text-accent-green">Active & Synced</div>
          </div>
        </div>
      </div>
    </div>
  )
}
