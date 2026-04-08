/**
 * 简化版version命令
 */

import type { TextCommand } from './types.js';

const version: TextCommand = {
  name: 'version',
  description: '显示版本信息',
  type: 'text',
  aliases: ['v', 'ver'],
  execute: async (args) => {
    return 'Claude Code Recovery 2.1.88 (测试版本)';
  },
};

export default version;
