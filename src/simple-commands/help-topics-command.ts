/**
 * help 命令的子命令 - topics
 * 显示帮助主题列表
 */

import type { TextCommand } from './types.js';

const helpTopicsCommand: TextCommand = {
  name: 'topics',
  description: '显示所有帮助主题',
  aliases: ['topic'],
  type: 'text',
  execute: async () => {
    return `
📚 可用的帮助主题
═══════════════════════════════════════════════════════════════

  🎯 入门指南
     getting-started  - 如何开始使用
     first-steps     - 第一步教程
     examples        - 使用示例

  📦 命令参考
     commands        - 所有命令列表
     builtins        - 内置命令说明
     shortcuts       - 快捷键

  ⚙️ 配置指南
     config          - 配置管理
     themes          - 主题设置
     keybindings     - 快捷键配置

  🔧 高级功能
     plugins         - 插件系统
     skills          - 技能系统
     api             - API集成

  🐛 问题排查
     troubleshooting - 常见问题
     errors         - 错误代码
     logs           - 日志查看

═══════════════════════════════════════════════════════════════

使用 /help <主题名> 查看详细帮助
`;
  }
};

export default helpTopicsCommand;
