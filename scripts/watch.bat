@echo off
REM 热重载开发脚本
REM 监控文件变化并自动重新构建

echo ========================================
echo Claude Code Recovery - 热重载模式
echo ========================================
echo.

cd /d "%~dp0.."

echo 启动热重载模式...
echo 监控目录: src/
echo.
echo 按 Ctrl+C 停止
echo.

bun run --watch src/entrypoints/cli.tsx
