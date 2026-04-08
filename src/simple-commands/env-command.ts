/**
 * env 命令
 * 显示环境变量
 */

import type { TextCommand } from './types.js';

const envCommand: TextCommand = {
  name: 'env',
  description: '显示环境变量',
  aliases: ['environment', 'vars'],
  type: 'text',
  execute: async (args: string) => {
    const filter = args.trim().toLowerCase();

    const envVars = [
      { name: 'PATH', value: process.env.PATH || '' },
      { name: 'HOME', value: process.env.HOME || process.env.USERPROFILE || '' },
      { name: 'USER', value: process.env.USER || process.env.USERNAME || '' },
      { name: 'SHELL', value: process.env.SHELL || '' },
      { name: 'PWD', value: process.cwd() },
      { name: 'NODE_VERSION', value: process.version },
      { name: 'PLATFORM', value: process.platform },
      { name: 'ARCH', value: process.arch },
      { name: 'BUN_VERSION', value: process.env.BUN_VERSION || '1.3.11' },
      { name: 'TERM', value: process.env.TERM || 'xterm-256color' },
    ];

    const filtered = filter
      ? envVars.filter(e => e.name.toLowerCase().includes(filter) || e.value.toLowerCase().includes(filter))
      : envVars;

    if (filtered.length === 0) {
      return `\n❌ 没有找到包含 "${filter}" 的环境变量\n`;
    }

    let output = `\n🌍 环境变量\n`;
    output += '═══════════════════════════════════════════════════════════════\n';

    filtered.forEach(({ name, value }) => {
      const displayValue = value.length > 60 ? value.substring(0, 60) + '...' : value;
      output += `  ${name.padEnd(15)} = ${displayValue}\n`;
    });

    output += '═══════════════════════════════════════════════════════════════\n';
    output += `共 ${filtered.length} 个环境变量`;

    return output;
  }
};

export default envCommand;
