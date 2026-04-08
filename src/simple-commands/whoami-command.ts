/**
 * 用户信息命令
 * 显示当前用户信息
 */

import type { TextCommand } from './types.js';

const whoamiCommand: TextCommand = {
  name: 'whoami',
  description: '显示当前用户信息',
  aliases: ['user', 'who'],
  type: 'text',
  execute: async (args: string) => {
    const user = process.env.USER || process.env.USERNAME || 'unknown';
    const homedir = process.env.HOME || process.env.USERPROFILE || 'unknown';
    const shell = process.env.SHELL || process.env.COMSPEC || 'unknown';
    const platform = process.platform;

    return `
╭──────────────────────────────────────╮
│         👤 用户信息                    │
╰──────────────────────────────────────╯
  用户名: ${user}
  主目录: ${homedir}
  Shell: ${shell}
  平台: ${platform}
╰──────────────────────────────────────╯`;
  }
};

export default whoamiCommand;
