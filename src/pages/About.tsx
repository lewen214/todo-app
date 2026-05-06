export function About() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
        关于
      </h1>
      <div className="p-6 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 space-y-3">
        <p className="text-gray-700 dark:text-gray-300">
          这是一个使用以下技术栈构建的待办事项管理系统：
        </p>
        <ul className="list-disc list-inside space-y-1 text-gray-600 dark:text-gray-400">
          <li>React 18 + TypeScript</li>
          <li>Vite 构建工具</li>
          <li>Tailwind CSS v3 样式框架</li>
          <li>React Router v6 路由管理</li>
          <li>localStorage 数据持久化</li>
        </ul>
        <p className="text-gray-700 dark:text-gray-300">
          支持添加、删除、标记完成、筛选和搜索待办事项，支持暗黑模式和响应式设计。
        </p>
      </div>
    </div>
  );
}
