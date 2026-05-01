import { createFileRoute, Link } from '@tanstack/react-router'
import { useFormStore } from '#/lib/store'
import { QUESTION_TYPE_META } from '#/lib/types'
import type { Question } from '#/lib/types'
import AppHeader from '#/components/AppHeader'
import { ClipboardList } from 'lucide-react'

export const Route = createFileRoute('/submissions')({
  component: SubmissionsPage,
})

function resolveAnswer(question: Question, rawValue: string): string {
  if (!rawValue) return '—'

  if (question.type === 'yes-no') {
    return rawValue === 'yes' ? 'Yes' : 'No'
  }
  if (question.type === 'rating') {
    return `${rawValue} / ${question.maxRating ?? 5}`
  }
  if (
    question.type === 'multiple-choice' ||
    question.type === 'dropdown' ||
    question.type === 'picture-choice'
  ) {
    const choice = question.choices?.find((c) => c.id === rawValue)
    return choice?.label ?? rawValue
  }
  if (question.type === 'opinion-scale' || question.type === 'nps') {
    return rawValue
  }
  if (question.type === 'legal') {
    return rawValue === 'accepted' ? 'Accepted' : 'Not accepted'
  }
  return rawValue
}

function SubmissionsPage() {
  const { form, submissions } = useFormStore()

  const answerableQuestions = form.questions.filter(
    (q) => q.type !== 'welcome' && q.type !== 'thank-you' && q.type !== 'statement',
  )

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-900">
      <AppHeader />
      <div className="mx-auto w-full max-w-5xl px-4 py-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">Submissions</h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {submissions.length} response{submissions.length !== 1 ? 's' : ''} collected
            </p>
          </div>
          <Link
            to="/preview"
            className="rounded-lg bg-cfa-red px-4 py-2 text-sm font-medium text-white no-underline transition hover:bg-cfa-red-dark"
          >
            Fill out form
          </Link>
        </div>

        {submissions.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white py-20 dark:border-gray-600 dark:bg-gray-800">
            <ClipboardList size={48} className="mb-4 text-gray-300" />
            <p className="text-lg font-medium text-gray-400">No submissions yet</p>
            <p className="mt-1 text-sm text-gray-400">
              Preview the form and submit a response to see it here.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {submissions.map((sub, idx) => (
              <details
                key={sub.id}
                className="group rounded-xl border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800"
                open={idx === 0}
              >
                <summary className="flex cursor-pointer items-center justify-between px-5 py-4 text-sm font-medium text-gray-700 dark:text-gray-200 select-none">
                  <span>
                    Response #{submissions.length - idx}
                  </span>
                  <span className="text-xs font-normal text-gray-400">
                    {new Date(sub.submittedAt).toLocaleString()}
                  </span>
                </summary>
                <div className="border-t border-gray-100 px-5 py-4">
                  <table className="w-full text-sm">
                    <tbody>
                      {answerableQuestions.map((q) => {
                        const raw = sub.answers[q.id] ?? ''
                        const meta = QUESTION_TYPE_META[q.type]
                        return (
                          <tr key={q.id} className="border-b border-gray-50 last:border-0">
                            <td className="w-1/2 py-2.5 pr-4 align-top">
                              <div className="flex items-start gap-2">
                                <span className="text-base">{meta.icon}</span>
                                <div>
                                  <span className="font-medium text-gray-700">
                                    {q.title || '(untitled)'}
                                  </span>
                                  <span className="ml-2 text-[11px] text-gray-400">
                                    {meta.label}
                                  </span>
                                </div>
                              </div>
                            </td>
                            <td className="py-2.5 align-top text-gray-600">
                              {resolveAnswer(q, raw)}
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </details>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
