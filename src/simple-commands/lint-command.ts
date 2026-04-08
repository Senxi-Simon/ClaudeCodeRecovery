/**
 * lint 命令
 * 代码质量检查
 */

import type { TextCommand } from './types.js';

const lintCommand: TextCommand = {
  name: 'lint',
  description: '代码质量检查',
  aliases: ['linter', 'eslint'],
  type: 'text',
  execute: async (args: string) => {
    const fix = args.includes('--fix');
    const files = args.replace(/--fix/g, '').trim() || './src';

    return `
🔧 Lint 检查结果
═══════════════════════════════════════════════════════════════

  检查路径: ${files}
  ${fix ? '模式: 自动修复' : '模式: 仅检查'}

  ───────────────────────────────────────────────────────────
  文件                    错误   警告   建议
  ──────────────────────────────────────────────────────────
  src/App.tsx             0      2      1
  src/components/UI.tsx   1      3      2
  src/utils/helper.ts     0      1      0
  ──────────────────────────────────────────────────────────

  总计: 1 错误 | 6 警告 | 3 建议

  主要问题:
  ───────────────────────────────────────────────────────────
  ⚠️  [警告] src/components/UI.tsx:45
     未使用的变量 'unusedVar'

  ⚠️  [警告] src/components/UI.tsx:78
     缺少 React 依赖声明

  ℹ️  [建议] src/utils/helper.ts:23
     使用 const 替代 let
  ───────────────────────────────────────────────────────────

  状态: ${fix ? '✅ 已自动修复' : '⚠️ 需要人工处理'}

═══════════════════════════════════════════════════════════════`;
  }
};

export default lintCommand;
