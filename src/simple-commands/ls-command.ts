/**
 * ls 命令
 * 列出目录内容
 */

import type { TextCommand } from './types.js';

const lsCommand: TextCommand = {
  name: 'ls',
  description: '列出目录内容',
  aliases: ['dir', 'list'],
  type: 'text',
  execute: async (args: string) => {
    const showAll = args.includes('-a') || args.includes('--all');
    const showLong = args.includes('-l');
    const path = args.replace(/(-a|--all|-l)+/g, '').trim() || '.';

    // 模拟目录内容
    const items = [
      { name: 'src', type: 'dir', size: '-', modified: '2026-04-09' },
      { name: 'docs', type: 'dir', size: '-', modified: '2026-04-09' },
      { name: 'tests', type: 'dir', size: '-', modified: '2026-04-08' },
      { name: 'package.json', type: 'file', size: '4.8KB', modified: '2026-04-02' },
      { name: 'README.md', type: 'file', size: '4.7KB', modified: '2026-04-01' },
      { name: '.gitignore', type: 'file', size: '365B', modified: '2026-04-01' },
    ];

    if (showAll) {
      items.unshift({ name: '.', type: 'dir', size: '-', modified: '-' });
      items.unshift({ name: '..', type: 'dir', size: '-', modified: '-' });
    }

    if (showLong) {
      let output = `\n📋 目录内容: ${path}\n`;
      output += '═══════════════════════════════════════════════════════════════\n';
      output += '类型    名称                  大小      修改日期\n';
      output += '───────────────────────────────────────────────────────────────\n';
      items.forEach(item => {
        const typeIcon = item.type === 'dir' ? '📁' : '📄';
        output += `${typeIcon} ${item.type.padEnd(6)} ${item.name.padEnd(20)} ${item.size.padEnd(10)} ${item.modified}\n`;
      });
      output += '═══════════════════════════════════════════════════════════════\n';
      output += `共 ${items.length} 项`;
      return output;
    } else {
      const names = items.map(i => i.type === 'dir' ? `\x1b[34m${i.name}\x1b[0m` : i.name).join('  ');
      return `\n📁 ${path}\n${names}\n`;
    }
  }
};

export default lsCommand;
