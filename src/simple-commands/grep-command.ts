/**
 * grep 命令
 * 搜索文本
 */

import type { TextCommand } from './types.js';

const grepCommand: TextCommand = {
  name: 'grep',
  description: '搜索文本',
  aliases: ['search', 'find'],
  type: 'text',
  execute: async (args: string) => {
    const caseInsensitive = args.includes('-i');
    const showLineNum = args.includes('-n');

    // 移除选项
    const cleanArgs = args.replace(/(-i|-n)+/g, '').trim();
    const parts = cleanArgs.split(/\s+/);

    if (parts.length < 2) {
      return `\n❌ 用法: grep [-i] [-n] <搜索内容> <文件>\n`;
    }

    const pattern = caseInsensitive ? parts[0].toLowerCase() : parts[0];
    const file = parts[1];

    // 模拟文件内容
    const lines = [
      '第一行：这是测试文件',
      '第二行：包含一些内容',
      '第三行：用于grep测试',
      '第四行：搜索功能演示',
      '第五行：最后一行'
    ];

    const matches = lines.filter(line => {
      const searchIn = caseInsensitive ? line.toLowerCase() : line;
      return searchIn.includes(pattern);
    });

    if (matches.length === 0) {
      return `
🔍 在 ${file} 中搜索 "${parts[0]}"
═══════════════════════════════════════════════════════════════
  未找到匹配
═══════════════════════════════════════════════════════════════`;
    }

    let output = `
🔍 在 ${file} 中搜索 "${parts[0]}"
═══════════════════════════════════════════════════════════════`;

    matches.forEach((line, i) => {
      if (showLineNum) {
        output += `\n${i + 1}: ${line}`;
      } else {
        output += `\n${line}`;
      }
    });

    output += `
═══════════════════════════════════════════════════════════════
  找到 ${matches.length} 个匹配`;

    return output;
  }
};

export default grepCommand;
