/**
 * 数据库命令
 * /db [connect|query|tables|status] [options]
 */

import type { TextCommand } from './types.js';

interface DBConnection {
  name: string;
  type: 'postgres' | 'mysql' | 'sqlite' | 'mongodb';
  host: string;
  port: number;
  database: string;
  status: 'connected' | 'disconnected' | 'error';
}

const connections: Map<string, DBConnection> = new Map([
  ['default', {
    name: 'default',
    type: 'sqlite',
    host: 'localhost',
    port: 5432,
    database: './data/app.db',
    status: 'disconnected',
  }],
]);

let currentConnection: string | null = null;

const dbCommand: TextCommand = {
  name: 'db',
  description: '数据库管理',
  aliases: ['database', 'sql'],
  type: 'text',
  execute: async (args: string) => {
    const parts = args.trim().split(/\s+/);
    const action = parts[0]?.toLowerCase() || 'status';
    const target = parts.slice(1).join(' ');

    switch (action) {
      case 'status': {
        const lines: string[] = [];
        lines.push('🗄️  数据库状态:');
        lines.push('');

        if (connections.size === 0) {
          lines.push('  没有已配置的数据库连接');
          return lines.join('\n');
        }

        for (const [name, conn] of connections) {
          const icon = conn.status === 'connected' ? '🟢' :
                       conn.status === 'error' ? '🔴' : '⚪';
          const marker = name === currentConnection ? '► ' : '  ';
          lines.push(`  ${marker}${icon} ${conn.name} (${conn.type})`);
          lines.push(`       ${conn.host}:${conn.port}/${conn.database}`);
        }

        lines.push('');
        if (currentConnection) {
          lines.push(`当前连接: ${currentConnection}`);
        }

        return lines.join('\n');
      }

      case 'connect': {
        if (!target) {
          return `❌ 请指定连接名称: /db connect <name>

可用连接:
${Array.from(connections.keys()).map(n => `  - ${n}`).join('\n')}`;
        }

        const conn = connections.get(target);
        if (!conn) {
          return `❌ 连接 ${target} 不存在`;
        }

        conn.status = 'connected';
        connections.set(target, conn);
        currentConnection = target;

        return `✅ 已连接到 ${conn.name} (${conn.type})`;
      }

      case 'disconnect': {
        if (!target && !currentConnection) {
          return '❌ 没有活动的数据库连接';
        }

        const connName = target || currentConnection!;
        const conn = connections.get(connName);

        if (!conn) {
          return `❌ 连接 ${connName} 不存在`;
        }

        conn.status = 'disconnected';
        connections.set(connName, conn);

        if (currentConnection === connName) {
          currentConnection = null;
        }

        return `⚪ 已断开 ${connName}`;
      }

      case 'query': {
        if (!currentConnection) {
          return '❌ 没有活动的数据库连接\n   使用 /db connect <name> 连接';
        }

        const conn = connections.get(currentConnection!)!;

        if (!target) {
          return `❌ 请提供SQL查询: /db query <sql>

示例:
  /db query "SELECT * FROM users LIMIT 10"`;
        }

        const lines: string[] = [];
        lines.push(`🔍 执行查询 (${conn.name}):`);
        lines.push(`📝 ${target}`);
        lines.push('');
        lines.push('📊 模拟结果:');
        lines.push('');
        lines.push('┌────┬─────────────┬──────────────┐');
        lines.push('│ id │ name       │ email        │');
        lines.push('├────┼─────────────┼──────────────┤');
        lines.push('│ 1  │ Alice      │ alice@...    │');
        lines.push('│ 2  │ Bob        │ bob@...      │');
        lines.push('│ 3  │ Charlie    │ charlie@...  │');
        lines.push('└────┴─────────────┴──────────────┘');
        lines.push('');
        lines.push('💡 实际查询需要数据库驱动支持');

        return lines.join('\n');
      }

      case 'tables': {
        if (!currentConnection) {
          return '❌ 没有活动的数据库连接';
        }

        const lines: string[] = [];
        lines.push(`📋 数据库表 (${currentConnection}):`);
        lines.push('');

        const tables = ['users', 'products', 'orders', 'sessions', 'logs'];
        for (const table of tables) {
          lines.push(`  - ${table}`);
        }

        return lines.join('\n');
      }

      case 'add': {
        if (!target) {
          return `❌ 请提供连接配置: /db add <name> <type> <host> <port> <database>

示例:
  /db add mydb postgres localhost 5432 myapp`;
        }

        const [name, type, host, port, database] = target.split(' ');

        if (!name || !type) {
          return '❌ 请提供完整的连接配置';
        }

        const newConn: DBConnection = {
          name,
          type: type as DBConnection['type'],
          host: host || 'localhost',
          port: parseInt(port) || 5432,
          database: database || 'default',
          status: 'disconnected',
        };

        connections.set(name, newConn);

        return `✅ 数据库连接 ${name} 已添加`;
      }

      case 'remove': {
        if (!target) {
          return '❌ 请指定要删除的连接: /db remove <name>';
        }

        if (!connections.has(target)) {
          return `❌ 连接 ${target} 不存在`;
        }

        if (currentConnection === target) {
          currentConnection = null;
        }

        connections.delete(target);

        return `✅ 连接 ${target} 已删除`;
      }

      default: {
        return `📖 db 用法:
  /db status             - 显示连接状态
  /db connect <name>    - 连接数据库
  /db disconnect [name] - 断开连接
  /db query <sql>       - 执行SQL查询
  /db tables            - 列出数据库表
  /db add <config>      - 添加连接
  /db remove <name>     - 删除连接

别名: /database, /sql`;
      }
    }
  },
};

export default dbCommand;
