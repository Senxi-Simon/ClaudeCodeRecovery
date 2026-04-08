@echo off
REM Claude Code Recovery 构建脚本
REM Windows 批处理版本

set PROJECT_NAME=ClaudeCodeRecovery
set VERSION=2.1.88
set PROJECT_DIR=%~dp0..

echo ========================================
echo   Claude Code Recovery 构建脚本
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

echo 📋 项目信息:
echo    项目位置: %PROJECT_DIR%
echo    Bun 版本:
bun -v
echo.

REM 检查必要文件
if not exist "package.json" (
    echo ❌ 错误: package.json 文件不存在
    exit /b 1
)

if not exist "src\entrypoints\cli.tsx" (
    echo ❌ 错误: 入口点文件不存在
    exit /b 1
)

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

REM 编译 TypeScript
echo 🔄 编译 TypeScript 代码...
bun run tsc
if %errorlevel% neq 0 (
    echo ❌ TypeScript 编译失败
    exit /b 1
)
echo ✅ TypeScript 编译成功
echo.

REM 运行测试
echo 🧪 运行测试...
bun run test
if %errorlevel% neq 0 (
    echo ⚠️  测试失败，但继续构建
) else (
    echo ✅ 所有测试通过
)
echo.

REM 创建构建目录
echo 📂 创建构建目录...
if not exist "build" mkdir build
if not exist "dist" mkdir dist
echo ✅ 构建目录创建成功
echo.

REM 执行 Bun 打包
echo 🔧 使用 Bun 打包应用...
bun run build
if %errorlevel% neq 0 (
    echo ❌ 打包失败
    exit /b 1
)
echo ✅ 打包成功
echo.

REM 检查输出
if exist "dist\cli.js" (
    echo 📦 打包内容:
    dir dist
    echo.
    echo ✅ 主可执行文件已生成: dist\cli.js
    echo.
) else (
    echo ❌ 打包失败: 输出文件不存在
    exit /b 1
)

echo ========================================
echo   ✅ 构建完成
echo   输出目录: dist\
echo   可执行文件: dist\cli.js
echo   使用命令: bun run dist\cli.js [命令]
echo ========================================
