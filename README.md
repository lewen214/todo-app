# Todo App - 待办事项管理系统

一个功能完整的待办事项管理系统，支持优先级、到期时间、导入导出、暗黑模式等特性。

## 技术栈

- React 18 + TypeScript
- Vite 构建工具
- Tailwind CSS v3
- React Router v6
- localStorage 数据持久化

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```

## 功能说明

### 待办管理
- **添加待办**：输入事项内容，选择优先级和到期日期，点击"添加"
- **标记完成**：点击左侧复选框，已完成项会显示删除线
- **删除待办**：鼠标悬停待办项，点击右侧"删除"按钮

### 优先级
支持三级优先级，添加时选择：
- 高优先级（红色标签）
- 中优先级（黄色标签）
- 低优先级（绿色标签）

### 到期时间
- 添加时可选择到期日期
- 已过期的待办会显示红色"已过期"提示
- 已完成的待办不会提示过期

### 筛选与排序
- **状态筛选**：全部 / 进行中 / 已完成
- **排序方式**：按创建时间 / 优先级高→低 / 优先级低→高
- **搜索**：实时搜索待办内容

### 暗黑模式
点击右上角 🌙/☀️ 图标切换，偏好自动保存到本地。

### 数据导入导出
- **导出**：点击页面右上角"导出"按钮，下载 JSON 文件
- **导入**：点击"导入"按钮，选择 JSON 文件，自动去重合并

### 响应式设计
自适应移动端和桌面端布局。

## 部署到 GitHub Pages

### 方式一：GitHub Actions 自动部署（推荐）

1. 将代码推送到 GitHub 仓库的 `main` 分支
2. 在 GitHub 仓库 → Settings → Pages → Source 选择 **GitHub Actions**
3. 每次推送到 `main` 分支会自动构建并部署

### 方式二：手动部署

```bash
npm run deploy
```

将 `dist/` 推送到 `gh-pages` 分支，需在 Settings → Pages → Source 选择 **gh-pages 分支**。

## 项目结构

```
src/
├── main.tsx              # 入口文件
├── App.tsx               # 路由配置
├── index.css             # Tailwind 基础样式
├── types/
│   └── todo.ts           # 类型定义
├── hooks/
│   ├── useTodos.ts       # 核心逻辑（增删改查、筛选、排序、导入导出）
│   └── useDarkMode.ts    # 暗黑模式切换
├── components/
│   ├── Layout.tsx        # 整体布局（导航栏、暗黑模式开关）
│   ├── TodoForm.tsx      # 添加待办表单（含优先级、日期选择）
│   ├── TodoItem.tsx      # 单个待办项（优先级标签、过期提示）
│   ├── TodoList.tsx      # 待办列表
│   ├── TodoFilter.tsx    # 筛选栏 + 排序下拉
│   └── SearchBar.tsx     # 搜索栏
└── pages/
    ├── Home.tsx          # 首页（组合所有组件）
    └── About.tsx         # 关于页
```

## 可用脚本

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 构建生产版本到 `dist/` |
| `npm run preview` | 预览生产构建 |
| `npm run deploy` | 部署到 GitHub Pages |
| `npm run lint` | 代码检查 |
