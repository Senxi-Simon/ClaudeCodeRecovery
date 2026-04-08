/**
 * 状态栏配置命令
 * /statusline [list|set|reset|preview] [options]
 */

import type { TextCommand } from './types.js';

interface StatusLineItem {
  key: string;
  label: string;
  value: string | (() => string);
  color: string;
  show: boolean;
}

const statusLineItems: Map<string, StatusLineItem> = new Map([
  ['model', {
    key: 'model',
    label: '模型',
    value: 'claude-sonnet-4-6',
    color: 'cyan',
    show: true,
  }],
  ['time', {
    key: 'time',
    label: '时间',
    value: () => new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
    color: 'white',
    show: true,
  }],
  ['branch', {
    key: 'branch',
    label: '分支',
    value: 'main',
    color: 'green',
    show: true,
  }],
  ['git', {
    key: 'git',
    label: 'Git',
    value: '✓',
    color: 'green',
    show: true,
  }],
  ['tokens', {
    key: 'tokens',
    label: 'Token',
    value: '0',
    color: 'yellow',
    show: false,
  }],
  ['memory', {
    key: 'memory',
    label: '内存',
    value: '0MB',
    color: 'blue',
    show: false,
  }],
]);

const statuslineCommand: TextCommand = {
  name: 'statusline',
  description: '状态栏配置',
  aliases: ['statusbar', 'sl', 'bar'],
  type: 'text',
  execute: async (args: string) => {
    const parts = args.trim().split(/\s+/);
    const action = parts[0]?.toLowerCase() || 'list';
    const itemKey = parts[1];
    const value = parts.slice(2).join(' ');

    switch (action) {
      case 'list': {
        const lines: string[] = [];
        lines.push('📊 状态栏项目列表:');
        lines.push('');

        const visible = Array.from(statusLineItems.values()).filter(i => i.show);
        const hidden = Array.from(statusLineItems.values()).filter(i => !i.show);

        lines.push('🟢 显示的项目:');
        for (const item of visible) {
          const currentValue = typeof item.value === 'function' ? item.value() : item.value;
          lines.push(`  ${item.label.padEnd(10)} ${currentValue}`);
        }

        if (hidden.length > 0) {
          lines.push('');
          lines.push('⚪ 隐藏的项目:');
          for (const item of hidden) {
            lines.push(`  ${item.label}`);
          }
        }

        lines.push('');
        lines.push('💡 使用 /statusline show <key> 显示项目');
        lines.push('💡 使用 /statusline hide <key> 隐藏项目');

        return lines.join('\n');
      }

      case 'show': {
        if (!itemKey) {
          return '❌ 请指定项目: /statusline show <key>';
        }

        const item = statusLineItems.get(itemKey);
        if (!item) {
          return `❌ 未知项目: ${itemKey}\n   使用 /statusline list 查看可用项目`;
        }

        item.show = true;

        return `✅ 已显示 ${item.label}`;
      }

      case 'hide': {
        if (!itemKey) {
          return '❌ 请指定项目: /statusline hide <key>';
        }

        const item = statusLineItems.get(itemKey);
        if (!item) {
          return `❌ 未知项目: ${itemKey}`;
        }

        item.show = false;

        return `✅ 已隐藏 ${item.label}`;
      }

      case 'set': {
        if (!itemKey) {
          return '❌ 请指定项目: /statusline set <key> <value>';
        }

        const item = statusLineItems.get(itemKey);
        if (!item) {
          return `❌ 未知项目: ${itemKey}`;
        }

        if (typeof item.value === 'function') {
          return `⚠️  项目 ${item.label} 是动态值，无法手动设置`;
        }

        item.value = value;

        return `✅ ${item.label} 已设置为: ${value}`;
      }

      case 'preview': {
        const lines: string[] = [];
        lines.push('📊 状态栏预览:');
        lines.push('');
        lines.push('┌────────────────────────────────────────────────────────────┐');

        const visibleItems = Array.from(statusLineItems.values()).filter(i => i.show);
        const statusText = visibleItems
          .map(item => {
            const value = typeof item.value === 'function' ? item.value() : item.value;
            return `${item.label}: ${value}`;
          })
          .join(' │ ');

        lines.push(`│ ${statusText.padEnd(62)} │`);
        lines.push('└────────────────────────────────────────────────────────────┘');

        return lines.join('\n');
      }

      case 'reset': {
        for (const item of statusLineItems.values()) {
          item.show = item.key === 'model' || item.key === 'time' || item.key === 'branch';
        }

        return '✅ 状态栏已重置';
      }

      case 'order': {
        const lines: string[] = [];
        lines.push('📋 当前状态栏顺序:');
        lines.push('');

        let order = 1;
        for (const [key, item] of statusLineItems) {
          const marker = item.show ? '🟢' : '⚪';
          lines.push(`  ${order}. ${marker} ${key} (${item.label})`);
          order++;
        }

        return lines.join('\n');
      }

      default: {
        return `📖 statusline 用法:
  /statusline list              - 列出所有项目
  /statusline show <key>       - 显示项目
  /statusline hide <key>       - 隐藏项目
  /statusline set <key> <value> - 设置项目值
  /statusline preview          - 预览状态栏
  /statusline reset            - 重置状态栏
  /statusline order            - 显示当前顺序

别名: /sl, /statusbar, /bar`;
      }
    }
  },
};

export default statuslineCommand;
