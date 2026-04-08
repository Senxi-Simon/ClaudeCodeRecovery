/**
 * init 命令测试
 */

import { describe, it, expect } from 'bun:test';
import initCommand from '../../../src/simple-commands/init-command.js';

describe('/init 命令', () => {
  describe('命令属性', () => {
    it('应该有正确的名称', () => {
      expect(initCommand.name).toBe('init');
    });

    it('应该有正确的描述', () => {
      expect(initCommand.description).toBeDefined();
      expect(initCommand.description.length).toBeGreaterThan(0);
    });

    it('应该有别名', () => {
      expect(initCommand.aliases).toContain('initialize');
    });

    it('应该是 text 类型', () => {
      expect(initCommand.type).toBe('text');
    });
  });

  describe('execute', () => {
    it('应该返回成功消息', async () => {
      const result = await initCommand.execute('');
      expect(result).toContain('初始化完成');
    });

    it('应该识别 --skills 参数', async () => {
      const result = await initCommand.execute('--skills');
      expect(result).toContain('技能');
    });

    it('应该识别 --hooks 参数', async () => {
      const result = await initCommand.execute('--hooks');
      expect(result).toContain('Git钩子');
    });
  });
});
