import { useEffect } from 'react'
import { X } from 'lucide-react'
import { Button } from './Button'

export const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  actions,
  size = 'md',
}) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose?.()
      }
    }

    if (isOpen) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', handleKeyDown)
    }

    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  const sizes = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  }

  return (
<<<<<<< HEAD
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div
        className={`w-full bg-elevated border border-border rounded-xl p-6 shadow-2xl ${sizes[size]}`}
=======
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className={`w-full bg-elevated border border-border/50 rounded-2xl p-8 shadow-2xl ${sizes[size] || sizes.md}`}
        onClick={(e) => e.stopPropagation()}
>>>>>>> e2ad0d19f15763686384961c3a66f5086c5e404e
      >
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-border/60">
          {title && <h2 className="text-lg font-bold text-text-primary">{title}</h2>}
          <button
            onClick={onClose}
<<<<<<< HEAD
            className="text-text-muted hover:text-accent-red transition-colors duration-200 p-1.5 rounded-md hover:bg-surface"
=======
            aria-label="Close modal"
            className="text-text-muted hover:text-accent-red transition-colors duration-300 p-2"
>>>>>>> e2ad0d19f15763686384961c3a66f5086c5e404e
          >
            <X size={20} />
          </button>
        </div>

        <div className="text-text-primary mb-6">{children}</div>

        {actions && (
          <div className="flex justify-end gap-3 pt-6 border-t border-border/30">
            {actions.map((action, idx) => (
              <Button
                key={idx}
                variant={action.variant || 'secondary'}
                onClick={action.onClick}
              >
                {action.label}
              </Button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
