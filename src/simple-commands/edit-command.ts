/**
 * 简单编辑命令
 * /edit <file> --set <line> <content> | --append <content> | --delete <line>
 */

import type { TextCommand } from './types.js';
import { promises as fs } from 'fs';
import path from 'path';

interface EditOptions {
  file: string;
  action: 'set' | 'append' | 'delete' | 'insert';
  line?: number;
  content?: string;
}

function parseEditArgs(args: string): EditOptions {
  const parts = args.trim().split(/\s+/);

  const options: EditOptions = {
    file: '',
    action: 'append',
  };

  let i = 0;
  while (i < parts.length) {
    const part = parts[i];

    if (!part.startsWith('--')) {
      if (!options.file) {
        options.file = part;
      } else if (!options.content) {
        options.content = part;
      }
    } else if (part === '--set') {
      options.action = 'set';
      options.line = parseInt(parts[i + 1], 10);
      i++;
      if (parts[i + 1]) {
        options.content = parts[i + 1];
        i++;
      }
    } else if (part === '--append') {
      options.action = 'append';
    } else if (part === '--delete') {
      options.action = 'delete';
      options.line = parseInt(parts[i + 1], 10);
      i++;
    } else if (part === '--insert') {
      options.action = 'insert';
      options.line = parseInt(parts[i + 1], 10);
      i++;
      if (parts[i + 1]) {
        options.content = parts.slice(i + 1).join(' ');
        i = parts.length;
      }
    }

    i++;
  }

  return options;
}

const editCommand: TextCommand = {
  name: 'edit',
  description: '简单文件编辑',
  aliases: ['ed'],
  type: 'text',
  execute: async (args: string) => {
    const options = parseEditArgs(args);

    if (!options.file) {
      return `📖 edit 用法:
  /edit <file> --set <line> <content>  - 设置指定行内容
  /edit <file> --append <content>      - 追加到文件末尾
  /edit <file> --delete <line>          - 删除指定行
  /edit <file> --insert <line> <content> - 在指定行前插入

示例:
  /edit test.txt --append "Hello World"
  /edit config.json --set 5 "new content"
  /edit readme.md --delete 10

⚠️  注意: 这是一个简单的占位实现，实际编辑请使用专业编辑器`;
    }

    try {
      const filePath = path.resolve(options.file);
      let content = '';

      try {
        content = await fs.readFile(filePath, 'utf-8');
      } catch {
        // 文件不存在，将创建新文件
        content = '';
      }

      const lines = content.split('\n');

      switch (options.action) {
        case 'set': {
          if (!options.line || options.content === undefined) {
            return '❌ 请指定行号和内容: /edit <file> --set <line> <content>';
          }
          if (options.line < 1 || options.line > lines.length) {
            return `❌ 行号超出范围 (1-${lines.length})`;
          }
          lines[options.line - 1] = options.content;
          await fs.writeFile(filePath, lines.join('\n'), 'utf-8');
          return `✅ 第 ${options.line} 行已设置为: ${options.content}`;
        }

        case 'append': {
          const newContent = options.content || '';
          const newLines = newContent.split('\n');
          lines.push(...newLines);
          await fs.writeFile(filePath, lines.join('\n'), 'utf-8');
          return `✅ 已追加 ${newLines.length} 行到文件`;
        }

        case 'delete': {
          if (!options.line) {
            return '❌ 请指定行号: /edit <file> --delete <line>';
          }
          if (options.line < 1 || options.line > lines.length) {
            return `❌ 行号超出范围 (1-${lines.length})`;
          }
          lines.splice(options.line - 1, 1);
          await fs.writeFile(filePath, lines.join('\n'), 'utf-8');
          return `✅ 已删除第 ${options.line} 行`;
        }

        case 'insert': {
          if (!options.line || !options.content) {
            return '❌ 请指定行号和内容: /edit <file> --insert <line> <content>';
          }
          if (options.line < 1 || options.line > lines.length + 1) {
            return `❌ 行号超出范围 (1-${lines.length + 1})`;
          }
          lines.splice(options.line - 1, 0, options.content);
          await fs.writeFile(filePath, lines.join('\n'), 'utf-8');
          return `✅ 已在第 ${options.line} 行前插入: ${options.content}`;
        }

        default:
          return '❌ 无效操作';
      }
    } catch (error) {
      return `❌ 编辑失败: ${error}`;
    }
  },
};

export default editCommand;
