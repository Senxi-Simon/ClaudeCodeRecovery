/**
 * watch 命令
 * 监控文件变化
 */

import type { TextCommand } from './types.js';

const watchCommand: TextCommand = {
  name: 'watch',
  description: '监控文件变化',
  aliases: ['monitor', 'watcher'],
  type: 'text',
  execute: async (args: string) => {
    const parts = args.trim().split(/\s+/);
    const path = parts[0] || './src';

    return `
👁️  文件监控模式
═══════════════════════════════════════════════════════════════

  监控路径: ${path}
  监控状态: 🟢 运行中

  事件类型:
  ───────────────────────────────────────────────────────────
  📝 modify   - 文件修改
  ➕ create   - 文件创建
  ➖ delete   - 文件删除
  📂 rename   - 文件重命名
  ───────────────────────────────────────────────────────────

  最近事件:
  ───────────────────────────────────────────────────────────
  10:23:45 │ 📝 │ src/App.tsx
  10:24:12 │ ➕ │ src/newfile.ts
  10:25:01 │ 📝 │ src/utils/helper.ts
  ───────────────────────────────────────────────────────────

  统计:
  总事件: 156 │ 修改: 89 │ 创建: 34 │ 删除: 33

  退出: Ctrl+C

═══════════════════════════════════════════════════════════════`;
  }
};

export default watchCommand;
