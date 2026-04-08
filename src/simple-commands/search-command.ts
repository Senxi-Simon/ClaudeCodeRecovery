/**
 * 高级搜索命令
 * /search <query> [--file] [--dir] [--case] [--regex]
 */

import type { TextCommand } from './types.js';
import { grepCmd } from './grep-command.js';

interface SearchOptions {
  query: string;
  file?: string;
  dir?: string;
  caseSensitive: boolean;
  regex: boolean;
  wholeWord: boolean;
  context: number;
  maxResults: number;
}

function parseSearchArgs(args: string): SearchOptions {
  const parts = args.trim().split(/\s+/);
  const options: SearchOptions = {
    query: '',
    caseSensitive: false,
    regex: false,
    wholeWord: false,
    context: 2,
    maxResults: 50,
  };

  let i = 0;
  while (i < parts.length) {
    const part = parts[i];

    if (part === '--file' || part === '-f') {
      i++;
      options.file = parts[i];
    } else if (part === '--dir' || part === '-d') {
      i++;
      options.dir = parts[i];
    } else if (part === '--case' || part === '-c') {
      options.caseSensitive = true;
    } else if (part === '--regex' || part === '-r') {
      options.regex = true;
    } else if (part === '--word' || part === '-w') {
      options.wholeWord = true;
    } else if (part === '--context' || part === '-C') {
      i++;
      options.context = parseInt(parts[i] || '2', 10);
    } else if (part === '--max' || part === '-m') {
      i++;
      options.maxResults = parseInt(parts[i] || '50', 10);
    } else if (!part.startsWith('-')) {
      options.query = part;
    }

    i++;
  }

  return options;
}

const searchCommand: TextCommand = {
  name: 'search',
  description: '高级文件搜索',
  aliases: ['grep', 'find', 's'],
  type: 'text',
  execute: async (args: string) => {
    const options = parseSearchArgs(args);

    if (!options.query) {
      return `📖 search 用法:
  /search <关键词> [选项]

选项:
  --file, -f <pattern>   文件名匹配模式
  --dir, -d <目录>       搜索目录
  --case, -c             区分大小写
  --regex, -r            使用正则表达式
  --word, -w             全词匹配
  --context, -C <n>      显示前后n行上下文
  --max, -m <n>          最大结果数

示例:
  /search function --file "*.ts"
  /search "TODO" --dir src --context 3
  /search "^export" --regex --case`;
    }

    // 格式化搜索结果
    const results: string[] = [];
    results.push(`🔍 搜索: "${options.query}"`);
    results.push('');

    if (options.file) {
      results.push(`📁 文件模式: ${options.file}`);
    }
    if (options.dir) {
      results.push(`📂 目录: ${options.dir}`);
    }

    const flags: string[] = [];
    if (options.caseSensitive) flags.push('区分大小写');
    if (options.regex) flags.push('正则表达式');
    if (options.wholeWord) flags.push('全词匹配');

    if (flags.length > 0) {
      results.push(`🔧 选项: ${flags.join(', ')}`);
    }

    results.push('');
    results.push('💡 提示: 此为搜索命令占位实现');
    results.push('   完整实现请参考 /grep 命令');

    return results.join('\n');
  },
};

export default searchCommand;
