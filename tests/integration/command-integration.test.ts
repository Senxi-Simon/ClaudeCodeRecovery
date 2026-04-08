/**
 * 命令链式执行集成测试
 */

import { describe, it, expect, beforeAll } from 'bun:test';
import { initializeCommands, runCommand, getCommandStats } from '../../src/simple-commands/execute-command.js';

describe('命令系统集成测试', () => {
  beforeAll(() => {
    initializeCommands();
  });

  describe('命令注册', () => {
    it('应该正确注册所有命令', () => {
      const stats = getCommandStats();
      expect(stats.total).toBeGreaterThan(50);
    });

    it('应该有 text 和 react 两种类型的命令', () => {
      const stats = getCommandStats();
      expect(stats.text).toBeGreaterThan(0);
      expect(stats.react).toBeGreaterThan(0);
    });
  });

  describe('命令执行', () => {
    it('应该正确执行 version 命令', async () => {
      const result = await runCommand('version');
      expect(result.output).toContain('Claude');
    });

    it('应该正确执行 help 命令', async () => {
      const result = await runCommand('help');
      expect(result.output).toContain('可用命令');
    });

    it('应该正确执行 status 命令', async () => {
      const result = await runCommand('status');
      expect(result.output).toBeDefined();
    });

    it('应该正确执行 init 命令', async () => {
      const result = await runCommand('init');
      expect(result.output).toContain('初始化完成');
    });

    it('应该正确执行 context 命令', async () => {
      const result = await runCommand('context');
      expect(result.output).toContain('项目上下文');
    });

    it('应该正确执行 mcp 命令', async () => {
      const result = await runCommand('mcp');
      expect(result.output).toContain('MCP服务器');
    });

    it('应该正确执行 logout 命令', async () => {
      const result = await runCommand('logout');
      expect(result.output).toContain('未登录');
    });

    it('未知命令应该返回错误', async () => {
      const result = await runCommand('unknown-cmd-xyz');
      expect(result.output).toContain('未知命令');
    });

    it('空命令应该返回提示', async () => {
      const result = await runCommand('');
      expect(result.output).toContain('请输入命令');
    });
  });

  describe('命令别名', () => {
    it('v 应该等于 version', async () => {
      const result = await runCommand('v');
      expect(result.output).toContain('Claude');
    });

    it('br 应该等于 branch', async () => {
      const result = await runCommand('br');
      expect(result.output).toContain('Git');
    });
  });
});
