@echo off
REM Claude Code Recovery 开发环境启动脚本
REM Windows 批处理版本

set PROJECT_NAME=ClaudeCodeRecovery
set VERSION=2.1.88
set PROJECT_DIR=%~dp0..

echo ========================================
echo   Claude Code Recovery 开发脚本
echo   版本: %VERSION%
echo   日期: %date% %time%
echo ========================================
echo.

cd /d "%PROJECT_DIR%"

REM 检查 Bun 是否安装
where bun >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ 错误: 未找到 Bun，请先安装 Bun
    echo 下载地址: https://bun.sh/
    exit /b 1
)

REM 检查 TypeScript 是否安装
where tsc >nul 2>nul
if %errorlevel% neq 0 (
    echo ⚠️  警告: 未找到 TypeScript 编译器
)

REM 检查必要文件
if not exist "package.json" (
    echo ❌ 错误: package.json 文件不存在
    exit /b 1
)

if not exist "src\entrypoints\cli.tsx" (
    echo ❌ 错误: 入口点文件不存在
    exit /b 1
)

echo.
echo 📋 项目信息:
echo    项目位置: %PROJECT_DIR%
echo    Bun 版本:
bun -v
echo.

REM 检查依赖
if not exist "node_modules" (
    echo 📦 正在安装项目依赖...
    bun install
    if %errorlevel% neq 0 (
        echo ❌ 依赖安装失败
        exit /b 1
    )
    echo ✅ 依赖安装成功
    echo.
)

REM 启动开发服务器
echo 🚀 启动开发服务器...
echo.
echo 可用命令:
echo   /help, /h     - 显示帮助
echo   /version, /v  - 显示版本
echo.
echo 按 Ctrl+C 停止
echo ========================================
echo.

REM 运行开发模式
if "%1"=="--watch" (
    bun run --watch src/entrypoints/cli.tsx
) else (
    bun run src/entrypoints/cli.tsx %*
)

if %errorlevel% neq 0 (
    echo.
    echo ❌ 程序运行出错
    exit /b 1
)
