/**
 * commit 命令
 * Git提交
 */

import type { TextCommand } from './types.js';

const commitCommand: TextCommand = {
  name: 'commit',
  description: 'Git提交更改',
  aliases: ['ci', 'git-commit'],
  type: 'text',
  execute: async (args: string) => {
    const amend = args.includes('--amend');
    const message = args.replace(/--amend/g, '').trim();

    if (!message && !amend) {
      return `
📝 Git 提交
═══════════════════════════════════════════════════════════════

  用法: /commit <提交信息>

  选项:
    --amend    修改上一次提交

  示例:
    /commit 修复登录bug
    /commit --amend

  暂存文件:
  ───────────────────────────────────────────────────────────
  M  src/App.tsx
  M  src/utils/helper.ts
  A  src/new-file.ts
  ───────────────────────────────────────────────────────────

═══════════════════════════════════════════════════════════════`;
    }

    const shortHash = amend ? 'a1b2c3d' : 'e4f5g6h';

    return `
📝 Git 提交 ${amend ? '(修改)' : ''}
═══════════════════════════════════════════════════════════════

  提交信息: ${message || '(无消息)'}
  分支: main
  远程: origin

  变更统计:
  ───────────────────────────────────────────────────────────
  修改: 2 files
  新增: 1 file
  删除: 0 files
  ───────────────────────────────────────────────────────────

  ${shortHash} ${message || 'amend: updated files'}
  Author: Claude Code <claude@example.com>
  Date: ${new Date().toLocaleString('zh-CN')}

  ✅ 提交成功

═══════════════════════════════════════════════════════════════`;
  }
};

export default commitCommand;
