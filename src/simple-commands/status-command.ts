/**
 * 状态命令
 * 显示系统状态信息
 */

import type { TextCommand } from './types.js';

const statusCommand: TextCommand = {
  name: 'status',
  description: '显示系统状态信息',
  aliases: ['st', 'stat'],
  type: 'text',
  execute: async (args: string) => {
    const uptime = process.uptime();
    const hours = Math.floor(uptime / 3600);
    const minutes = Math.floor((uptime % 3600) / 60);
    const seconds = Math.floor(uptime % 60);

    const memUsage = process.memoryUsage();
    const memUsed = Math.round(memUsage.heapUsed / 1024 / 1024);
    const memTotal = Math.round(memUsage.heapTotal / 1024 / 1024);

    return `
╔════════════════════════════════════════╗
║       Claude Code 状态面板              ║
╠════════════════════════════════════════╣
║  版本: Claude Code Recovery 2.1.88     ║
║  运行时间: ${hours}h ${minutes}m ${seconds}s                ║
║  内存使用: ${memUsed}MB / ${memTotal}MB               ║
║  节点版本: ${process.version}              ║
║  平台: ${process.platform}                    ║
╚════════════════════════════════════════╝`;
  }
};

export default statusCommand;
