@echo off
REM 简化版开发脚本
REM 用于测试Ink框架组件

echo ========================================
echo Claude Code Recovery - 简化开发模式
echo ========================================
echo.

cd /d "%~dp0.."

echo [1/3] 测试简化组件...
call bun run src/entrypoints/test-simple.tsx
if errorlevel 1 (
    echo 测试失败！
    exit /b 1
)

echo.
echo [2/3] 构建程序...
call bun run build
if errorlevel 1 (
    echo 构建失败！
    exit /b 1
)

echo.
echo [3/3] 测试构建后的程序...
call bun run dist/cli.js --version
if errorlevel 1 (
    echo 程序测试失败！
    exit /b 1
)

echo.
echo ========================================
echo 所有测试通过！开发环境正常工作。
echo ========================================
echo.
echo 下一步：
echo   - 运行 "bun run dev" 进入开发模式
echo   - 运行 "bun run test" 运行测试
echo   - 运行 "bun run build" 构建程序
echo.
