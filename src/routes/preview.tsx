import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import FormPreview from '#/components/FormPreview'
import { useFormStore } from '#/lib/store'
import { X } from 'lucide-react'

export const Route = createFileRoute('/preview')({ component: PreviewPage })

function PreviewPage() {
  const { form, addSubmission } = useFormStore()
  const navigate = useNavigate()

  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-gray-900">
      <div className="sticky top-0 z-50 flex items-center justify-between border-b border-gray-100 bg-white/80 px-4 py-2 backdrop-blur-lg dark:border-gray-700 dark:bg-gray-900/80">
        <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
          Preview
        </span>
        <Link
          to="/"
          className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-gray-500 no-underline transition hover:bg-gray-100 hover:text-gray-800 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200"
        >
          <X size={16} />
          Close
        </Link>
      </div>
      <FormPreview
        form={form}
        onSubmit={addSubmission}
        onComplete={() => navigate({ to: '/submissions' })}
      />
    </div>
  )
}
