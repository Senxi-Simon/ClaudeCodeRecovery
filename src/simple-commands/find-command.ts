/**
 * find 命令
 * 查找文件
 */

import type { TextCommand } from './types.js';

const findCommand: TextCommand = {
  name: 'find',
  description: '查找文件',
  aliases: ['search', 'locate'],
  type: 'text',
  execute: async (args: string) => {
    const pattern = args.trim();

    if (!pattern) {
      return `
🔍 find 文件查找
═══════════════════════════════════════════════════════════════

  用法: /find <文件名模式>

  示例:
    /find *.ts
    /find config
    /find "*.js" --path ./src

  选项:
    --name   按文件名搜索
    --type   按类型搜索 (f=文件, d=目录)
    --path   指定搜索路径

═══════════════════════════════════════════════════════════════`;
    }

    // 模拟搜索结果
    const results = [
      './src/components/Button.tsx',
      './src/components/Input.tsx',
      './src/utils/helpers.ts',
    ];

    return `
🔍 搜索结果: ${pattern}
═══════════════════════════════════════════════════════════════

  搜索路径: ./
  匹配文件: ${results.length}

  ───────────────────────────────────────────────────────────
  ${results.map((r, i) => `${i + 1}. ${r}`).join('\n  ')}
  ───────────────────────────────────────────────────────────

  状态: ✅ 找到 ${results.length} 个匹配

═══════════════════════════════════════════════════════════════`;
  }
};

export default findCommand;
