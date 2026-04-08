/**
 * 文件预览命令
 * /preview <file> [--lines] [--offset]
 */

import type { TextCommand } from './types.js';
import { promises as fs } from 'fs';
import path from 'path';

interface PreviewOptions {
  file: string;
  lines: number;
  offset: number;
  syntax: 'auto' | 'ts' | 'js' | 'json' | 'md' | 'txt' | 'html' | 'css';
}

function detectSyntax(filename: string): string {
  const ext = path.extname(filename).toLowerCase();
  const syntaxMap: Record<string, string> = {
    '.ts': 'typescript',
    '.tsx': 'typescript',
    '.js': 'javascript',
    '.jsx': 'javascript',
    '.json': 'json',
    '.md': 'markdown',
    '.html': 'html',
    '.css': 'css',
    '.py': 'python',
    '.rb': 'ruby',
    '.go': 'go',
    '.rs': 'rust',
    '.sh': 'bash',
    '.yaml': 'yaml',
    '.yml': 'yaml',
    '.xml': 'xml',
    '.sql': 'sql',
  };
  return syntaxMap[ext] || 'text';
}

function parsePreviewArgs(args: string): PreviewOptions {
  const parts = args.trim().split(/\s+/);

  const options: PreviewOptions = {
    file: '',
    lines: 50,
    offset: 0,
    syntax: 'auto',
  };

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];

    if (!part.startsWith('--')) {
      options.file = part;
    } else if (part === '--lines' || part === '-n') {
      options.lines = parseInt(parts[i + 1], 10) || 50;
      i++;
    } else if (part === '--offset' || part === '-o') {
      options.offset = parseInt(parts[i + 1], 10) || 0;
      i++;
    } else if (part === '--syntax' || part === '-s') {
      options.syntax = (parts[i + 1] as any) || 'auto';
      i++;
    }
  }

  return options;
}

const previewCommand: TextCommand = {
  name: 'preview',
  description: '文件预览',
  aliases: ['view', 'head', 'less'],
  type: 'text',
  execute: async (args: string) => {
    const options = parsePreviewArgs(args);

    if (!options.file) {
      return `📖 preview 用法:
  /preview <file> [选项]

选项:
  --lines, -n <n>    - 显示行数 (默认50)
  --offset, -o <n>    - 从第n行开始
  --syntax, -s <t>   - 语法类型 (auto/ts/js/json/md/txt)

示例:
  /preview src/index.ts
  /preview README.md --lines 100
  /preview config.json --offset 10`;
    }

    try {
      const filePath = path.resolve(options.file);
      const content = await fs.readFile(filePath, 'utf-8');
      const allLines = content.split('\n');
      const totalLines = allLines.length;

      const syntax = options.syntax === 'auto' ? detectSyntax(options.file) : options.syntax;
      const start = options.offset;
      const end = Math.min(start + options.lines, totalLines);
      const displayedLines = allLines.slice(start, end);

      const lines: string[] = [];
      lines.push(`📄 文件: ${options.file}`);
      lines.push(`🔢 语法: ${syntax}`);
      lines.push(`📊 行数: ${totalLines} 行`);
      lines.push(`👁️  显示: ${start + 1}-${end} 行`);
      lines.push('');
      lines.push('┌────────────────────────────────────────────────────────────┐');

      for (let i = start; i < end; i++) {
        const lineNum = String(i + 1).padStart(4);
        const line = displayedLines[i - start] || '';
        const displayLine = line.length > 60 ? line.slice(0, 60) + '...' : line;
        lines.push(`│ ${lineNum} │ ${displayLine.padEnd(60)} │`);
      }

      lines.push('└────────────────────────────────────────────────────────────┘');

      if (totalLines > end) {
        lines.push('');
        lines.push(`💡 还有 ${totalLines - end} 行... 使用 --offset ${end} 查看更多`);
      }

      return lines.join('\n');
    } catch (error) {
      return `❌ 无法读取文件: ${options.file}\n   ${error}`;
    }
  },
};

export default previewCommand;
