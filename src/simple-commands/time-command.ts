/**
 * 时间命令
 * 显示当前日期和时间
 */

import type { TextCommand } from './types.js';

const timeCommand: TextCommand = {
  name: 'time',
  description: '显示当前日期和时间',
  aliases: ['date', 'now'],
  type: 'text',
  execute: async (args: string) => {
    const now = new Date();

    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      timeZoneName: 'short'
    };

    const formatted = now.toLocaleString('zh-CN', options);
    const timestamp = now.getTime();
    const utc = now.toUTCString();

    return `
╭──────────────────────────────────────╮
│         🕐 当前时间                    │
╰──────────────────────────────────────╯
  本地时间: ${formatted}

  时间戳: ${timestamp}
  UTC: ${utc}
  Unix时间: ${Math.floor(timestamp / 1000)}
╰──────────────────────────────────────╯`;
  }
};

export default timeCommand;
