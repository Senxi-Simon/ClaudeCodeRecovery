/**
 * 测试助手
 * 提供测试工具函数
 */

import { configService } from '../../src/services/configService.js';

export function resetConfig(): void {
  configService.reset();
}

export function setupTestEnvironment(): void {
  // 设置测试环境变量
  process.env.NODE_ENV = 'test';
}

export function cleanupTestEnvironment(): void {
  // 清理测试环境
  resetConfig();
}
