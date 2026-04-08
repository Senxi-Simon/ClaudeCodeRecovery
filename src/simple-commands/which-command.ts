/**
 * which 命令
 * 查找命令位置
 */

import type { TextCommand } from './types.js';

const whichCommand: TextCommand = {
  name: 'which',
  description: '查找命令位置',
  aliases: ['where', 'path'],
  type: 'text',
  execute: async (args: string) => {
    const cmd = args.trim();

    if (!cmd) {
      return `\n❌ 用法: which <命令名>\n`;
    }

    // 模拟命令路径
    const commandPaths: Record<string, string[]> = {
      'bun': ['D:\\Program Files\\bun\\bin\\bun.exe'],
      'node': ['C:\\Program Files\\nodejs\\node.exe'],
      'npm': ['C:\\Program Files\\nodejs\\npm.cmd'],
      'git': ['D:\\Program Files\\Git\\cmd\\git.exe'],
      'python': ['C:\\Python310\\python.exe'],
    };

    const paths = commandPaths[cmd.toLowerCase()];

    if (paths) {
      let output = `\n🔍 ${cmd} 命令位置\n`;
      output += '═══════════════════════════════════════════════════════════════\n';
      paths.forEach(p => {
        output += `  ${p}\n`;
      });
      output += '═══════════════════════════════════════════════════════════════';
      return output;
    }

    // 检查是否是内置命令
    const builtinCommands = [
      'version', 'help', 'config', 'theme', 'language',
      'clear', 'about', 'session', 'task', 'agent',
      'status', 'history', 'exit', 'echo', 'time', 'whoami',
      'pwd', 'ls', 'env', 'uptime', 'cat', 'which'
    ];

    if (builtinCommands.includes(cmd.toLowerCase())) {
      return `
🔍 ${cmd} 命令位置
═══════════════════════════════════════════════════════════════
  ${cmd} 是内置命令，无需外部文件
═══════════════════════════════════════════════════════════════`;
    }

    return `
❌ 未找到命令: ${cmd}
═══════════════════════════════════════════════════════════════
  提示: 这是模拟环境，仅演示which命令功能
═══════════════════════════════════════════════════════════════`;
  }
};

export default whichCommand;
