#!/bin/bash

# Claude Code Recovery 构建脚本
# 用于项目还原和部署

PROJECT_NAME="ClaudeCodeRecovery"
VERSION="2.1.88"
PROJECT_DIR=$(cd "$(dirname "$0")" && cd .. && pwd)
BUILD_DIR="$PROJECT_DIR/build"
DIST_DIR="$PROJECT_DIR/dist"

echo "========================================"
echo "  Claude Code Recovery 构建脚本"
echo "  版本: $VERSION"
echo "  日期: $(date)"
echo "========================================"

# 显示项目信息
echo "项目位置: $PROJECT_DIR"
echo "Node 版本: $(node -v)"
echo "Bun 版本: $(bun -v)"
echo "TypeScript 版本: $(tsc -v | head -1)"
echo ""

# 检查必要文件
if [ ! -f "$PROJECT_DIR/package.json" ]; then
    echo "❌ 错误: package.json 文件不存在"
    exit 1
fi

if [ ! -f "$PROJECT_DIR/src/entrypoints/cli.tsx" ]; then
    echo "❌ 错误: 入口点文件不存在"
    exit 1
fi

# 安装依赖（如果没有 node_modules）
if [ ! -d "$PROJECT_DIR/node_modules" ]; then
    echo "📦 安装项目依赖..."
    if bun install; then
        echo "✅ 依赖安装成功"
    else
        echo "❌ 依赖安装失败"
        exit 1
    fi
    echo ""
fi

# 编译 TypeScript
echo "🔄 编译 TypeScript 代码..."
if bun run tsc; then
    echo "✅ TypeScript 编译成功"
else
    echo "❌ TypeScript 编译失败"
    exit 1
fi
echo ""

# 运行测试
echo "🧪 运行测试..."
if bun run test; then
    echo "✅ 所有测试通过"
else
    echo "⚠️  测试失败，但继续构建"
fi
echo ""

# 创建构建目录
echo "📂 创建构建目录..."
mkdir -p "$BUILD_DIR"
mkdir -p "$DIST_DIR"
echo "✅ 构建目录创建成功"
echo ""

# 执行 Bun 打包
echo "🔧 使用 Bun 打包应用..."
if bun run build; then
    echo "✅ 打包成功"
    echo ""

    # 检查输出
    if [ -d "$DIST_DIR" ] && [ "$(ls -A $DIST_DIR)" ]; then
        echo "📦 打包内容:"
        ls -lh "$DIST_DIR"
        echo ""

        # 检查是否有可执行文件
        if [ -f "$DIST_DIR/cli.js" ]; then
            echo "✅ 主可执行文件已生成: dist/cli.js"
            echo ""

            # 测试打包后的程序
            echo "🧪 测试打包后的程序..."
            if bun run dist/cli.js --version; then
                echo "✅ 打包后的程序正常工作"
            else
                echo "⚠️  打包后的程序无法运行"
            fi
        fi
    else
        echo "❌ 打包失败: 输出目录为空"
        exit 1
    fi
else
    echo "❌ 打包失败"
    exit 1
fi

echo ""
echo "========================================"
echo "  ✅ 构建完成"
echo "  输出目录: $DIST_DIR"
echo "  可执行文件: dist/cli.js"
echo "  使用命令: bun run dist/cli.js [命令]"
echo "  或者直接: ./dist/cli.js (需设置执行权限)"
echo "========================================"
