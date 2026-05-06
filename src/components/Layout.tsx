import { Outlet, NavLink } from 'react-router-dom';

interface Props {
  isDark: boolean;
  onToggleDark: () => void;
}

export function Layout({ isDark, onToggleDark }: Props) {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-blue-600 text-white'
        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
    }`;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <header className="sticky top-0 z-10 bg-white/80 dark:bg-gray-800/80 backdrop-blur border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
          <nav className="flex gap-2">
            <NavLink to="/" className={linkClass}>待办事项</NavLink>
            <NavLink to="/about" className={linkClass}>关于</NavLink>
          </nav>
          <button
            onClick={onToggleDark}
            className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            title={isDark ? '切换亮色模式' : '切换暗黑模式'}
          >
            {isDark ? '☀️' : '🌙'}
          </button>
        </div>
      </header>
      <main className="max-w-2xl mx-auto px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
