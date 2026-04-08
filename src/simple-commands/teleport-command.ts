/**
 * 远程会话切换命令
 * /teleport [list|connect|disconnect|create|delete] [session-id]
 */

import type { TextCommand } from './types.js';

interface RemoteSession {
  id: string;
  name: string;
  host: string;
  port: number;
  status: 'connected' | 'disconnected' | 'connecting';
  lastConnected?: string;
}

const sessions: Map<string, RemoteSession> = new Map([
  ['local', {
    id: 'local',
    name: '本地会话',
    host: 'localhost',
    port: 8080,
    status: 'connected',
    lastConnected: new Date().toISOString(),
  }],
]);

let currentSession: string = 'local';

const teleportCommand: TextCommand = {
  name: 'teleport',
  description: '远程会话切换',
  aliases: ['remote', 'ssh', 'connect'],
  type: 'text',
  execute: async (args: string) => {
    const parts = args.trim().split(/\s+/);
    const action = parts[0]?.toLowerCase() || 'list';
    const sessionId = parts[1]?.toLowerCase();

    switch (action) {
      case 'list':
      case 'ls': {
        const lines: string[] = [];
        lines.push('📡 远程会话列表:');
        lines.push('');

        for (const [id, session] of sessions) {
          const marker = id === currentSession ? '► ' : '  ';
          const statusIcon = session.status === 'connected' ? '🟢' :
                           session.status === 'connecting' ? '🟡' : '⚪';
          lines.push(`  ${marker}${statusIcon} ${session.name}`);
          lines.push(`     ID: ${session.id}`);
          lines.push(`     主机: ${session.host}:${session.port}`);
          if (id === currentSession) {
            lines.push(`     [当前会话]`);
          }
          lines.push('');
        }

        lines.push(`共 ${sessions.size} 个会话`);
        lines.push(`当前: ${currentSession}`);
        return lines.join('\n');
      }

      case 'connect':
      case 'c': {
        if (!sessionId) {
          return '❌ 请指定会话ID: /teleport connect <session-id>';
        }

        const session = sessions.get(sessionId);
        if (!session) {
          return `❌ 会话 ${sessionId} 不存在\n   使用 /teleport list 查看可用会话`;
        }

        if (session.status === 'connected') {
          return `⚠️  会话 ${session.name} 已连接`;
        }

        // 模拟连接过程
        session.status = 'connecting';
        sessions.set(sessionId, session);

        return `🔄 正在连接到 ${session.name} (${session.host}:${session.port})...\n   连接成功！`;
      }

      case 'disconnect':
      case 'd': {
        if (!sessionId) {
          return '❌ 请指定会话ID: /teleport disconnect <session-id>';
        }

        const session = sessions.get(sessionId);
        if (!session) {
          return `❌ 会话 ${sessionId} 不存在`;
        }

        if (session.status === 'disconnected') {
          return `⚠️  会话 ${session.name} 已断开`;
        }

        session.status = 'disconnected';
        sessions.set(sessionId, session);

        return `✅ 已断开会话 ${session.name}`;
      }

      case 'create': {
        if (!sessionId) {
          return `❌ 请指定会话名称: /teleport create <name>

示例:
  /teleport create my-server
  /teleport create dev-machine --host 192.168.1.100 --port 22`;
        }

        const [name, ...rest] = args.trim().split(/\s+/);
        const newSession: RemoteSession = {
          id: sessionId,
          name: name,
          host: 'localhost',
          port: 22,
          status: 'disconnected',
        };

        // 解析可选参数
        for (let i = 0; i < rest.length; i++) {
          if (rest[i] === '--host' && rest[i + 1]) {
            newSession.host = rest[i + 1];
            i++;
          } else if (rest[i] === '--port' && rest[i + 1]) {
            newSession.port = parseInt(rest[i + 1], 10);
            i++;
          }
        }

        if (sessions.has(sessionId)) {
          return `❌ 会话 ${sessionId} 已存在`;
        }

        sessions.set(sessionId, newSession);

        return `✅ 会话 ${name} (${sessionId}) 已创建
   主机: ${newSession.host}:${newSession.port}
   使用 /teleport connect ${sessionId} 连接`;
      }

      case 'delete':
      case 'remove': {
        if (!sessionId) {
          return '❌ 请指定会话ID: /teleport delete <session-id>';
        }

        if (!sessions.has(sessionId)) {
          return `❌ 会话 ${sessionId} 不存在`;
        }

        if (sessionId === currentSession) {
          return `❌ 无法删除当前会话`;
        }

        sessions.delete(sessionId);

        return `✅ 会话 ${sessionId} 已删除`;
      }

      case 'current':
      case 'status': {
        const session = sessions.get(currentSession);
        if (!session) {
          return '❌ 无活动会话';
        }

        const lines: string[] = [];
        lines.push(`📡 当前会话: ${session.name}`);
        lines.push(`ID: ${session.id}`);
        lines.push(`主机: ${session.host}:${session.port}`);
        lines.push(`状态: ${session.status === 'connected' ? '已连接' : '已断开'}`);

        return lines.join('\n');
      }

      default: {
        return `📖 teleport 用法:
  /teleport list              - 列出所有会话
  /teleport connect <id>      - 连接会话
  /teleport disconnect <id>   - 断开会话
  /teleport create <name>     - 创建会话
  /teleport delete <id>       - 删除会话
  /teleport current           - 显示当前会话

别名: /remote, /ssh`;
      }
    }
  },
};

export default teleportCommand;
