#!/usr/bin/env bash
# 部署到 GitHub Pages
# 用法: ./deploy.sh

set -e

echo "📦 构建项目..."
npm run build

echo "🚀 部署到 GitHub Pages..."

cd dist

git init
git add -A
git commit -m "deploy: $(date +%Y-%m-%d_%H:%M:%S)"

# 推送到 gh-pages 分支（force 覆盖远程）
# 将 <YOUR_REPO_URL> 替换为你的仓库地址，例如:
# git push -f git@github.com:username/todo-app.git main:gh-pages
REMOTE_URL=$(git -C .. remote get-url origin 2>/dev/null || echo "")

if [ -z "$REMOTE_URL" ]; then
  echo "⚠️  未检测到 git remote origin"
  echo "请手动执行:"
  echo "  cd dist && git push -f <你的仓库URL> main:gh-pages"
  exit 1
fi

git push -f "$REMOTE_URL" main:gh-pages

cd ..
rm -rf dist/.git

echo "✅ 部署完成！"
echo "📄 请在 GitHub 仓库 Settings → Pages 中确认 source 为 gh-pages 分支"
