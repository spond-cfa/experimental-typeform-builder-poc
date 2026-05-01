import { useState, useCallback, useEffect, useContext, createContext, createElement } from 'react'
import type { Form, Question, QuestionType, Submission } from './types'

function generateId(): string {
  return Math.random().toString(36).slice(2, 10)
}

const STORAGE_KEYS = {
  form: 'tfb-form',
  submissions: 'tfb-submissions',
  darkMode: 'tfb-dark-mode',
} as const

function loadFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function saveToStorage(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch { /* quota exceeded — ignore */ }
}

function createQuestion(type: QuestionType): Question {
  const q: Question = {
    id: generateId(),
    type,
    title: '',
    required: false,
  }
  if (type === 'multiple-choice' || type === 'dropdown' || type === 'picture-choice' || type === 'ranking') {
    q.choices = [
      { id: generateId(), label: 'Option 1' },
      { id: generateId(), label: 'Option 2' },
    ]
  }
  if (type === 'rating') {
    q.maxRating = 5
  }
  if (type === 'opinion-scale') {
    q.scaleSteps = 10
    q.scaleLeftLabel = 'Not likely'
    q.scaleRightLabel = 'Very likely'
  }
  if (type === 'nps') {
    q.scaleSteps = 11
    q.scaleLeftLabel = 'Not at all likely'
    q.scaleRightLabel = 'Extremely likely'
  }
  if (type === 'statement') {
    q.buttonText = 'Continue'
  }
  if (type === 'welcome') {
    q.title = 'Welcome!'
    q.description = 'Thanks for taking this survey.'
  }
  if (type === 'thank-you') {
    q.title = 'Thank you!'
    q.description = "We appreciate your time."
  }
  return q
}

const DEMO_FORM: Form = {
  id: generateId(),
  title: 'Customer Feedback Survey',
  description: 'Help us improve your dining experience at Chick-fil-A',
  questions: [
    {
      id: generateId(),
      type: 'welcome',
      title: 'Welcome to our feedback survey!',
      description: "We'd love to hear about your recent visit.",
      required: false,
    },
    {
      id: generateId(),
      type: 'rating',
      title: 'How would you rate your overall experience?',
      required: true,
      maxRating: 5,
    },
    {
      id: generateId(),
      type: 'multiple-choice',
      title: 'What did you order today?',
      required: true,
      choices: [
        { id: generateId(), label: 'Original Chicken Sandwich' },
        { id: generateId(), label: 'Spicy Chicken Sandwich' },
        { id: generateId(), label: 'Nuggets' },
        { id: generateId(), label: 'Grilled Chicken' },
        { id: generateId(), label: 'Other' },
      ],
    },
    {
      id: generateId(),
      type: 'yes-no',
      title: 'Was your order accurate?',
      required: true,
    },
    {
      id: generateId(),
      type: 'long-text',
      title: 'Any additional comments or suggestions?',
      required: false,
      placeholder: 'Tell us more...',
    },
    {
      id: generateId(),
      type: 'email',
      title: "What's your email? (for a chance to win a free meal)",
      required: false,
      placeholder: 'you@example.com',
    },
    {
      id: generateId(),
      type: 'thank-you',
      title: 'Thank you for your feedback!',
      description: 'Your input helps us serve you better. Have a great day!',
      required: false,
    },
  ],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}

export function useFormStoreInternal() {
  const [form, setForm] = useState<Form>(() => loadFromStorage(STORAGE_KEYS.form, DEMO_FORM))
  const [selectedQuestionId, setSelectedQuestionId] = useState<string | null>(
    () => loadFromStorage<Form>(STORAGE_KEYS.form, DEMO_FORM).questions[0]?.id ?? null
  )
  const [editorRevision, setEditorRevision] = useState(0)
  const [submissions, setSubmissions] = useState<Submission[]>(() =>
    loadFromStorage(STORAGE_KEYS.submissions, [])
  )
  const [darkMode, setDarkMode] = useState(() =>
    loadFromStorage(STORAGE_KEYS.darkMode, false)
  )

  useEffect(() => { saveToStorage(STORAGE_KEYS.form, form) }, [form])
  useEffect(() => { saveToStorage(STORAGE_KEYS.submissions, submissions) }, [submissions])
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.darkMode, darkMode)
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  // Apply dark class on mount
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const toggleDarkMode = useCallback(() => {
    setDarkMode((d: boolean) => !d)
  }, [])

  const clearStorage = useCallback(() => {
    localStorage.removeItem(STORAGE_KEYS.form)
    localStorage.removeItem(STORAGE_KEYS.submissions)
    setForm(DEMO_FORM)
    setSubmissions([])
    setSelectedQuestionId(DEMO_FORM.questions[0]?.id ?? null)
    setEditorRevision((r) => r + 1)
  }, [])

  const addSubmission = useCallback(
    (answers: Record<string, string>) => {
      const sub: Submission = {
        id: Math.random().toString(36).slice(2, 10),
        answers,
        submittedAt: new Date().toISOString(),
      }
      setSubmissions((prev) => [sub, ...prev])
    },
    []
  )

  const selectAndFocus = useCallback(
    (id: string) => {
      setSelectedQuestionId(id)
      setEditorRevision((r) => r + 1)
    },
    []
  )

  const addQuestion = useCallback(
    (type: QuestionType) => {
      const q = createQuestion(type)
      setForm((prev) => ({
        ...prev,
        questions: [...prev.questions, q],
        updatedAt: new Date().toISOString(),
      }))
      setSelectedQuestionId(q.id)
      setEditorRevision((r) => r + 1)
    },
    []
  )

  const updateQuestion = useCallback(
    (id: string, patch: Partial<Question>) => {
      setForm((prev) => ({
        ...prev,
        questions: prev.questions.map((q) =>
          q.id === id ? { ...q, ...patch } : q
        ),
        updatedAt: new Date().toISOString(),
      }))
    },
    []
  )

  const deleteQuestion = useCallback(
    (id: string) => {
      setForm((prev) => {
        const idx = prev.questions.findIndex((q) => q.id === id)
        const filtered = prev.questions.filter((q) => q.id !== id)
        const nextSelected =
          filtered[idx] ?? filtered[idx - 1] ?? null
        setSelectedQuestionId((curr) =>
          curr === id ? nextSelected?.id ?? null : curr
        )
        setEditorRevision((r) => r + 1)
        return { ...prev, questions: filtered, updatedAt: new Date().toISOString() }
      })
    },
    []
  )

  const moveQuestion = useCallback(
    (id: string, direction: 'up' | 'down') => {
      setForm((prev) => {
        const idx = prev.questions.findIndex((q) => q.id === id)
        if (idx === -1) return prev
        const newIdx = direction === 'up' ? idx - 1 : idx + 1
        if (newIdx < 0 || newIdx >= prev.questions.length) return prev
        const questions = [...prev.questions]
        ;[questions[idx], questions[newIdx]] = [questions[newIdx], questions[idx]]
        return { ...prev, questions, updatedAt: new Date().toISOString() }
      })
    },
    []
  )

  const addChoice = useCallback(
    (questionId: string) => {
      setForm((prev) => ({
        ...prev,
        questions: prev.questions.map((q) => {
          if (q.id !== questionId) return q
          const choices = q.choices ?? []
          return {
            ...q,
            choices: [
              ...choices,
              { id: generateId(), label: `Option ${choices.length + 1}` },
            ],
          }
        }),
        updatedAt: new Date().toISOString(),
      }))
    },
    []
  )

  const updateChoice = useCallback(
    (questionId: string, choiceId: string, patch: Partial<import('./types').Choice>) => {
      setForm((prev) => ({
        ...prev,
        questions: prev.questions.map((q) => {
          if (q.id !== questionId) return q
          return {
            ...q,
            choices: q.choices?.map((c) =>
              c.id === choiceId ? { ...c, ...patch } : c
            ),
          }
        }),
        updatedAt: new Date().toISOString(),
      }))
    },
    []
  )

  const removeChoice = useCallback(
    (questionId: string, choiceId: string) => {
      setForm((prev) => ({
        ...prev,
        questions: prev.questions.map((q) => {
          if (q.id !== questionId) return q
          return {
            ...q,
            choices: q.choices?.filter((c) => c.id !== choiceId),
          }
        }),
        updatedAt: new Date().toISOString(),
      }))
    },
    []
  )

  const updateFormMeta = useCallback(
    (patch: Partial<Pick<Form, 'title' | 'description'>>) => {
      setForm((prev) => ({ ...prev, ...patch, updatedAt: new Date().toISOString() }))
    },
    []
  )

  const selectedQuestion = form.questions.find(
    (q) => q.id === selectedQuestionId
  ) ?? null

  return {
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
    submissions,
    addSubmission,
    darkMode,
    toggleDarkMode,
    clearStorage,
  }
}

type FormStoreValue = ReturnType<typeof useFormStoreInternal>

const FormContext = createContext<FormStoreValue | null>(null)

export function FormProvider({ children }: { children: React.ReactNode }) {
  const store = useFormStoreInternal()
  return createElement(FormContext, { value: store }, children)
}

export function useFormStore(): FormStoreValue {
  const ctx = useContext(FormContext)
  if (!ctx) throw new Error('useFormStore must be used within FormProvider')
  return ctx
}
