/**
 * pwd 命令
 * 显示当前工作目录
 */

import type { TextCommand } from './types.js';

const pwdCommand: TextCommand = {
  name: 'pwd',
  description: '显示当前工作目录',
  aliases: ['cwd', 'dir'],
  type: 'text',
  execute: async () => {
    const cwd = process.cwd();
    return `
📁 当前工作目录
═══════════════════════════
  ${cwd}
═══════════════════════════`;
  }
};

export default pwdCommand;
