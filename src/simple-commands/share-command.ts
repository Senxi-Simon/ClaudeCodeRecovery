/**
 * 分享命令
 * /share [code|session|result|export] [options]
 */

import type { TextCommand } from './types.js';

type ShareType = 'code' | 'session' | 'result' | 'export';
type ExportFormat = 'json' | 'md' | 'txt' | 'html';

interface ShareOptions {
  type: ShareType;
  format?: ExportFormat;
  includeMetadata: boolean;
  maxLength?: number;
  public: boolean;
}

function parseShareArgs(args: string): ShareOptions {
  const parts = args.trim().split(/\s+/);

  const options: ShareOptions = {
    type: 'result',
    includeMetadata: true,
    public: false,
  };

  for (const part of parts) {
    if (part === 'code') {
      options.type = 'code';
    } else if (part === 'session') {
      options.type = 'session';
    } else if (part === 'result') {
      options.type = 'result';
    } else if (part === 'export') {
      options.type = 'export';
    } else if (part === '--json' || part === '-j') {
      options.format = 'json';
    } else if (part === '--md' || part === '-m') {
      options.format = 'md';
    } else if (part === '--html') {
      options.format = 'html';
    } else if (part === '--no-meta') {
      options.includeMetadata = false;
    } else if (part === '--public') {
      options.public = true;
    } else if (part.startsWith('--max=')) {
      options.maxLength = parseInt(part.split('=')[1], 10);
    }
  }

  return options;
}

const shareCommand: TextCommand = {
  name: 'share',
  description: '分享内容',
  aliases: ['export', 'share-link'],
  type: 'text',
  execute: async (args: string) => {
    const options = parseShareArgs(args);

    const lines: string[] = [];

    switch (options.type) {
      case 'code': {
        lines.push('📤 分享代码');
        lines.push('');
        lines.push('💡 提示: 选择要分享的代码片段');
        lines.push('');
        lines.push('使用方法:');
        lines.push('  1. 使用 /cat <file> 查看文件');
        lines.push('  2. 选择要分享的代码');
        lines.push('  3. 系统将生成分享链接');

        return lines.join('\n');
      }

      case 'session': {
        lines.push('📤 分享会话');
        lines.push('');
        lines.push(`格式: ${options.format || 'md'}`);
        lines.push(`包含元数据: ${options.includeMetadata ? '是' : '否'}`);
        lines.push(`可见性: ${options.public ? '公开' : '私密'}`);
        lines.push('');
        lines.push('💡 提示: 分享当前会话历史');

        return lines.join('\n');
      }

      case 'result': {
        lines.push('📤 分享结果');
        lines.push('');
        lines.push('💡 提示: 分享命令执行结果');

        return lines.join('\n');
      }

      case 'export': {
        lines.push('📥 导出内容');
        lines.push('');
        lines.push(`支持格式:`);
        lines.push('  --json  JSON格式');
        lines.push('  --md    Markdown格式');
        lines.push('  --html  HTML格式');
        lines.push('');
        lines.push('示例:');
        lines.push('  /share export --json');
        lines.push('  /share export --md --no-meta');

        return lines.join('\n');
      }

      default: {
        return `📖 share 用法:
  /share code      - 分享代码片段
  /share session   - 分享当前会话
  /share result    - 分享命令结果
  /share export    - 导出内容

导出格式选项:
  --json, -j       JSON格式
  --md, -m         Markdown格式
  --html           HTML格式
  --no-meta        不包含元数据
  --public         公开分享

示例:
  /share export --json
  /share session --md --public`;
      }
    }
  },
};

export default shareCommand;
