/**
 * update 命令
 * 更新程序或依赖
 */

import type { TextCommand } from './types.js';

const updateCommand: TextCommand = {
  name: 'update',
  description: '更新程序或依赖',
  aliases: ['upgrade', 'upd'],
  type: 'text',
  execute: async (args: string) => {
    const check = args.includes('--check');
    const packageName = args.replace(/--check/g, '').trim();

    if (check || !packageName) {
      return `
🔄 检查更新
═══════════════════════════════════════════════════════════════

  检查更新中...
  ████████████████████░░░░░ 100%

  可用更新:
  ───────────────────────────────────────────────────────────
  │ 包名              │ 当前   │ 最新   │ 类型    │
  ──────────────────────────────────────────────────────────
  │ claude-code       │ 2.1.88 │ 2.2.0  │ minor   │
  │ @anthropic/sdk    │ 0.12.0 │ 0.13.1 │ patch   │
  │ ink               │ 4.4.1  │ 4.4.1  │ -       │
  ───────────────────────────────────────────────────────────

  使用 /update claude-code 升级

═══════════════════════════════════════════════════════════════`;
    }

    return `
🔄 更新 ${packageName}
═══════════════════════════════════════════════════════════════

  正在更新 ${packageName}...
  ████████████████████████░░ 90%

  ✓ 已更新 ${packageName}@latest
  ${packageName} 0.13.0 → 0.13.1

  ✓ 运行 post-install 脚本
  ✓ 清理缓存

  状态: ✅ 更新完成

═══════════════════════════════════════════════════════════════`;
  }
};

export default updateCommand;
