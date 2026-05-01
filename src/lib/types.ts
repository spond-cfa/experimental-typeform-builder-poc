export type QuestionType =
  | 'short-text'
  | 'long-text'
  | 'multiple-choice'
  | 'yes-no'
  | 'rating'
  | 'email'
  | 'number'
  | 'date'
  | 'dropdown'
  | 'opinion-scale'
  | 'nps'
  | 'legal'
  | 'statement'
  | 'website'
  | 'phone-number'
  | 'ranking'
  | 'picture-choice'
  | 'welcome'
  | 'thank-you'

export interface Choice {
  id: string
  label: string
  imageUrl?: string
}

export interface Question {
  id: string
  type: QuestionType
  title: string
  description?: string
  required: boolean
  choices?: Choice[]
  maxRating?: number
  placeholder?: string
  scaleSteps?: number
  scaleLeftLabel?: string
  scaleRightLabel?: string
  buttonText?: string
}

export interface Form {
  id: string
  title: string
  description?: string
  questions: Question[]
  createdAt: string
  updatedAt: string
}

export interface Submission {
  id: string
  answers: Record<string, string>
  submittedAt: string
}

export const QUESTION_TYPE_META: Record<
  QuestionType,
  { label: string; icon: string; description: string }
> = {
  'welcome': { label: 'Welcome Screen', icon: '👋', description: 'Greet your respondents' },
  'short-text': { label: 'Short Text', icon: '✏️', description: 'A single line answer' },
  'long-text': { label: 'Long Text', icon: '📝', description: 'A multi-line answer' },
  'multiple-choice': { label: 'Multiple Choice', icon: '☑️', description: 'Pick from options' },
  'dropdown': { label: 'Dropdown', icon: '📋', description: 'Select from a list' },
  'picture-choice': { label: 'Picture Choice', icon: '🖼️', description: 'Pick from image options' },
  'yes-no': { label: 'Yes / No', icon: '👍', description: 'A simple binary choice' },
  'rating': { label: 'Rating', icon: '⭐', description: 'Rate on a scale' },
  'opinion-scale': { label: 'Opinion Scale', icon: '📊', description: 'Scale with labels' },
  'nps': { label: 'NPS', icon: '📈', description: 'Net Promoter Score 0–10' },
  'ranking': { label: 'Ranking', icon: '🏆', description: 'Drag to rank options' },
  'email': { label: 'Email', icon: '📧', description: 'Collect an email address' },
  'number': { label: 'Number', icon: '🔢', description: 'A numeric answer' },
  'date': { label: 'Date', icon: '📅', description: 'Pick a date' },
  'website': { label: 'Website', icon: '🔗', description: 'Collect a URL' },
  'phone-number': { label: 'Phone Number', icon: '📱', description: 'Collect a phone number' },
  'legal': { label: 'Legal', icon: '⚖️', description: 'Consent or terms checkbox' },
  'statement': { label: 'Statement', icon: '💬', description: 'Information, no answer needed' },
  'thank-you': { label: 'Thank You', icon: '🎉', description: 'End screen with a thank you' },
}
