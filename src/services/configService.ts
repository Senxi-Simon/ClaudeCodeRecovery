/**
 * 配置服务
 * 使用 conf 库进行配置持久化存储
 */

import Conf from 'conf';

export interface AppConfig {
  // 主题设置
  theme: 'dark' | 'light' | 'system';
  // 语言设置
  language: 'zh-CN' | 'en-US';
  // API配置
  apiKey?: string;
  apiEndpoint?: string;
  // 模型设置
  model?: string;
  temperature?: number;
  // 路径配置
  projectPath?: string;
  claudeMdPath?: string;
  // 功能开关
  autoUpdate?: boolean;
  verbose?: boolean;
  // MCP配置
  mcpServers?: string[];
  // Git配置
  defaultBranch?: string;
}

const defaults: AppConfig = {
  theme: 'dark',
  language: 'zh-CN',
  apiKey: undefined,
  apiEndpoint: undefined,
  model: 'claude-sonnet-4-6',
  temperature: 0.7,
  projectPath: process.cwd(),
  claudeMdPath: './CLAUDE.md',
  autoUpdate: true,
  verbose: false,
  mcpServers: [],
  defaultBranch: 'main',
};

class ConfigService {
  private config: Conf<AppConfig>;

  constructor() {
    this.config = new Conf<AppConfig>({
      projectName: 'claude-code-recovery',
      defaults,
    });
  }

  get<K extends keyof AppConfig>(key: K): AppConfig[K] | undefined {
    return this.config.get(key);
  }

  set<K extends keyof AppConfig>(key: K, value: AppConfig[K]): void {
    this.config.set(key, value);
  }

  getAll(): AppConfig {
    return this.config.store;
  }

  reset(): void {
    this.config.clear();
  }

  has(key: keyof AppConfig): boolean {
    return this.config.has(key);
  }

  // 获取带默认值的配置
  getWithDefault<K extends keyof AppConfig>(key: K): AppConfig[K] {
    return this.config.get(key) ?? defaults[key];
  }
}

export const configService = new ConfigService();
export default configService;
