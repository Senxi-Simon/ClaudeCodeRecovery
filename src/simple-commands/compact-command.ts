/**
 * 会话压缩命令
 * /compact [level] [--summary]
 */

import type { TextCommand } from './types.js';

interface CompactOptions {
  level: 'light' | 'medium' | 'aggressive';
  generateSummary: boolean;
  preserveLastN: number;
}

function parseCompactArgs(args: string): CompactOptions {
  const parts = args.trim().toLowerCase().split(/\s+/);

  const options: CompactOptions = {
    level: 'medium',
    generateSummary: false,
    preserveLastN: 5,
  };

  for (const part of parts) {
    if (part === 'light') {
      options.level = 'light';
    } else if (part === 'medium') {
      options.level = 'medium';
    } else if (part === 'aggressive' || part === 'heavy') {
      options.level = 'aggressive';
    } else if (part === '--summary' || part === '-s') {
      options.generateSummary = true;
    } else if (part.startsWith('--keep=') || part.startsWith('-k=')) {
      const n = parseInt(part.split('=')[1], 10);
      if (!isNaN(n) && n > 0) {
        options.preserveLastN = n;
      }
    }
  }

  return options;
}

const compactCommand: TextCommand = {
  name: 'compact',
  description: '压缩会话历史',
  aliases: ['compress', 'summarize'],
  type: 'text',
  execute: async (args: string) => {
    const options = parseCompactArgs(args);

    const levelDescriptions = {
      light: '仅移除重复和无效内容',
      medium: '移除中间步骤，保留核心决策',
      aggressive: '最大压缩，仅保留关键信息',
    };

    const lines: string[] = [];
    lines.push(`🗜️  会话压缩`);
    lines.push('');
    lines.push(`压缩级别: ${options.level}`);
    lines.push(`说明: ${levelDescriptions[options.level]}`);
    lines.push(`保留最近: ${options.preserveLastN} 条消息`);

    if (options.generateSummary) {
      lines.push('');
      lines.push('📝 生成摘要: 是');
    }

    lines.push('');
    lines.push('💡 提示: 此为会话压缩命令占位实现');
    lines.push('');
    lines.push('会话压缩功能将:');
    lines.push('  1. 分析对话历史');
    lines.push('  2. 识别关键决策和信息');
    lines.push('  3. 移除重复和冗余内容');
    lines.push('  4. 生成压缩后的会话上下文');

    return lines.join('\n');
  },
};

export default compactCommand;
