import { Link } from '@tanstack/react-router'
import { Hammer, Eye, Inbox, Settings } from 'lucide-react'

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-lg dark:border-gray-700 dark:bg-gray-900/80">
      <nav className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <Link
          to="/"
          className="flex items-center gap-2 text-sm font-bold tracking-tight text-cfa-red no-underline"
        >
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="8" fill="#E51636" />
            <path
              d="M8 14l4 4 8-8"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Form Builder
        </Link>
        <div className="ml-auto flex items-center gap-1 text-sm font-medium">
          <Link
            to="/"
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-gray-600 no-underline hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
            activeProps={{ className: 'flex items-center gap-1.5 rounded-lg px-3 py-1.5 bg-cfa-red-light text-cfa-red no-underline font-semibold dark:bg-cfa-red/10' }}
          >
            <Hammer size={15} />
            Builder
          </Link>
          <Link
            to="/preview"
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-gray-600 no-underline hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
            activeProps={{ className: 'flex items-center gap-1.5 rounded-lg px-3 py-1.5 bg-cfa-red-light text-cfa-red no-underline font-semibold dark:bg-cfa-red/10' }}
          >
            <Eye size={15} />
            Preview
          </Link>
          <Link
            to="/submissions"
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-gray-600 no-underline hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
            activeProps={{ className: 'flex items-center gap-1.5 rounded-lg px-3 py-1.5 bg-cfa-red-light text-cfa-red no-underline font-semibold dark:bg-cfa-red/10' }}
          >
            <Inbox size={15} />
            Submissions
          </Link>
          <Link
            to="/settings"
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-gray-600 no-underline hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
            activeProps={{ className: 'flex items-center gap-1.5 rounded-lg px-3 py-1.5 bg-cfa-red-light text-cfa-red no-underline font-semibold dark:bg-cfa-red/10' }}
          >
            <Settings size={15} />
            Settings
          </Link>
        </div>
      </nav>
    </header>
  )
}
