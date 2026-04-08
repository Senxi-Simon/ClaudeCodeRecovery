/**
 * system 命令
 * 显示系统信息
 */

import type { TextCommand } from './types.js';

const systemCommand: TextCommand = {
  name: 'system',
  description: '显示系统详细信息',
  aliases: ['sys', 'info'],
  type: 'text',
  execute: async () => {
    const os = require('os');

    return `
🖥️  系统信息
═══════════════════════════════════════════════════════════════

  主机名: ${os.hostname()}
  操作系统: ${os.type()} ${os.release()}
  架构: ${os.arch()}
  平台: ${process.platform}

  CPU:
  ───────────────────────────────────────────────────────────
  核心数: ${os.cpus().length}
  型号: ${os.cpus()[0]?.model || 'Unknown'}
  速度: ${os.cpus()[0]?.speed || 'Unknown'} MHz

  内存:
  ───────────────────────────────────────────────────────────
  总计: ${(os.totalmem() / 1024 / 1024 / 1024).toFixed(2)} GB
  可用: ${(os.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB
  使用率: ${((1 - os.freemem() / os.totalmem()) * 100).toFixed(1)}%

  运行时:
  ───────────────────────────────────────────────────────────
  Bun版本: ${process.env.BUN_VERSION || '1.3.11'}
  Node版本: ${process.version}
  平台: ${process.platform} ${process.arch}

═══════════════════════════════════════════════════════════════`;
  }
};

export default systemCommand;
