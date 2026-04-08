/**
 * MCP服务器管理命令
 * /mcp [list|add|remove|start|stop] [server-name]
 */

import type { TextCommand } from './types.js';
import { mcpService } from '../services/mcpService.js';

const mcpCommand: TextCommand = {
  name: 'mcp',
  description: 'MCP服务器管理',
  aliases: ['mcp-server'],
  type: 'text',
  execute: async (args: string) => {
    const parts = args.trim().split(/\s+/);
    const action = parts[0]?.toLowerCase() || 'list';
    const target = parts.slice(1).join(' ');

    switch (action) {
      case 'list':
      case 'ls': {
        const servers = mcpService.listServers();
        if (servers.length === 0) {
          return `📦 MCP服务器列表为空

使用 /mcp add <name> 添加服务器

可用服务器:
  - filesystem  文件系统访问
  - git         Git操作
  - github      GitHub集成
  - slack       Slack消息
  - postgres    PostgreSQL数据库
  - sqlite      SQLite数据库`;
        }

        const lines = ['📦 MCP服务器列表:', ''];
        for (const server of servers) {
          const statusIcon = server.status === 'running' ? '🟢' : server.status === 'error' ? '🔴' : '⚪️';
          lines.push(`  ${statusIcon} ${server.name}`);
        }
        lines.push('');
        lines.push(`共 ${servers.length} 个服务器`);

        return lines.join('\n');
      }

      case 'add': {
        if (!target) {
          return `❌ 请提供服务器名称: /mcp add <name>

可用服务器:
  - filesystem  文件系统访问
  - git         Git操作
  - github      GitHub集成
  - slack       Slack消息
  - postgres    PostgreSQL数据库`;
        }

        const result = await mcpService.addServer(target);
        return result.success ? `✅ ${result.message}` : `❌ ${result.message}`;
      }

      case 'remove':
      case 'rm':
      case 'delete': {
        if (!target) {
          return '❌ 请提供服务器名称: /mcp remove <name>';
        }

        const result = await mcpService.removeServer(target);
        return result.success ? `✅ ${result.message}` : `❌ ${result.message}`;
      }

      case 'start': {
        if (!target) {
          return '❌ 请提供服务器名称: /mcp start <name>';
        }

        const result = await mcpService.startServer(target);
        return result.success ? `🟢 ${result.message}` : `❌ ${result.message}`;
      }

      case 'stop': {
        if (!target) {
          return '❌ 请提供服务器名称: /mcp stop <name>';
        }

        const result = await mcpService.stopServer(target);
        return result.success ? `⚪️ ${result.message}` : `❌ ${result.message}`;
      }

      case 'info': {
        if (!target) {
          return '❌ 请提供服务器名称: /mcp info <name>';
        }

        const server = mcpService.getServer(target);
        if (!server) {
          return `❌ 服务器 ${target} 不存在`;
        }

        const statusText = server.status === 'running' ? '运行中' : server.status === 'error' ? '错误' : '已停止';
        return `📋 MCP服务器信息:
  名称: ${server.name}
  状态: ${statusText}
  命令: ${server.command}
  参数: ${server.args.join(' ')}`;
      }

      case 'available':
      case 'avail': {
        const available = await mcpService.listAvailableServers();
        return `📦 可用的MCP服务器:
${available.map(s => `  - ${s}`).join('\n')}

使用 /mcp add <name> 添加`;
      }

      default: {
        return `📖 mcp 用法:
  /mcp list              - 列出所有MCP服务器
  /mcp add <name>        - 添加MCP服务器
  /mcp remove <name>     - 移除MCP服务器
  /mcp start <name>      - 启动服务器
  /mcp stop <name>       - 停止服务器
  /mcp info <name>       - 显示服务器信息
  /mcp available         - 列出可用服务器`;
      }
    }
  },
};

export default mcpCommand;
