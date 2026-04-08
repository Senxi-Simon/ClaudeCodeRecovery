/**
 * uptime 命令
 * 显示系统运行时间
 */

import type { TextCommand } from './types.js';

const uptimeCommand: TextCommand = {
  name: 'uptime',
  description: '显示系统运行时间',
  aliases: ['up', 'runtime'],
  type: 'text',
  execute: async () => {
    const uptime = process.uptime();
    const days = Math.floor(uptime / 86400);
    const hours = Math.floor((uptime % 86400) / 3600);
    const minutes = Math.floor((uptime % 3600) / 60);
    const seconds = Math.floor(uptime % 60);

    const now = new Date();
    const startTime = new Date(now.getTime() - uptime * 1000);

    let output = `
⏰ 系统运行时间
═══════════════════════════════════════════════════════════════

  运行时间: `;

    if (days > 0) output += `${days}天 `;
    if (hours > 0 || days > 0) output += `${hours}小时 `;
    output += `${minutes}分钟 ${seconds}秒`;

    output += `

  启动时间: ${startTime.toLocaleString('zh-CN')}
  当前时间: ${now.toLocaleString('zh-CN')}

═══════════════════════════════════════════════════════════════`;

    return output;
  }
};

export default uptimeCommand;
