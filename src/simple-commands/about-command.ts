import type { TextCommand } from './types.js';

const about: TextCommand = {
  name: 'about',
  type: 'text',
  description: '显示关于信息',
  aliases: ['a', 'info'],
  execute: (args) => {
    return `
Claude Code Recovery 2.1.88 (测试版本)
====================================

这是 Claude Code CLI 的还原项目，旨在完整还原
Claude Code 2.1.88 的功能和特性。

项目信息:
- 版本: 2.1.88
- 状态: 核心架构还原中 (60%)
- 开发日期: 2026年4月开始
- 技术栈: React + Ink + Bun

功能特性:
- 命令系统 (已实现 6 个基础命令)
- 终端 UI 框架 (Ink)
- AI 助手集成
- MCP 协议支持 (计划中)
- 插件系统 (计划中)
- 技能系统 (计划中)

更多信息请使用 /help 命令。
`;
  }
};

export default about;
