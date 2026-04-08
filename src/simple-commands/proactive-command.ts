/**
 * 主动模式命令
 * /proactive [on|off|status|config] [options]
 */

import type { TextCommand } from './types.js';

interface ProactiveSettings {
  enabled: boolean;
  level: 'conservative' | 'moderate' | 'aggressive';
  suggestions: boolean;
  autoComplete: boolean;
  contextAware: boolean;
  predictiveExecution: boolean;
}

const proactiveSettings: ProactiveSettings = {
  enabled: false,
  level: 'moderate',
  suggestions: true,
  autoComplete: true,
  contextAware: true,
  predictiveExecution: false,
};

const proactiveCommand: TextCommand = {
  name: 'proactive',
  description: '主动模式设置',
  aliases: ['pro', 'assistant', 'ai-mode'],
  type: 'text',
  execute: async (args: string) => {
    const parts = args.trim().split(/\s+/);
    const action = parts[0]?.toLowerCase() || 'status';

    switch (action) {
      case 'on': {
        proactiveSettings.enabled = true;
        return `✅ 主动模式已启用

当前级别: ${proactiveSettings.level}
使用 /proactive status 查看详细设置`;
      }

      case 'off': {
        proactiveSettings.enabled = false;
        return '✅ 主动模式已禁用';
      }

      case 'status': {
        const lines: string[] = [];
        lines.push('🤖 主动模式状态:');
        lines.push('');
        lines.push(`总开关: ${proactiveSettings.enabled ? '🟢 启用' : '⚪ 禁用'}`);
        lines.push(`级别: ${proactiveSettings.level}`);
        lines.push('');
        lines.push('功能设置:');

        const features = [
          { name: '智能建议', key: 'suggestions', desc: '根据上下文提供建议' },
          { name: '自动补全', key: 'autoComplete', desc: '自动补全代码和命令' },
          { name: '上下文感知', key: 'contextAware', desc: '理解项目上下文' },
          { name: '预测执行', key: 'predictiveExecution', desc: '预测并准备下一步操作' },
        ];

        for (const feature of features) {
          const enabled = proactiveSettings[feature.key as keyof ProactiveSettings];
          const icon = enabled ? '🟢' : '⚪';
          lines.push(`  ${icon} ${feature.name}`);
          lines.push(`     ${feature.desc}`);
        }

        return lines.join('\n');
      }

      case 'config': {
        if (!parts[1]) {
          return `❌ 请指定配置项: /proactive config <setting> <value>

可用设置:
  level              - 级别 (conservative/moderate/aggressive)
  suggestions        - 智能建议 (on/off)
  autoComplete       - 自动补全 (on/off)
  contextAware       - 上下文感知 (on/off)
  predictiveExecution - 预测执行 (on/off)`;
        }

        const setting = parts[1].toLowerCase();
        const value = parts[2]?.toLowerCase();

        switch (setting) {
          case 'level': {
            if (!value || !['conservative', 'moderate', 'aggressive'].includes(value)) {
              return `❌ 无效级别: ${value}\n   可用: conservative, moderate, aggressive`;
            }
            proactiveSettings.level = value as ProactiveSettings['level'];
            return `✅ 级别已设置为: ${value}`;
          }

          case 'suggestions':
          case 'autocomplete':
          case 'contextaware':
          case 'predictiveexecution': {
            const key = setting === 'autocomplete' ? 'autoComplete' :
                       setting === 'contextaware' ? 'contextAware' :
                       setting === 'predictiveexecution' ? 'predictiveExecution' : setting;

            const boolValue = value === 'on' || value === 'true' || value === '1';
            (proactiveSettings as any)[key] = boolValue;
            return `✅ ${setting} 已${boolValue ? '启用' : '禁用'}`;
          }

          default:
            return `❌ 未知设置: ${setting}`;
        }
      }

      case 'level': {
        const level = parts[1]?.toLowerCase();

        if (!level || !['conservative', 'moderate', 'aggressive'].includes(level)) {
          return `❌ 无效级别: ${level}\n   可用: conservative, moderate, aggressive

说明:
  conservative - 仅在明确需要时提供帮助
  moderate     - 适度主动，建议相关操作
  aggressive   - 积极主动，预测需求`;
        }

        proactiveSettings.level = level as ProactiveSettings['level'];

        return `✅ 主动模式级别已设置为: ${level}`;
      }

      default: {
        return `📖 proactive 用法:
  /proactive on           - 启用主动模式
  /proactive off          - 禁用主动模式
  /proactive status       - 显示当前状态
  /proactive level <lvl> - 设置级别
  /proactive config <k> <v> - 配置功能

级别:
  conservative - 保守，仅在需要时提供帮助
  moderate     - 适度，主动建议相关操作
  aggressive   - 积极，预测并主动执行

别名: /pro, /assistant`;
      }
    }
  },
};

export default proactiveCommand;
