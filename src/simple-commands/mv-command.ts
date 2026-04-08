/**
 * mv 命令
 * 移动或重命名文件
 */

import type { TextCommand } from './types.js';

const mvCommand: TextCommand = {
  name: 'mv',
  description: '移动或重命名文件',
  aliases: ['move', 'rename'],
  type: 'text',
  execute: async (args: string) => {
    const parts = args.trim().split(/\s+/);

    if (parts.length < 2) {
      return `\n❌ 用法: mv <源文件> <目标文件>\n`;
    }

    const source = parts[0];
    const dest = parts[1];
    const isRename = !dest.includes('/') && !dest.includes('\\');

    return `
📦 ${isRename ? '重命名' : '移动'}操作 (模拟)
═══════════════════════════════════════════════════════════════
  ${isRename ? '原名称' : '源文件'}: ${source}
  ${isRename ? '新名称' : '目标路径'}: ${dest}
  状态: ✅ ${isRename ? '已重命名' : '已移动'}
═══════════════════════════════════════════════════════════════`;
  }
};

export default mvCommand;
