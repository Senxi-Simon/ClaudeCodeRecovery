/**
 * 配置服务测试
 */

import { describe, it, expect, beforeEach } from 'bun:test';
import { configService } from '../../../src/services/configService.js';

describe('ConfigService', () => {
  beforeEach(() => {
    // 重置配置
    configService.reset();
  });

  describe('get/set', () => {
    it('应该设置和获取主题配置', () => {
      configService.set('theme', 'dark');
      expect(configService.get('theme')).toBe('dark');
    });

    it('应该设置和获取语言配置', () => {
      configService.set('language', 'zh-CN');
      expect(configService.get('language')).toBe('zh-CN');
    });

    it('应该设置和获取模型配置', () => {
      configService.set('model', 'claude-opus-4-6');
      expect(configService.get('model')).toBe('claude-opus-4-6');
    });

    it('应该获取所有配置', () => {
      configService.set('theme', 'light');
      configService.set('model', 'claude-haiku-4-5');

      const all = configService.getAll();
      expect(all.theme).toBe('light');
      expect(all.model).toBe('claude-haiku-4-5');
    });
  });

  describe('默认值', () => {
    it('应该有正确的默认值', () => {
      expect(configService.getWithDefault('theme')).toBe('dark');
      expect(configService.getWithDefault('language')).toBe('zh-CN');
      expect(configService.getWithDefault('model')).toBe('claude-sonnet-4-6');
    });
  });

  describe('has', () => {
    it('设置后应该检测到配置存在', () => {
      configService.set('theme', 'dark');
      expect(configService.has('theme')).toBe(true);
    });
  });
});
