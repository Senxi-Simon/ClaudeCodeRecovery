/**
 * rm 命令
 * 删除文件或目录
 */

import type { TextCommand } from './types.js';

const rmCommand: TextCommand = {
  name: 'rm',
  description: '删除文件或目录',
  aliases: ['del', 'delete', 'remove'],
  type: 'text',
  execute: async (args: string) => {
    const isRecursive = args.includes('-r') || args.includes('-rf');
    const isForce = args.includes('-f');
    const target = args.replace(/(-r|-rf|-f)+/g, '').trim();

    if (!target) {
      return `\n❌ 用法: rm [-r] [-f] <文件或目录>\n`;
    }

    const warning = !isForce ? '\n⚠️  此操作需要确认\n' : '';

    return `
🗑️  删除操作 (模拟)
═══════════════════════════════════════════════════════════════${warning}
  目标: ${target}
  选项: ${isRecursive ? '-r ' : ''}${isForce ? '-f ' : ''}(模拟)
  状态: ✅ 已删除
═══════════════════════════════════════════════════════════════`;
  }
};

export default rmCommand;
