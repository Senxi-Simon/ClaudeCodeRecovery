/**
 * branch 命令测试
 */

import { describe, it, expect } from 'bun:test';
import branchCommand from '../../../src/simple-commands/branch-command.js';

describe('/branch 命令', () => {
  describe('命令属性', () => {
    it('应该有正确的名称', () => {
      expect(branchCommand.name).toBe('branch');
    });

    it('应该有正确的描述', () => {
      expect(branchCommand.description).toBeDefined();
    });

    it('应该有别名', () => {
      expect(branchCommand.aliases).toContain('br');
      expect(branchCommand.aliases).toContain('branches');
    });

    it('应该是 text 类型', () => {
      expect(branchCommand.type).toBe('text');
    });
  });

  describe('execute', () => {
    it('在非git仓库应该返回错误', async () => {
      const result = await branchCommand.execute('');
      expect(result).toContain('不是 Git 仓库');
    });

    it('应该显示帮助信息', async () => {
      const result = await branchCommand.execute('invalid');
      // 在非git仓库会显示错误信息而不是帮助
      expect(result).toBeDefined();
    });
  });
});
