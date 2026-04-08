/**
 * MCP服务
 * 管理MCP服务器和工具
 */

import { createStore } from '../state/store.js';
import { configService } from './configService.js';

export interface MCPServer {
  name: string;
  command: string;
  args: string[];
  env?: Record<string, string>;
  status: 'running' | 'stopped' | 'error';
  lastError?: string;
}

interface MCPState {
  servers: MCPServer[];
  activeServer?: string;
}

const initialState: MCPState = {
  servers: [],
  activeServer: undefined,
};

class MCPService {
  private store = createStore<MCPState>(initialState);

  // 加载配置的MCP服务器
  private loadServers(): void {
    const configuredServers = configService.get('mcpServers') || [];
    const currentState = this.store.getState();

    // 如果已加载且相同则跳过
    if (currentState.servers.length === configuredServers.length) {
      return;
    }

    const servers: MCPServer[] = configuredServers.map(name => ({
      name,
      command: `npx`,
      args: ['-y', `@modelcontextprotocol/server-${name}`],
      status: 'stopped' as const,
    }));

    this.store.setState({ servers });
  }

  // 列出所有服务器
  listServers(): MCPServer[] {
    this.loadServers();
    return this.store.getState().servers;
  }

  // 获取服务器状态
  getServer(name: string): MCPServer | undefined {
    this.loadServers();
    return this.store.getState().servers.find(s => s.name === name);
  }

  // 添加服务器
  async addServer(name: string): Promise<{ success: boolean; message: string }> {
    try {
      // 验证服务器名称
      const currentServers = configService.get('mcpServers') || [];
      if (currentServers.includes(name)) {
        return { success: false, message: `服务器 ${name} 已存在` };
      }

      // 更新配置
      configService.set('mcpServers', [...currentServers, name]);

      // 更新状态
      const newServer: MCPServer = {
        name,
        command: 'npx',
        args: ['-y', `@modelcontextprotocol/server-${name}`],
        status: 'stopped',
      };

      this.store.setState(prev => ({
        servers: [...prev.servers, newServer],
      }));

      return { success: true, message: `MCP服务器 ${name} 添加成功` };
    } catch (error) {
      return { success: false, message: `添加服务器失败: ${error}` };
    }
  }

  // 移除服务器
  async removeServer(name: string): Promise<{ success: boolean; message: string }> {
    try {
      const currentServers = configService.get('mcpServers') || [];
      const filtered = currentServers.filter(s => s !== name);

      if (filtered.length === currentServers.length) {
        return { success: false, message: `服务器 ${name} 不存在` };
      }

      // 更新配置
      configService.set('mcpServers', filtered);

      // 更新状态
      this.store.setState(prev => ({
        servers: prev.servers.filter(s => s.name !== name),
        activeServer: prev.activeServer === name ? undefined : prev.activeServer,
      }));

      return { success: true, message: `MCP服务器 ${name} 已移除` };
    } catch (error) {
      return { success: false, message: `移除服务器失败: ${error}` };
    }
  }

  // 启动服务器
  async startServer(name: string): Promise<{ success: boolean; message: string }> {
    const server = this.getServer(name);
    if (!server) {
      return { success: false, message: `服务器 ${name} 不存在` };
    }

    // 更新状态为运行中
    this.store.setState(prev => ({
      servers: prev.servers.map(s =>
        s.name === name ? { ...s, status: 'running' as const } : s
      ),
      activeServer: name,
    }));

    return { success: true, message: `MCP服务器 ${name} 启动中...` };
  }

  // 停止服务器
  async stopServer(name: string): Promise<{ success: boolean; message: string }> {
    const server = this.getServer(name);
    if (!server) {
      return { success: false, message: `服务器 ${name} 不存在` };
    }

    this.store.setState(prev => ({
      servers: prev.servers.map(s =>
        s.name === name ? { ...s, status: 'stopped' as const } : s
      ),
      activeServer: prev.activeServer === name ? undefined : prev.activeServer,
    }));

    return { success: true, message: `MCP服务器 ${name} 已停止` };
  }

  // 获取活动服务器
  getActiveServer(): string | undefined {
    return this.store.getState().activeServer;
  }

  // 列出可用服务器（从npm）
  async listAvailableServers(): Promise<string[]> {
    // 常见MCP服务器列表
    return [
      'filesystem',
      'git',
      'github',
      'slack',
      'postgres',
      'sqlite',
      's3',
      'google-gemini',
      'aws-kb-retrieval',
      'puppeteer',
    ];
  }
}

export const mcpService = new MCPService();
export default mcpService;
