import { Eye, Copy, ArrowRight, Calendar, Users } from 'lucide-react'
import toast from 'react-hot-toast'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { formatDate, formatTime } from '../../utils/helpers'
import { LANGUAGES } from '../../utils/constants'

export const SessionCard = ({ session, onViewCode, onEnterRoom }) => {
  const getLanguageBadge = (langId) => {
    const variantMap = {
      javascript: 'gold',
      typescript: 'purple',
      python: 'red',
      java: 'orange',
      cpp: 'green',
      csharp: 'red',
      go: 'blue',
      rust: 'orange',
    }
    const label = LANGUAGES.find((l) => l.id === langId)?.label || langId || 'Plain'
    return (
      <Badge variant={variantMap[langId] || 'default'} size="xs">
        {label}
      </Badge>
    )
  }

  const handleCopyCode = () => {
    if (session.roomCode) {
      navigator.clipboard.writeText(session.roomCode)
      toast.success('Room code copied!')
    }
  }

  return (
    <div className="group bg-surface hover:bg-elevated border border-border hover:border-accent-blue/50 rounded-xl p-4 transition-all duration-200 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-border/50">
          <div className="flex items-center gap-2">
            <code className="text-sm font-mono font-bold text-accent-red tracking-wider group-hover:text-accent-blue transition-colors">
              {session.roomCode || 'ROOM'}
            </code>
            <button
              onClick={handleCopyCode}
              title="Copy Room Code"
              className="text-text-hint hover:text-text-primary p-0.5 rounded transition-colors"
            >
              <Copy size={13} />
            </button>
          </div>
          {getLanguageBadge(session.language)}
        </div>

        <div className="space-y-2 text-xs text-text-muted mb-4">
          <div className="flex items-center gap-2">
            <Calendar size={13} className="text-text-hint" />
            <span>{formatDate(session.date)}</span>
            <span className="text-text-hint">•</span>
            <span>{formatTime(session.date)}</span>
          </div>

          <div className="flex items-center gap-2">
            <Users size={13} className="text-text-hint" />
            <span className="text-text-hint">Participants:</span>
            <div className="flex flex-wrap gap-1">
              {Array.isArray(session.participants) && session.participants.length > 0 ? (
                session.participants.map((p, idx) => (
                  <span
                    key={idx}
                    className="px-1.5 py-0.2 bg-elevated border border-border/60 rounded text-[11px] font-mono text-text-primary"
                  >
                    {p}
                  </span>
                ))
              ) : (
                <span className="text-text-hint">Host only</span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-border/40 flex items-center gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onViewCode(session)}
          className="flex-1 flex items-center justify-center gap-1.5 text-xs py-1.5 bg-elevated hover:bg-surface border-border hover:border-accent-blue"
        >
          <Eye size={14} className="text-accent-blue" />
          <span>View Code</span>
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => onEnterRoom(session.roomCode)}
          title="Enter this room"
          className="px-2.5 py-1.5 border border-border/60 hover:border-accent-red text-text-muted hover:text-accent-red"
        >
          <ArrowRight size={14} />
        </Button>
      </div>
    </div>
  )
}
