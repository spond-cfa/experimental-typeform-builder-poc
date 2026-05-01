import { useRef, useEffect } from 'react'
import type { Question, Choice } from '#/lib/types'
import { QUESTION_TYPE_META } from '#/lib/types'
import { Plus, X } from 'lucide-react'

interface Props {
  question: Question
  onUpdate: (id: string, patch: Partial<Question>) => void
  onAddChoice: (questionId: string) => void
  onUpdateChoice: (questionId: string, choiceId: string, patch: Partial<Choice>) => void
  onRemoveChoice: (questionId: string, choiceId: string) => void
}

export default function QuestionEditor({
  question,
  onUpdate,
  onAddChoice,
  onUpdateChoice,
  onRemoveChoice,
}: Props) {
  const meta = QUESTION_TYPE_META[question.type]
  const titleRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    titleRef.current?.focus()
    titleRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [question.id])

  return (
    <div className="rise-in space-y-5">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cfa-red-light text-lg dark:bg-cfa-red/10">
          {meta.icon}
        </span>
        <div>
          <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">{meta.label}</p>
          <p className="text-xs text-gray-400 dark:text-gray-500">{meta.description}</p>
        </div>
      </div>

      {/* Title */}
      <div>
        <label className="mb-1 block text-xs font-semibold text-gray-500 dark:text-gray-400">
          Question Title
        </label>
        <input
          ref={titleRef}
          type="text"
          value={question.title}
          onChange={(e) => onUpdate(question.id, { title: e.target.value })}
          placeholder="Type your question..."
          className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-800 outline-none transition focus:border-cfa-red/40 focus:ring-2 focus:ring-cfa-red/10 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500"
        />
      </div>

      {/* Description */}
      <div>
        <label className="mb-1 block text-xs font-semibold text-gray-500 dark:text-gray-400">
          Description (optional)
        </label>
        <textarea
          value={question.description ?? ''}
          onChange={(e) =>
            onUpdate(question.id, { description: e.target.value })
          }
          placeholder="Add a description..."
          rows={2}
          className="w-full resize-none rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-800 outline-none transition focus:border-cfa-red/40 focus:ring-2 focus:ring-cfa-red/10 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500"
        />
      </div>

      {/* Multiple choice / dropdown / picture-choice / ranking editor */}
      {(question.type === 'multiple-choice' ||
        question.type === 'dropdown' ||
        question.type === 'picture-choice' ||
        question.type === 'ranking') &&
        question.choices && (
        <div>
          <label className="mb-2 block text-xs font-semibold text-gray-500 dark:text-gray-400">
            {question.type === 'ranking' ? 'Items to Rank' : 'Choices'}
          </label>
          <div className="space-y-3">
            {question.choices.map((choice, idx) => (
              <div key={choice.id} className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-gray-200 bg-gray-50 text-[10px] font-bold text-gray-400 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-500">
                    {question.type === 'ranking' ? idx + 1 : String.fromCharCode(65 + idx)}
                  </span>
                  <input
                    type="text"
                    value={choice.label}
                    onChange={(e) =>
                      onUpdateChoice(question.id, choice.id, { label: e.target.value })
                    }
                    className="flex-1 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 outline-none transition focus:border-cfa-red/40 focus:ring-2 focus:ring-cfa-red/10 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200"
                  />
                  <button
                    onClick={() => onRemoveChoice(question.id, choice.id)}
                    className="rounded-md p-1 text-gray-300 transition hover:bg-red-50 hover:text-cfa-red"
                  >
                    <X size={14} />
                  </button>
                </div>
                {question.type === 'picture-choice' && (
                  <div className="ml-8">
                    {choice.imageUrl ? (
                      <div className="group relative w-32">
                        <img
                          src={choice.imageUrl}
                          alt={choice.label}
                          className="h-20 w-32 rounded-lg border border-gray-200 object-cover dark:border-gray-600"
                        />
                        <button
                          onClick={() =>
                            onUpdateChoice(question.id, choice.id, { imageUrl: undefined })
                          }
                          className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-white opacity-0 transition group-hover:opacity-100"
                        >
                          <X size={10} />
                        </button>
                      </div>
                    ) : (
                      <input
                        type="url"
                        placeholder="Paste image URL..."
                        onBlur={(e) => {
                          if (e.target.value.trim()) {
                            onUpdateChoice(question.id, choice.id, { imageUrl: e.target.value.trim() })
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            const val = (e.target as HTMLInputElement).value.trim()
                            if (val) {
                              onUpdateChoice(question.id, choice.id, { imageUrl: val })
                            }
                          }
                        }}
                        className="flex w-48 items-center gap-1.5 rounded-lg border border-dashed border-gray-300 bg-gray-50 px-2.5 py-1.5 text-xs text-gray-400 outline-none transition focus:border-cfa-red/40 focus:ring-2 focus:ring-cfa-red/10 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-500"
                      />
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
          <button
            onClick={() => onAddChoice(question.id)}
            className="mt-2 flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-cfa-red transition hover:bg-cfa-red-light"
          >
            <Plus size={14} />
            Add {question.type === 'ranking' ? 'item' : 'choice'}
          </button>
        </div>
      )}

      {/* Rating scale */}
      {question.type === 'rating' && (
        <div>
          <label className="mb-1 block text-xs font-semibold text-gray-500 dark:text-gray-400">
            Max Rating
          </label>
          <select
            value={question.maxRating ?? 5}
            onChange={(e) =>
              onUpdate(question.id, { maxRating: Number(e.target.value) })
            }
            className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-cfa-red/40 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200"
          >
            {[3, 4, 5, 7, 10].map((n) => (
              <option key={n} value={n}>
                {n} stars
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Opinion scale / NPS editor */}
      {(question.type === 'opinion-scale' || question.type === 'nps') && (
        <div className="space-y-3">
          {question.type === 'opinion-scale' && (
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-500 dark:text-gray-400">
                Steps
              </label>
              <select
                value={question.scaleSteps ?? 10}
                onChange={(e) =>
                  onUpdate(question.id, { scaleSteps: Number(e.target.value) })
                }
                className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-cfa-red/40 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200"
              >
                {[5, 6, 7, 8, 9, 10, 11].map((n) => (
                  <option key={n} value={n}>
                    {n} steps
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-500 dark:text-gray-400">
                Left label
              </label>
              <input
                type="text"
                value={question.scaleLeftLabel ?? ''}
                onChange={(e) => onUpdate(question.id, { scaleLeftLabel: e.target.value })}
                placeholder="e.g. Not likely"
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 outline-none transition focus:border-cfa-red/40 focus:ring-2 focus:ring-cfa-red/10 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:placeholder:text-gray-500"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-500 dark:text-gray-400">
                Right label
              </label>
              <input
                type="text"
                value={question.scaleRightLabel ?? ''}
                onChange={(e) => onUpdate(question.id, { scaleRightLabel: e.target.value })}
                placeholder="e.g. Very likely"
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 outline-none transition focus:border-cfa-red/40 focus:ring-2 focus:ring-cfa-red/10 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 dark:placeholder:text-gray-500"
              />
            </div>
          </div>
        </div>
      )}

      {/* Statement button text */}
      {question.type === 'statement' && (
        <div>
          <label className="mb-1 block text-xs font-semibold text-gray-500 dark:text-gray-400">
            Button Text
          </label>
          <input
            type="text"
            value={question.buttonText ?? 'Continue'}
            onChange={(e) => onUpdate(question.id, { buttonText: e.target.value })}
            placeholder="Continue"
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-800 outline-none transition focus:border-cfa-red/40 focus:ring-2 focus:ring-cfa-red/10 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500"
          />
        </div>
      )}

      {/* Placeholder */}
      {(['short-text', 'long-text', 'email', 'number', 'website', 'phone-number'].includes(question.type)) && (
        <div>
          <label className="mb-1 block text-xs font-semibold text-gray-500 dark:text-gray-400">
            Placeholder
          </label>
          <input
            type="text"
            value={question.placeholder ?? ''}
            onChange={(e) =>
              onUpdate(question.id, { placeholder: e.target.value })
            }
            placeholder="Enter placeholder text..."
            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-800 outline-none transition focus:border-cfa-red/40 focus:ring-2 focus:ring-cfa-red/10 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-500"
          />
        </div>
      )}

      {/* Required toggle */}
      {question.type !== 'welcome' && question.type !== 'thank-you' && question.type !== 'statement' && (
        <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 dark:border-gray-600 dark:bg-gray-800">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-200">Required</span>
          <button
            onClick={() =>
              onUpdate(question.id, { required: !question.required })
            }
            className={`relative h-6 w-11 rounded-full transition-colors ${
              question.required ? 'bg-cfa-red' : 'bg-gray-300'
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                question.required ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      )}
    </div>
  )
}
