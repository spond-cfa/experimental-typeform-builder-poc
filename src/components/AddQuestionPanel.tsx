import { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import type { QuestionType } from '#/lib/types'
import { QUESTION_TYPE_META } from '#/lib/types'
import { Plus, Search, X } from 'lucide-react'

interface Props {
  onAdd: (type: QuestionType) => void
}

const QUESTION_GROUPS: { label: string; types: QuestionType[] }[] = [
  { label: 'Screens', types: ['welcome', 'statement', 'thank-you'] },
  { label: 'Text', types: ['short-text', 'long-text', 'email', 'website', 'phone-number'] },
  { label: 'Choice', types: ['multiple-choice', 'dropdown', 'picture-choice', 'yes-no', 'ranking'] },
  { label: 'Scale', types: ['rating', 'opinion-scale', 'nps'] },
  { label: 'Other', types: ['number', 'date', 'legal'] },
]

export default function AddQuestionPanel({ onAdd }: Props) {
  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const [highlighted, setHighlighted] = useState(0)

  const query = search.toLowerCase().trim()
  const filteredGroups = QUESTION_GROUPS.map((group) => ({
    ...group,
    types: group.types.filter((type) => {
      const meta = QUESTION_TYPE_META[type]
      return (
        meta.label.toLowerCase().includes(query) ||
        type.toLowerCase().includes(query)
      )
    }),
  })).filter((g) => g.types.length > 0)

  const flatFiltered = filteredGroups.flatMap((g) => g.types)

  useEffect(() => {
    setHighlighted(0)
  }, [search])

  useEffect(() => {
    if (isOpen) {
      setSearch('')
      setHighlighted(0)
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault()
        setIsOpen(false)
      }
    }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [isOpen])

  function handleSelect(type: QuestionType) {
    onAdd(type)
    setIsOpen(false)
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHighlighted((h) => (h + 1) % flatFiltered.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHighlighted((h) => (h - 1 + flatFiltered.length) % flatFiltered.length)
    } else if (e.key === 'Enter' && flatFiltered[highlighted]) {
      e.preventDefault()
      handleSelect(flatFiltered[highlighted])
    }
  }

  let itemIndex = -1

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 bg-white py-2.5 text-sm font-medium text-gray-500 transition hover:border-cfa-red/40 hover:bg-cfa-red-light hover:text-cfa-red dark:border-gray-600 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-cfa-red/10"
      >
        <Plus size={16} />
        Add Question
      </button>

      {isOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 pt-[12vh]"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setIsOpen(false)
            }}
          >
            <div
              className="rise-in w-full max-w-md overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl dark:border-gray-700 dark:bg-gray-800"
              onKeyDown={handleKeyDown}
            >
              {/* Search input */}
              <div className="flex items-center gap-3 border-b border-gray-100 px-4 py-3 dark:border-gray-700">
                <Search size={16} className="shrink-0 text-gray-400" />
                <input
                  ref={inputRef}
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search question types..."
                  className="flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400 dark:text-gray-100 dark:placeholder:text-gray-500"
                />
                {search && (
                  <button onClick={() => setSearch('')} className="text-gray-400 hover:text-gray-600">
                    <X size={14} />
                  </button>
                )}
              </div>

              {/* Results */}
              <div className="max-h-[50vh] overflow-y-auto overscroll-contain p-2">
                {filteredGroups.length === 0 && (
                  <p className="px-3 py-6 text-center text-sm text-gray-400">
                    No matching question types
                  </p>
                )}
                {filteredGroups.map((group) => (
                  <div key={group.label} className="mb-1 last:mb-0">
                    <p className="px-2 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                      {group.label}
                    </p>
                    {group.types.map((type) => {
                      itemIndex++
                      const idx = itemIndex
                      const meta = QUESTION_TYPE_META[type]
                      const isHighlighted = idx === highlighted
                      return (
                        <button
                          key={type}
                          onMouseEnter={() => setHighlighted(idx)}
                          onClick={() => handleSelect(type)}
                          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition ${
                            isHighlighted
                              ? 'bg-cfa-red-light text-cfa-red dark:bg-cfa-red/10'
                              : 'text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700'
                          }`}
                        >
                          <span className="text-base">{meta.icon}</span>
                          <div>
                            <span className="font-medium">{meta.label}</span>
                            {meta.description && (
                              <span className="ml-2 text-xs text-gray-400">{meta.description}</span>
                            )}
                          </div>
                        </button>
                      )
                    })}
                  </div>
                ))}
              </div>

              {/* Footer hint */}
              <div className="flex items-center gap-3 border-t border-gray-100 px-4 py-2 text-[11px] text-gray-400 dark:border-gray-700">
                <span><kbd className="rounded border border-gray-200 bg-gray-50 px-1 py-0.5 font-mono text-[10px] dark:border-gray-600 dark:bg-gray-700">↑↓</kbd> navigate</span>
                <span><kbd className="rounded border border-gray-200 bg-gray-50 px-1 py-0.5 font-mono text-[10px] dark:border-gray-600 dark:bg-gray-700">↵</kbd> select</span>
                <span><kbd className="rounded border border-gray-200 bg-gray-50 px-1 py-0.5 font-mono text-[10px] dark:border-gray-600 dark:bg-gray-700">esc</kbd> close</span>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
