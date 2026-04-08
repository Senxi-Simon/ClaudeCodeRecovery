/**
 * cat 命令
 * 显示文件内容
 */

import type { TextCommand } from './types.js';

const catCommand: TextCommand = {
  name: 'cat',
  description: '显示文件内容',
  aliases: ['type', 'read'],
  type: 'text',
  execute: async (args: string) => {
    const lines = args.trim();
    const num = lines ? parseInt(lines, 10) : 0;

    if (!args.trim()) {
      return `\n❌ 用法: cat <文件名> 或 cat <行数>\n`;
    }

    // 模拟文件内容
    const mockFiles: Record<string, string[]> = {
      'package.json': [
        '{',
        '  "name": "claude-code-recovery",',
        '  "version": "2.1.88",',
        '  "description": "Claude Code CLI Recovery Project",',
        '  "scripts": {',
        '    "test": "bun run src/simple-commands/test-suite.tsx"',
        '  }',
        '}'
      ],
      'README.md': [
        '# Claude Code Recovery',
        '',
        'Claude Code 2.1.88 CLI还原项目',
        '',
        '## 安装',
        'bun install',
        '',
        '## 运行',
        'bun run dev'
      ]
    };

    const fileName = isNaN(num) ? args.trim() : null;
    const content = fileName ? mockFiles[fileName] : null;

    if (!fileName || !content) {
      // 显示行号示例
      const allLines = [
        '// 这是第一行代码',
        '// 这是第二行代码',
        '// 这是第三行代码',
        '// 这是第四行代码',
        '// 这是第五行代码',
        '// 这是第六行代码',
        '// 这是第七行代码',
        '// 这是第八行代码',
        '// 这是第九行代码',
        '// 这是第十行代码'
      ];

      const displayLines = isNaN(num) ? allLines : allLines.slice(0, num);

      let output = `\n📄 文件内容`;
      if (!isNaN(num)) output += ` (前${num}行)`;
      output += `\n${'═'.repeat(60)}\n`;

      displayLines.forEach((line, i) => {
        const lineNum = String(i + 1).padStart(3, ' ');
        output += `${lineNum} │ ${line}\n`;
      });

      output += `${'═'.repeat(60)}`;
      return output;
    }

    let output = `\n📄 ${fileName}\n${'═'.repeat(60)}\n`;
    content.forEach(line => {
      output += `${line}\n`;
    });
    output += `${'═'.repeat(60)}`;

    return output;
  }
};

export default catCommand;
