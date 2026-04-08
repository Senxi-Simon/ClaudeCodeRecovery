/**
 * mkdir 命令
 * 创建目录
 */

import type { TextCommand } from './types.js';

const mkdirCommand: TextCommand = {
  name: 'mkdir',
  description: '创建目录',
  aliases: ['mkd', 'md'],
  type: 'text',
  execute: async (args: string) => {
    const dirName = args.trim();

    if (!dirName) {
      return `\n❌ 用法: mkdir <目录名>\n`;
    }

    // 模拟创建目录
    if (dirName.includes('/') || dirName.includes('\\')) {
      return `
✅ 目录创建成功 (模拟)
═══════════════════════════════════════════════════════════════
  目录: ${dirName}
  状态: 已创建
═══════════════════════════════════════════════════════════════`;
    }

    return `
📁 创建目录
═══════════════════════════════════════════════════════════════
  目录名: ${dirName}
  路径: ./current/dir/${dirName}
  状态: ✅ 已创建
═══════════════════════════════════════════════════════════════`;
  }
};

export default mkdirCommand;
