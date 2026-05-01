import type { Question } from '#/lib/types'
import { QUESTION_TYPE_META } from '#/lib/types'
import { ChevronUp, ChevronDown, Trash2 } from 'lucide-react'

interface Props {
  questions: Question[]
  selectedId: string | null
  onSelect: (id: string) => void
  onSelectAndFocus: (id: string) => void
  onDelete: (id: string) => void
  onMove: (id: string, dir: 'up' | 'down') => void
}

export default function QuestionList({
  questions,
  selectedId,
  onSelect,
  onSelectAndFocus,
  onDelete,
  onMove,
}: Props) {
  return (
    <div className="flex flex-col gap-1.5">
      {questions.map((q, idx) => {
        const meta = QUESTION_TYPE_META[q.type]
        const isSelected = q.id === selectedId
        return (
          <button
            key={q.id}
            onClick={() => onSelect(q.id)}
            className={`group flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-all ${
              isSelected
                ? 'border-cfa-red/30 bg-cfa-red-light shadow-sm dark:bg-cfa-red/10 dark:border-cfa-red/20'
                : 'border-transparent bg-white hover:border-gray-200 hover:bg-gray-50 dark:bg-gray-800 dark:hover:border-gray-600 dark:hover:bg-gray-700'
            }`}
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-sm group-hover:bg-gray-200 dark:bg-gray-700 dark:group-hover:bg-gray-600">
              {meta.icon}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-gray-800 dark:text-gray-100">
                {q.title || `${meta.label} (untitled)`}
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500">{meta.label}</p>
            </div>
            <div className="flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onSelectAndFocus(q.id)
                  onMove(q.id, 'up')
                }}
                disabled={idx === 0}
                className="rounded p-0.5 text-gray-400 hover:bg-gray-200 hover:text-gray-600 disabled:opacity-30 dark:hover:bg-gray-600 dark:hover:text-gray-200"
              >
                <ChevronUp size={14} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onSelectAndFocus(q.id)
                  onMove(q.id, 'down')
                }}
                disabled={idx === questions.length - 1}
                className="rounded p-0.5 text-gray-400 hover:bg-gray-200 hover:text-gray-600 disabled:opacity-30 dark:hover:bg-gray-600 dark:hover:text-gray-200"
              >
                <ChevronDown size={14} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onDelete(q.id)
                }}
                className="rounded p-0.5 text-gray-400 hover:bg-red-100 hover:text-cfa-red dark:hover:bg-red-900/30"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </button>
        )
      })}
      {questions.length === 0 && (
        <div className="py-12 text-center text-sm text-gray-400">
          No questions yet. Add one from the panel below.
        </div>
      )}
    </div>
  )
}
