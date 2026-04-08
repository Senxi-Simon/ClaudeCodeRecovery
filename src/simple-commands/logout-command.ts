/**
 * 登出命令
 */

import type { TextCommand } from './types.js';
import { authService } from '../services/authService.js';

const logoutCommand: TextCommand = {
  name: 'logout',
  description: '登出Claude Code',
  aliases: ['signout'],
  type: 'text',
  execute: async (args: string) => {
    if (!authService.isAuthenticated()) {
      return '❌ 当前未登录';
    }

    const state = authService.getState();
    authService.logout();

    let message = '✅ 已成功登出 Claude Code';
    if (state.user) {
      message += `\n再见, ${state.user.name}!`;
    }

    return message;
  },
};

export default logoutCommand;
