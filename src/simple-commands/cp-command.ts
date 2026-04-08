/**
 * cp 命令
 * 复制文件或目录
 */

import type { TextCommand } from './types.js';

const cpCommand: TextCommand = {
  name: 'cp',
  description: '复制文件或目录',
  aliases: ['copy'],
  type: 'text',
  execute: async (args: string) => {
    const parts = args.trim().split(/\s+/);

    if (parts.length < 2) {
      return `\n❌ 用法: cp <源文件> <目标文件>\n`;
    }

    const source = parts[0];
    const dest = parts[1];
    const isRecursive = args.includes('-r');

    return `
📋 复制操作 (模拟)
═══════════════════════════════════════════════════════════════
  源文件: ${source}
  目标: ${dest}
  选项: ${isRecursive ? '-r ' : ''}(模拟)
  状态: ✅ 已复制
═══════════════════════════════════════════════════════════════`;
  }
};

export default cpCommand;
