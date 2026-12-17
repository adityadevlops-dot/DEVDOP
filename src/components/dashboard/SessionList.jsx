import { Search, Code2, Plus, RefreshCw } from 'lucide-react'
import { Button } from '../ui/Button'
import { SessionCard } from './SessionCard'
import { LANGUAGES } from '../../utils/constants'

export const SessionList = ({
  sessions,
  isLoading,
  searchQuery,
  setSearchQuery,
  selectedLanguage,
  setSelectedLanguage,
  onViewCode,
  onEnterRoom,
  onCreateRoom,
}) => {
  return (
    <div className="px-6 py-6 max-w-7xl">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-hint" />
          <input
            type="text"
            placeholder="Search by room code, participant..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-surface border border-border focus:border-accent-blue rounded-md pl-9 pr-3 py-1.5 text-xs font-mono text-text-primary placeholder:text-text-hint outline-none transition-colors"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          <button
            onClick={() => setSelectedLanguage('all')}
            className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
              selectedLanguage === 'all'
                ? 'bg-accent-red text-white font-semibold'
                : 'bg-surface border border-border text-text-muted hover:text-text-primary'
            }`}
          >
            All
          </button>
          {LANGUAGES.slice(0, 5).map((lang) => (
            <button
              key={lang.id}
              onClick={() => setSelectedLanguage(lang.id)}
              className={`px-2.5 py-1 rounded text-xs font-mono transition-colors whitespace-nowrap ${
                selectedLanguage === lang.id
                  ? 'bg-accent-blue text-black font-semibold'
                  : 'bg-surface border border-border text-text-muted hover:text-text-primary'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <RefreshCw size={26} className="animate-spin text-accent-red mb-3" />
          <p className="text-xs font-mono text-text-muted">Loading sessions...</p>
        </div>
      ) : sessions.length === 0 ? (
        <div className="bg-surface border border-border/80 rounded-xl p-10 text-center max-w-md mx-auto mt-6">
          <div className="w-12 h-12 rounded-full bg-elevated border border-border mx-auto flex items-center justify-center text-text-hint mb-3">
            <Code2 size={22} />
          </div>
          <h3 className="text-sm font-bold font-mono text-text-primary mb-1">
            {searchQuery || selectedLanguage !== 'all' ? 'No matching sessions' : 'No past sessions yet'}
          </h3>
          <p className="text-xs text-text-muted mb-5">
            {searchQuery || selectedLanguage !== 'all'
              ? 'Try adjusting your search query or clear the filter.'
              : 'Create your first collaborative room to write, compile, and store code.'}
          </p>
          {searchQuery || selectedLanguage !== 'all' ? (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setSearchQuery('')
                setSelectedLanguage('all')
              }}
            >
              Clear Filters
            </Button>
          ) : (
            <Button variant="primary" size="sm" onClick={onCreateRoom} className="mx-auto">
              <Plus size={15} className="mr-1.5" /> Start Coding Now
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sessions.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              onViewCode={onViewCode}
              onEnterRoom={onEnterRoom}
            />
          ))}
        </div>
      )}
    </div>
  )
}
