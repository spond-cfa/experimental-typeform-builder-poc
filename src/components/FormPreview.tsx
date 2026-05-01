import { useState, useCallback, useEffect } from 'react'
import type { Form, Question } from '#/lib/types'
import {
  ChevronUp,
  ChevronDown,
  Star,
  Check,
  ArrowRight,
  Send,
} from 'lucide-react'

interface Props {
  form: Form
  onSubmit?: (answers: Record<string, string>) => void
  onComplete?: () => void
}

export default function FormPreview({ form, onSubmit, onComplete }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)
  const [countdown, setCountdown] = useState(3)

  const questions = form.questions
  const current = questions[currentIndex]
  const isFirst = currentIndex === 0
  const isLast = currentIndex === questions.length - 1

  const next = useCallback(() => {
    if (isLast) {
      onSubmit?.(answers)
      setSubmitted(true)
    } else {
      setCurrentIndex((i) => Math.min(i + 1, questions.length - 1))
    }
  }, [isLast, questions.length, onSubmit, answers])

  const prev = useCallback(() => {
    setCurrentIndex((i) => Math.max(i - 1, 0))
  }, [])

  const setAnswer = useCallback((id: string, value: string) => {
    setAnswers((a) => ({ ...a, [id]: value }))
  }, [])

  if (!current || submitted) {
    return (
      <SubmittedScreen countdown={countdown} setCountdown={setCountdown} onComplete={onComplete} />
    )
  }

  return (
    <div className="flex min-h-[80vh] flex-col">
      {/* Progress bar */}
      <div className="mx-auto w-full max-w-2xl px-4 pt-6">
        <div className="flex items-center justify-between text-xs text-gray-400">
          <span>
            {currentIndex + 1} of {questions.length}
          </span>
          <span>{Math.round(((currentIndex + 1) / questions.length) * 100)}%</span>
        </div>
        <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
          <div
            className="h-full rounded-full bg-cfa-red transition-all duration-500"
            style={{
              width: `${((currentIndex + 1) / questions.length) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Question area */}
      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <div className="rise-in w-full max-w-xl" key={current.id}>
          <QuestionSlide
            question={current}
            answer={answers[current.id] ?? ''}
            onAnswer={(val) => setAnswer(current.id, val)}
            index={currentIndex}
          />
        </div>
      </div>

      {/* Navigation */}
      <div className="mx-auto flex w-full max-w-2xl items-center justify-between px-4 pb-8">
        <button
          onClick={prev}
          disabled={isFirst}
          className="flex items-center gap-1.5 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:opacity-30 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
        >
          <ChevronUp size={16} />
          Back
        </button>
        <button
          onClick={next}
          className="flex items-center gap-2 rounded-xl bg-cfa-red px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cfa-red/20 transition hover:bg-cfa-red-dark"
        >
          {isLast ? (
            <>
              Submit <Send size={16} />
            </>
          ) : (
            <>
              Next <ArrowRight size={16} />
            </>
          )}
        </button>
      </div>

      {/* Keyboard hint */}
      <div className="pb-4 text-center text-xs text-gray-400">
        Press <kbd className="rounded border border-gray-200 bg-white px-1.5 py-0.5 font-mono text-[10px] dark:border-gray-700 dark:bg-gray-800">Enter ↵</kbd> to continue
      </div>
    </div>
  )
}

function SubmittedScreen({
  countdown,
  setCountdown,
  onComplete,
}: {
  countdown: number
  setCountdown: React.Dispatch<React.SetStateAction<number>>
  onComplete?: () => void
}) {
  useEffect(() => {
    if (!onComplete) return
    if (countdown <= 0) {
      onComplete()
      return
    }
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000)
    return () => clearTimeout(timer)
  }, [countdown, onComplete, setCountdown])

  return (
    <div className="flex min-h-[80vh] items-center justify-center">
      <div className="rise-in text-center">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 dark:bg-green-900/30">
          <Check size={32} className="text-green-600 dark:text-green-400" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100">All done!</h2>
        <p className="mt-2 text-gray-500 dark:text-gray-400">Your responses have been recorded.</p>
        {onComplete && (
          <p className="mt-4 text-sm text-gray-400 dark:text-gray-500">
            Redirecting in {countdown}…
          </p>
        )}
      </div>
    </div>
  )
}

function QuestionSlide({
  question,
  answer,
  onAnswer,
  index,
}: {
  question: Question
  answer: string
  onAnswer: (val: string) => void
  index: number
}) {
  switch (question.type) {
    case 'welcome':
      return (
        <div className="text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-cfa-red-light dark:bg-cfa-red/10">
            <span className="text-4xl">👋</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 sm:text-4xl">
            {question.title}
          </h1>
          {question.description && (
            <p className="mx-auto mt-4 max-w-md text-lg text-gray-500 dark:text-gray-400">
              {question.description}
            </p>
          )}
        </div>
      )

    case 'thank-you':
      return (
        <div className="text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-green-100 dark:bg-green-900/30">
            <span className="text-4xl">🎉</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 sm:text-4xl">
            {question.title}
          </h1>
          {question.description && (
            <p className="mx-auto mt-4 max-w-md text-lg text-gray-500 dark:text-gray-400">
              {question.description}
            </p>
          )}
        </div>
      )

    case 'short-text':
    case 'email':
      return (
        <div>
          <QuestionHeader question={question} index={index} />
          <input
            type={question.type === 'email' ? 'email' : 'text'}
            value={answer}
            onChange={(e) => onAnswer(e.target.value)}
            placeholder={question.placeholder ?? 'Type your answer here...'}
            className="mt-6 w-full border-b-2 border-gray-200 bg-transparent py-3 text-xl text-gray-800 outline-none transition focus:border-cfa-red dark:border-gray-700 dark:text-gray-100 dark:placeholder:text-gray-500"
            autoFocus
          />
        </div>
      )

    case 'long-text':
      return (
        <div>
          <QuestionHeader question={question} index={index} />
          <textarea
            value={answer}
            onChange={(e) => onAnswer(e.target.value)}
            placeholder={question.placeholder ?? 'Type your answer here...'}
            rows={4}
            className="mt-6 w-full resize-none border-b-2 border-gray-200 bg-transparent py-3 text-lg text-gray-800 outline-none transition focus:border-cfa-red dark:border-gray-700 dark:text-gray-100 dark:placeholder:text-gray-500"
            autoFocus
          />
        </div>
      )

    case 'number':
      return (
        <div>
          <QuestionHeader question={question} index={index} />
          <input
            type="number"
            value={answer}
            onChange={(e) => onAnswer(e.target.value)}
            placeholder={question.placeholder ?? '0'}
            className="mt-6 w-full border-b-2 border-gray-200 bg-transparent py-3 text-xl text-gray-800 outline-none transition focus:border-cfa-red dark:border-gray-700 dark:text-gray-100 dark:placeholder:text-gray-500"
            autoFocus
          />
        </div>
      )

    case 'website':
      return (
        <div>
          <QuestionHeader question={question} index={index} />
          <input
            type="url"
            value={answer}
            onChange={(e) => onAnswer(e.target.value)}
            placeholder={question.placeholder ?? 'https://'}
            className="mt-6 w-full border-b-2 border-gray-200 bg-transparent py-3 text-xl text-gray-800 outline-none transition focus:border-cfa-red dark:border-gray-700 dark:text-gray-100 dark:placeholder:text-gray-500"
            autoFocus
          />
        </div>
      )

    case 'phone-number':
      return (
        <div>
          <QuestionHeader question={question} index={index} />
          <input
            type="tel"
            value={answer}
            onChange={(e) => onAnswer(e.target.value)}
            placeholder={question.placeholder ?? '(555) 000-0000'}
            className="mt-6 w-full border-b-2 border-gray-200 bg-transparent py-3 text-xl text-gray-800 outline-none transition focus:border-cfa-red dark:border-gray-700 dark:text-gray-100 dark:placeholder:text-gray-500"
            autoFocus
          />
        </div>
      )

    case 'date':
      return (
        <div>
          <QuestionHeader question={question} index={index} />
          <input
            type="date"
            value={answer}
            onChange={(e) => onAnswer(e.target.value)}
            className="mt-6 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-lg text-gray-800 outline-none transition focus:border-cfa-red dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          />
        </div>
      )

    case 'multiple-choice':
      return (
        <div>
          <QuestionHeader question={question} index={index} />
          <div className="mt-6 space-y-2.5">
            {question.choices?.map((choice, idx) => {
              const isSelected = answer === choice.id
              return (
                <button
                  key={choice.id}
                  onClick={() => onAnswer(choice.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border-2 px-4 py-3.5 text-left transition ${
                    isSelected
                      ? 'border-cfa-red bg-cfa-red-light text-cfa-red dark:bg-cfa-red/10'
                      : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-200 dark:hover:border-gray-600'
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold ${
                      isSelected
                        ? 'border-cfa-red bg-cfa-red text-white'
                        : 'border-gray-300 text-gray-400'
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-base font-medium">{choice.label}</span>
                  {isSelected && (
                    <Check size={18} className="ml-auto text-cfa-red" />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      )

    case 'picture-choice':
      return (
        <div>
          <QuestionHeader question={question} index={index} />
          <div className="mt-6 grid grid-cols-2 gap-3">
            {question.choices?.map((choice, idx) => {
              const isSelected = answer === choice.id
              return (
                <button
                  key={choice.id}
                  onClick={() => onAnswer(choice.id)}
                  className={`group flex flex-col overflow-hidden rounded-xl border-2 text-left transition ${
                    isSelected
                      ? 'border-cfa-red bg-cfa-red-light dark:bg-cfa-red/10'
                      : 'border-gray-200 bg-white hover:border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-gray-600'
                  }`}
                >
                  {choice.imageUrl ? (
                    <img
                      src={choice.imageUrl}
                      alt={choice.label}
                      className="h-28 w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-28 w-full items-center justify-center bg-gray-100 text-3xl text-gray-300 dark:bg-gray-700">
                      🖼️
                    </div>
                  )}
                  <div className="flex items-center gap-2 px-3 py-2.5">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-[10px] font-bold ${
                        isSelected
                          ? 'border-cfa-red bg-cfa-red text-white'
                          : 'border-gray-300 text-gray-400'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className={`text-sm font-medium ${isSelected ? 'text-cfa-red' : 'text-gray-700 dark:text-gray-200'}`}>
                      {choice.label}
                    </span>
                    {isSelected && (
                      <Check size={14} className="ml-auto text-cfa-red" />
                    )}
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      )

    case 'dropdown':
      return (
        <div>
          <QuestionHeader question={question} index={index} />
          <select
            value={answer}
            onChange={(e) => onAnswer(e.target.value)}
            className="mt-6 w-full rounded-xl border-2 border-gray-200 bg-white px-4 py-3.5 text-lg text-gray-800 outline-none transition focus:border-cfa-red dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          >
            <option value="">Select an option...</option>
            {question.choices?.map((choice) => (
              <option key={choice.id} value={choice.id}>
                {choice.label}
              </option>
            ))}
          </select>
        </div>
      )

    case 'ranking': {
      const ranked: string[] = answer ? answer.split(',') : []
      const unranked = (question.choices ?? []).filter(
        (c) => !ranked.includes(c.id)
      )
      const moveRank = (choiceId: string, direction: 'up' | 'down') => {
        const list = [...ranked]
        const idx = list.indexOf(choiceId)
        if (idx === -1) return
        const newIdx = direction === 'up' ? idx - 1 : idx + 1
        if (newIdx < 0 || newIdx >= list.length) return
        ;[list[idx], list[newIdx]] = [list[newIdx], list[idx]]
        onAnswer(list.join(','))
      }
      const addToRank = (choiceId: string) => {
        onAnswer([...ranked, choiceId].join(','))
      }
      return (
        <div>
          <QuestionHeader question={question} index={index} />
          {ranked.length > 0 && (
            <div className="mt-6 space-y-2">
              {ranked.map((id, idx) => {
                const choice = question.choices?.find((c) => c.id === id)
                if (!choice) return null
                return (
                  <div
                    key={id}
                    className="flex items-center gap-2 rounded-xl border-2 border-cfa-red/30 bg-cfa-red-light px-4 py-3 dark:bg-cfa-red/10"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-cfa-red text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <span className="flex-1 text-base font-medium text-gray-800 dark:text-gray-100">
                      {choice.label}
                    </span>
                    <button
                      onClick={() => moveRank(id, 'up')}
                      disabled={idx === 0}
                      className="rounded p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30"
                    >
                      <ChevronUp size={16} />
                    </button>
                    <button
                      onClick={() => moveRank(id, 'down')}
                      disabled={idx === ranked.length - 1}
                      className="rounded p-1 text-gray-400 hover:text-gray-600 disabled:opacity-30"
                    >
                      <ChevronDown size={16} />
                    </button>
                  </div>
                )
              })}
            </div>
          )}
          {unranked.length > 0 && (
            <div className={`${ranked.length > 0 ? 'mt-3' : 'mt-6'} space-y-2`}>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                Tap to rank
              </p>
              {unranked.map((choice) => (
                <button
                  key={choice.id}
                  onClick={() => addToRank(choice.id)}
                  className="flex w-full items-center gap-3 rounded-xl border-2 border-gray-200 bg-white px-4 py-3 text-left transition hover:border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-gray-600"
                >
                  <span className="text-base font-medium text-gray-600 dark:text-gray-300">
                    {choice.label}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )
    }

    case 'yes-no':
      return (
        <div>
          <QuestionHeader question={question} index={index} />
          <div className="mt-6 flex gap-3">
            {[
              { value: 'yes', label: 'Yes', icon: '👍' },
              { value: 'no', label: 'No', icon: '👎' },
            ].map((opt) => {
              const isSelected = answer === opt.value
              return (
                <button
                  key={opt.value}
                  onClick={() => onAnswer(opt.value)}
                  className={`flex flex-1 flex-col items-center gap-2 rounded-2xl border-2 py-6 transition ${
                    isSelected
                      ? 'border-cfa-red bg-cfa-red-light dark:bg-cfa-red/10'
                      : 'border-gray-200 bg-white hover:border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-gray-600'
                  }`}
                >
                  <span className="text-3xl">{opt.icon}</span>
                  <span
                    className={`text-base font-semibold ${isSelected ? 'text-cfa-red' : 'text-gray-600 dark:text-gray-300'}`}
                  >
                    {opt.label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )

    case 'rating':
      return (
        <div>
          <QuestionHeader question={question} index={index} />
          <div className="mt-6 flex items-center justify-center gap-2">
            {Array.from({ length: question.maxRating ?? 5 }, (_, i) => {
              const filled = Number(answer) > i
              return (
                <button
                  key={i}
                  onClick={() => onAnswer(String(i + 1))}
                  className="transition hover:scale-110"
                >
                  <Star
                    size={36}
                    className={`transition ${
                      filled
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              )
            })}
          </div>
          {answer && (
            <p className="mt-3 text-center text-sm text-gray-500">
              {answer} / {question.maxRating ?? 5}
            </p>
          )}
        </div>
      )

    case 'opinion-scale':
    case 'nps': {
      const steps = question.type === 'nps' ? 11 : (question.scaleSteps ?? 10)
      const startAt = question.type === 'nps' ? 0 : 1
      return (
        <div>
          <QuestionHeader question={question} index={index} />
          <div className="mt-6 flex flex-wrap items-center justify-center gap-1.5">
            {Array.from({ length: steps }, (_, i) => {
              const value = startAt + i
              const isSelected = answer === String(value)
              return (
                <button
                  key={value}
                  onClick={() => onAnswer(String(value))}
                  className={`flex h-10 w-10 items-center justify-center rounded-lg border-2 text-sm font-semibold transition ${
                    isSelected
                      ? 'border-cfa-red bg-cfa-red text-white'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  {value}
                </button>
              )
            })}
          </div>
          <div className="mt-2 flex justify-between text-xs text-gray-400">
            <span>{question.scaleLeftLabel}</span>
            <span>{question.scaleRightLabel}</span>
          </div>
        </div>
      )
    }

    case 'legal':
      return (
        <div>
          <QuestionHeader question={question} index={index} />
          <div className="mt-6 flex gap-3">
            {[
              { value: 'accept', label: 'I accept' },
              { value: 'decline', label: "I don't accept" },
            ].map((opt) => {
              const isSelected = answer === opt.value
              return (
                <button
                  key={opt.value}
                  onClick={() => onAnswer(opt.value)}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-xl border-2 px-4 py-3.5 text-base font-medium transition ${
                    isSelected
                      ? 'border-cfa-red bg-cfa-red-light text-cfa-red dark:bg-cfa-red/10'
                      : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  {isSelected && <Check size={18} />}
                  {opt.label}
                </button>
              )
            })}
          </div>
        </div>
      )

    case 'statement':
      return (
        <div className="text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-cfa-blue-light dark:bg-cfa-blue/10">
            <span className="text-4xl">💬</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 sm:text-4xl">
            {question.title || 'Untitled statement'}
          </h1>
          {question.description && (
            <p className="mx-auto mt-4 max-w-md text-lg text-gray-500 dark:text-gray-400">
              {question.description}
            </p>
          )}
        </div>
      )

    default:
      return null
  }
}

function QuestionHeader({
  question,
  index,
}: {
  question: Question
  index: number
}) {
  return (
    <div>
      <span className="text-sm font-medium text-cfa-red">
        Question {index + 1}
        {question.required && <span className="ml-1 text-cfa-red">*</span>}
      </span>
      <h2 className="mt-1 text-2xl font-bold text-gray-900 dark:text-gray-100 sm:text-3xl">
        {question.title || 'Untitled question'}
      </h2>
      {question.description && (
        <p className="mt-2 text-base text-gray-500 dark:text-gray-400">{question.description}</p>
      )}
    </div>
  )
}
