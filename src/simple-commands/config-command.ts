/**
 * 简化版config命令
 */

import type { TextCommand } from './types.js';

const config: TextCommand = {
  name: 'config',
  description: '显示配置信息',
  type: 'text',
  aliases: ['c', 'cfg'],
  execute: async (args) => {
    if (args === 'list') {
      return '配置选项:\n  theme - 主题设置\n  language - 语言设置\n  api_key - API密钥\n  model - 默认模型';
    }

    if (args.includes('=') && args.split('=').length === 2) {
      const [key, value] = args.split('=', 2);
      return `设置 ${key} = ${value}`;
    }

    return '使用方法:\n  /config list - 显示所有配置\n  /config key=value - 设置配置项\n  /config key - 显示配置值';
  },
};

export default config;
