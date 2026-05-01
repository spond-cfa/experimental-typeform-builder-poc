import { createFileRoute } from '@tanstack/react-router'
import { useFormStore } from '#/lib/store'
import AppHeader from '#/components/AppHeader'
import { Trash2, Moon, Sun } from 'lucide-react'

export const Route = createFileRoute('/settings')({
  component: SettingsPage,
})

function SettingsPage() {
  const { darkMode, toggleDarkMode, clearStorage, form, submissions } = useFormStore()

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-900">
      <AppHeader />
      <div className="mx-auto w-full max-w-2xl px-4 py-8">
        <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">Settings</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Configure your form builder preferences.
        </p>

        <div className="mt-8 space-y-4">
          {/* Dark Mode */}
          <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-5 py-4 dark:border-gray-700 dark:bg-gray-800">
            <div className="flex items-center gap-3">
              {darkMode ? (
                <Moon size={20} className="text-indigo-400" />
              ) : (
                <Sun size={20} className="text-amber-500" />
              )}
              <div>
                <p className="text-sm font-medium text-gray-800 dark:text-gray-100">
                  Dark Mode
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Toggle between light and dark themes
                </p>
              </div>
            </div>
            <button
              onClick={toggleDarkMode}
              role="switch"
              aria-checked={darkMode}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
                darkMode ? 'bg-indigo-500' : 'bg-gray-300'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 translate-y-0.5 rounded-full bg-white shadow ring-0 transition-transform ${
                  darkMode ? 'translate-x-[22px]' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>

          {/* Reset */}
          <div className="flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-5 py-4 dark:border-red-900 dark:bg-red-950">
            <div className="flex items-center gap-3">
              <Trash2 size={20} className="text-red-500" />
              <div>
                <p className="text-sm font-medium text-red-700 dark:text-red-300">
                  Reset Everything
                </p>
                <p className="text-xs text-red-500/80 dark:text-red-400/80">
                  Clear {form.questions.length} questions &amp; {submissions.length} submission{submissions.length !== 1 ? 's' : ''} — restore the demo form
                </p>
              </div>
            </div>
            <button
              onClick={() => {
                if (window.confirm('Reset all data? This cannot be undone.')) {
                  clearStorage()
                }
              }}
              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
