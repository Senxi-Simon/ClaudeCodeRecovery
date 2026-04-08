import type { TextCommand } from './types.js';

const session: TextCommand = {
  name: 'session',
  type: 'text',
  description: '会话管理命令',
  aliases: ['s', 'sess'],
  execute: (args) => {
    const [subcommand, ...subargs] = args.split(' ');

    switch (subcommand) {
      case 'list':
      case 'ls':
        return `会话列表:
  - 会话1: 2026-04-06 10:30 (当前)
  - 会话2: 2026-04-05 15:45
  - 会话3: 2026-04-04 09:20
使用: /session list`;

      case 'new':
        return `创建新会话...
会话已创建: session-${Date.now()}`;

      case 'load':
        const sessionId = subargs[0];
        if (!sessionId) {
          return '请指定会话ID: /session load <id>';
        }
        return `加载会话: ${sessionId}`;

      case 'save':
        return '会话已保存';

      case 'delete':
      case 'rm':
        const deleteId = subargs[0];
        if (!deleteId) {
          return '请指定会话ID: /session delete <id>';
        }
        return `会话已删除: ${deleteId}`;

      default:
        return `会话管理命令:
  /session list (ls)     - 列出所有会话
  /session new           - 创建新会话
  /session load <id>    - 加载会话
  /session save          - 保存当前会话
  /session delete (rm) <id> - 删除会话`;
    }
  }
};

export default session;
