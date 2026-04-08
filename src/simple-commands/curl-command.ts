/**
 * HTTP请求命令
 * /curl <url> [选项]
 */

import type { TextCommand } from './types.js';

interface CurlOptions {
  url: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  headers: Record<string, string>;
  data?: string;
  timeout: number;
}

function parseCurlArgs(args: string): CurlOptions {
  const parts = args.trim().split(/\s+/);

  const options: CurlOptions = {
    url: '',
    method: 'GET',
    headers: {},
    timeout: 30,
  };

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];

    if (!part.startsWith('-')) {
      if (!options.url) {
        options.url = part;
      }
    } else if (part === '-X' || part === '--method') {
      options.method = (parts[i + 1]?.toUpperCase() as any) || 'GET';
      i++;
    } else if (part === '-H' || part === '--header') {
      const header = parts[i + 1];
      if (header) {
        const [key, ...valueParts] = header.split(':');
        options.headers[key.trim()] = valueParts.join(':').trim();
        i++;
      }
    } else if (part === '-d' || part === '--data') {
      options.data = parts[i + 1];
      options.method = 'POST';
      i++;
    } else if (part === '--timeout') {
      options.timeout = parseInt(parts[i + 1], 10) || 30;
      i++;
    }
  }

  return options;
}

const curlCommand: TextCommand = {
  name: 'curl',
  description: 'HTTP请求',
  aliases: ['http', 'wget', 'fetch'],
  type: 'text',
  execute: async (args: string) => {
    const options = parseCurlArgs(args);

    if (!options.url) {
      return `📖 curl 用法:
  /curl <url> [选项]

选项:
  -X, --method <method>  - HTTP方法 (GET/POST/PUT/DELETE)
  -H, --header <header>   - 添加请求头
  -d, --data <data>       - POST数据
  --timeout <seconds>     - 超时时间

示例:
  /curl https://api.github.com
  /curl https://httpbin.org/post -X POST -d "name=test"
  /curl https://httpbin.org/headers -H "Authorization: Bearer token"`;
    }

    const lines: string[] = [];
    lines.push(`🌐 HTTP ${options.method} ${options.url}`);
    lines.push('');

    if (Object.keys(options.headers).length > 0) {
      lines.push('📋 请求头:');
      for (const [key, value] of Object.entries(options.headers)) {
        lines.push(`  ${key}: ${value}`);
      }
      lines.push('');
    }

    if (options.data) {
      lines.push(`📤 请求数据:`);
      lines.push(`  ${options.data}`);
      lines.push('');
    }

    // 模拟响应
    lines.push('📥 模拟响应:');
    lines.push('');
    lines.push('HTTP/1.1 200 OK');
    lines.push('Content-Type: application/json');
    lines.push('');
    lines.push('{');
    lines.push('  "status": "success",');
    lines.push('  "message": "这是模拟响应数据"');
    lines.push('}');
    lines.push('');
    lines.push('💡 提示: 实际HTTP请求需要网络模块支持');

    return lines.join('\n');
  },
};

export default curlCommand;
