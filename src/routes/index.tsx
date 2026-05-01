import { createFileRoute } from '@tanstack/react-router'
import AppHeader from '#/components/AppHeader'
import QuestionList from '#/components/QuestionList'
import QuestionEditor from '#/components/QuestionEditor'
import AddQuestionPanel from '#/components/AddQuestionPanel'
import { useFormStore } from '#/lib/store'

export const Route = createFileRoute('/')({ component: BuilderPage })

function BuilderPage() {
  const {
    form,
    selectedQuestion,
    selectedQuestionId,
    setSelectedQuestionId,
    editorRevision,
    selectAndFocus,
    addQuestion,
    updateQuestion,
    deleteQuestion,
    moveQuestion,
    addChoice,
    updateChoice,
    removeChoice,
    updateFormMeta,
  } = useFormStore()

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-900">
      <AppHeader />
      <div className="mx-auto flex w-full max-w-7xl flex-1 gap-0">
        {/* Left sidebar — question list */}
        <aside className="w-72 shrink-0 border-r border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800 lg:w-80">
          <div className="mb-4">
            <input
              type="text"
              value={form.title}
              onChange={(e) => updateFormMeta({ title: e.target.value })}
              className="w-full text-lg font-bold text-gray-900 outline-none dark:bg-transparent dark:text-gray-100"
              placeholder="Form title..."
            />
            <input
              type="text"
              value={form.description ?? ''}
              onChange={(e) => updateFormMeta({ description: e.target.value })}
              className="mt-1 w-full text-sm text-gray-400 outline-none dark:bg-transparent dark:text-gray-500"
              placeholder="Description..."
            />
          </div>
          <div className="mb-4 h-px bg-gray-100 dark:bg-gray-700" />
          <QuestionList
            questions={form.questions}
            selectedId={selectedQuestionId}
            onSelect={setSelectedQuestionId}
            onSelectAndFocus={selectAndFocus}
            onDelete={deleteQuestion}
            onMove={moveQuestion}
          />
          <div className="mt-4 h-px bg-gray-100 dark:bg-gray-700" />
          <div className="mt-4">
            <AddQuestionPanel onAdd={addQuestion} />
          </div>
        </aside>

        {/* Right — editor */}
        <main className="flex-1 overflow-y-auto p-6 lg:p-10">
          {selectedQuestion ? (
            <div className="mx-auto max-w-xl">
              <QuestionEditor
                key={`${selectedQuestion.id}-${editorRevision}`}
                question={selectedQuestion}
                onUpdate={updateQuestion}
                onAddChoice={addChoice}
                onUpdateChoice={updateChoice}
                onRemoveChoice={removeChoice}
              />

              {/* Live mini-preview */}
              <div className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-800">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">
                  Live Preview
                </p>
                <MiniPreview question={selectedQuestion} />
              </div>
            </div>
          ) : (
            <div className="flex h-full items-center justify-center text-gray-400 dark:text-gray-500">
              <p>Select a question to edit or add one from the sidebar.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

function MiniPreview({ question }: { question: NonNullable<ReturnType<typeof useFormStore>['selectedQuestion']> }) {
  const { type, title, description, choices, maxRating, placeholder, scaleSteps, scaleLeftLabel, scaleRightLabel, buttonText } = question

  return (
    <div className="space-y-3">
      <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">
        {title || 'Untitled question'}
      </h3>
      {description && <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>}

      {(type === 'short-text' || type === 'email' || type === 'number' || type === 'website' || type === 'phone-number') && (
        <div className="border-b-2 border-gray-200 py-2 text-gray-400 dark:border-gray-600">
          {placeholder || 'Type your answer...'}
        </div>
      )}
      {type === 'long-text' && (
        <div className="h-20 rounded-lg border border-gray-200 p-3 text-sm text-gray-400 dark:border-gray-600">
          {placeholder || 'Type your answer...'}
        </div>
      )}
      {type === 'multiple-choice' && choices && (
        <div className="space-y-2">
          {choices.map((c, i) => (
            <div
              key={c.id}
              className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm dark:border-gray-600 dark:text-gray-200"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded border border-gray-300 text-[10px] font-bold text-gray-400 dark:border-gray-600">
                {String.fromCharCode(65 + i)}
              </span>
              {c.label}
            </div>
          ))}
        </div>
      )}
      {type === 'picture-choice' && choices && (
        <div className="grid grid-cols-2 gap-2">
          {choices.map((c, i) => (
            <div
              key={c.id}
              className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-600"
            >
              {c.imageUrl ? (
                <img src={c.imageUrl} alt={c.label} className="h-14 w-full object-cover" />
              ) : (
                <div className="flex h-14 w-full items-center justify-center bg-gray-50 text-lg text-gray-300 dark:bg-gray-700">🖼️</div>
              )}
              <div className="flex items-center gap-1.5 px-2 py-1.5 text-xs">
                <span className="flex h-4 w-4 items-center justify-center rounded border border-gray-300 text-[8px] font-bold text-gray-400 dark:border-gray-600">
                  {String.fromCharCode(65 + i)}
                </span>
                {c.label}
              </div>
            </div>
          ))}
        </div>
      )}
      {type === 'dropdown' && choices && (
        <div className="rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-400 dark:border-gray-600">
          Select an option... ▾
        </div>
      )}
      {type === 'ranking' && choices && (
        <div className="space-y-2">
          {choices.map((c, i) => (
            <div
              key={c.id}
              className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm dark:border-gray-600 dark:text-gray-200"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded bg-gray-100 text-[10px] font-bold text-gray-400 dark:bg-gray-700">
                {i + 1}
              </span>
              {c.label}
            </div>
          ))}
        </div>
      )}
      {type === 'yes-no' && (
        <div className="flex gap-3">
          <div className="flex-1 rounded-xl border border-gray-200 py-4 text-center text-sm font-medium dark:border-gray-600 dark:text-gray-200">
            👍 Yes
          </div>
          <div className="flex-1 rounded-xl border border-gray-200 py-4 text-center text-sm font-medium dark:border-gray-600 dark:text-gray-200">
            👎 No
          </div>
        </div>
      )}
      {type === 'legal' && (
        <div className="flex gap-3">
          <div className="flex-1 rounded-xl border border-gray-200 py-3 text-center text-sm font-medium dark:border-gray-600 dark:text-gray-200">
            I accept
          </div>
          <div className="flex-1 rounded-xl border border-gray-200 py-3 text-center text-sm font-medium dark:border-gray-600 dark:text-gray-200">
            I don't accept
          </div>
        </div>
      )}
      {type === 'rating' && (
        <div className="flex gap-1">
          {Array.from({ length: maxRating ?? 5 }, (_, i) => (
            <span key={i} className="text-2xl text-gray-300">
              ★
            </span>
          ))}
        </div>
      )}
      {(type === 'opinion-scale' || type === 'nps') && (
        <div>
          <div className="flex flex-wrap gap-1">
            {Array.from({ length: type === 'nps' ? 11 : (scaleSteps ?? 10) }, (_, i) => {
              const value = type === 'nps' ? i : i + 1
              return (
                <span
                  key={i}
                  className="flex h-7 w-7 items-center justify-center rounded border border-gray-200 text-[10px] text-gray-400 dark:border-gray-600"
                >
                  {value}
                </span>
              )
            })}
          </div>
          <div className="mt-1 flex justify-between text-[10px] text-gray-400">
            <span>{scaleLeftLabel}</span>
            <span>{scaleRightLabel}</span>
          </div>
        </div>
      )}
      {type === 'date' && (
        <div className="w-48 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-400 dark:border-gray-600">
          MM / DD / YYYY
        </div>
      )}
      {type === 'statement' && (
        <div className="rounded-lg bg-cfa-blue-light/50 px-4 py-3 text-sm text-gray-500 italic">
          {buttonText || 'Continue'} →
        </div>
      )}
    </div>
  )
}
