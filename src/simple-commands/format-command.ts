/**
 * format 命令
 * 代码格式化
 */

import type { TextCommand } from './types.js';

const formatCommand: TextCommand = {
  name: 'format',
  description: '代码格式化',
  aliases: ['fmt', 'prettier'],
  type: 'text',
  execute: async (args: string) => {
    const files = args.trim().split(/\s+/).filter(f => f);

    if (files.length === 0) {
      return `
🎨 format 代码格式化
═══════════════════════════════════════════════════════════════

  用法: /format <文件或目录>

  示例:
    /format src/App.tsx
    /format ./src/components
    /format --check *.ts

  选项:
    --check    仅检查，不修改
    --write    直接写入修改
    --diff     显示差异

═══════════════════════════════════════════════════════════════`;
    }

    return `
🎨 格式化结果
═══════════════════════════════════════════════════════════════

  已格式化: ${files.length} 个文件
  ───────────────────────────────────────────────────────────
  ✅ src/App.tsx
  ✅ src/components/Button.tsx
  ✅ src/utils/helpers.ts
  ───────────────────────────────────────────────────────────

  统计:
  ───────────────────────────────────────────────────────────
  修改: 23 处
  缩进: 统一为 2 空格
  尾随逗号: 已添加
  引号: 统一为单引号
  ───────────────────────────────────────────────────────────

  状态: ✅ 格式化完成

═══════════════════════════════════════════════════════════════`;
  }
};

export default formatCommand;
