/**
 * mcp 命令测试
 */

import { describe, it, expect } from 'bun:test';
import mcpCommand from '../../../src/simple-commands/mcp-command.js';

describe('/mcp 命令', () => {
  describe('命令属性', () => {
    it('应该有正确的名称', () => {
      expect(mcpCommand.name).toBe('mcp');
    });

    it('应该有正确的描述', () => {
      expect(mcpCommand.description).toBeDefined();
    });

    it('应该有别名', () => {
      expect(mcpCommand.aliases).toContain('mcp-server');
    });

    it('应该是 text 类型', () => {
      expect(mcpCommand.type).toBe('text');
    });
  });

  describe('execute', () => {
    it('应该列出可用服务器', async () => {
      const result = await mcpCommand.execute('');
      expect(result).toContain('MCP服务器');
    });

    it('应该显示帮助信息', async () => {
      const result = await mcpCommand.execute('invalid');
      expect(result).toContain('mcp 用法');
    });

    it('应该正确处理 add 操作', async () => {
      const result = await mcpCommand.execute('add filesystem');
      expect(result).toContain('添加成功');
    });

    it('应该正确处理 remove 操作', async () => {
      // 先添加
      await mcpCommand.execute('add filesystem');
      // 再删除
      const result = await mcpCommand.execute('remove filesystem');
      expect(result).toContain('已移除');
    });

    it('应该列出可用服务器', async () => {
      const result = await mcpCommand.execute('available');
      expect(result).toContain('filesystem');
    });
  });
});
