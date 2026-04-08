/**
 * 快捷键设置命令
 * /keybindings [list|set|reset|export] [key] [action]
 */

import type { TextCommand } from './types.js';

interface KeyBinding {
  key: string;
  action: string;
  description: string;
  category: 'navigation' | 'editing' | 'command' | 'custom';
}

const defaultBindings: KeyBinding[] = [
  { key: 'Ctrl+C', action: 'cancel', description: '取消当前操作', category: 'command' },
  { key: 'Ctrl+G', action: 'submit', description: '提交输入', category: 'command' },
  { key: 'Ctrl+L', action: 'clear', description: '清屏', category: 'command' },
  { key: '↑', action: 'history-up', description: '上一个命令', category: 'navigation' },
  { key: '↓', action: 'history-down', description: '下一个命令', category: 'navigation' },
  { key: '←', action: 'cursor-left', description: '光标左移', category: 'navigation' },
  { key: '→', action: 'cursor-right', description: '光标右移', category: 'navigation' },
  { key: 'Ctrl+A', action: 'cursor-home', description: '光标移到行首', category: 'editing' },
  { key: 'Ctrl+E', action: 'cursor-end', description: '光标移到行尾', category: 'editing' },
  { key: 'Tab', action: 'autocomplete', description: '自动补全', category: 'editing' },
  { key: 'Esc', action: 'cancel', description: '取消/退出', category: 'command' },
];

const customBindings: Map<string, KeyBinding> = new Map();

const keybindingsCommand: TextCommand = {
  name: 'keybindings',
  description: '快捷键设置',
  aliases: ['keys', 'shortcuts', 'kb'],
  type: 'text',
  execute: async (args: string) => {
    const parts = args.trim().split(/\s+/);
    const action = parts[0]?.toLowerCase() || 'list';
    const key = parts[1]?.toUpperCase();
    const cmdAction = parts.slice(2).join(' ');

    switch (action) {
      case 'list':
      case 'ls': {
        const lines: string[] = [];
        lines.push('⌨️  快捷键列表:');
        lines.push('');

        const categories = ['navigation', 'editing', 'command', 'custom'] as const;

        for (const cat of categories) {
          const bindings = [
            ...defaultBindings.filter(b => b.category === cat),
            ...Array.from(customBindings.values()).filter(b => b.category === cat),
          ];

          if (bindings.length === 0) continue;

          const catName = cat === 'navigation' ? '📍 导航' :
                         cat === 'editing' ? '✏️  编辑' :
                         cat === 'command' ? '⚡ 命令' : '🔧 自定义';

          lines.push(`${catName}:`);

          for (const binding of bindings) {
            const marker = binding.category === 'custom' ? '*' : ' ';
            lines.push(`  ${marker}${binding.key.padEnd(12)} ${binding.action.padEnd(20)} ${binding.description}`);
          }

          lines.push('');
        }

        lines.push('(* 表示自定义快捷键)');

        return lines.join('\n');
      }

      case 'set': {
        if (!key || !cmdAction) {
          return `❌ 请提供快捷键和对应的操作: /keybindings set <key> <action>

示例:
  /keybindings set Ctrl+S save
  /keybindings set Ctrl+R reload`;
        }

        // 检查快捷键是否已被占用
        const existing = [...defaultBindings, ...Array.from(customBindings.values())]
          .find(b => b.key === key);

        if (existing && existing.category !== 'custom') {
          return `⚠️  快捷键 ${key} 已被占用: ${existing.action}
   描述: ${existing.description}
   使用 /keybindings reset ${key} 重置后再试`;
        }

        const newBinding: KeyBinding = {
          key,
          action: cmdAction,
          description: `自定义: ${cmdAction}`,
          category: 'custom',
        };

        customBindings.set(key, newBinding);

        return `✅ 快捷键已设置:
   ${key} → ${cmdAction}`;
      }

      case 'reset': {
        if (!key) {
          // 重置所有自定义
          const count = customBindings.size;
          customBindings.clear();
          return `✅ 已重置 ${count} 个自定义快捷键`;
        }

        const binding = customBindings.get(key.toUpperCase());
        if (!binding) {
          return `❌ 快捷键 ${key} 不是自定义快捷键`;
        }

        customBindings.delete(key.toUpperCase());

        return `✅ 快捷键 ${key} 已重置`;
      }

      case 'export': {
        const allBindings = [
          ...defaultBindings,
          ...Array.from(customBindings.values()),
        ];

        const lines: string[] = [];
        lines.push('# Claude Code 快捷键配置');
        lines.push(`# 导出时间: ${new Date().toISOString()}`);
        lines.push('');

        for (const binding of allBindings) {
          lines.push(`${binding.key}\t${binding.action}\t${binding.description}`);
        }

        return lines.join('\n');
      }

      case 'search': {
        if (!key) {
          return '❌ 请提供要搜索的快捷键: /keybindings search <key>';
        }

        const found = [...defaultBindings, ...Array.from(customBindings.values())]
          .filter(b => b.key.toLowerCase().includes(key.toLowerCase()) ||
                      b.action.toLowerCase().includes(key.toLowerCase()) ||
                      b.description.toLowerCase().includes(key.toLowerCase()));

        if (found.length === 0) {
          return `❌ 未找到包含 "${key}" 的快捷键`;
        }

        const lines: string[] = [];
        lines.push(`🔍 搜索结果 (${found.length}):`);
        lines.push('');

        for (const binding of found) {
          lines.push(`  ${binding.key.padEnd(12)} ${binding.action.padEnd(20)} ${binding.description}`);
        }

        return lines.join('\n');
      }

      default: {
        return `📖 keybindings 用法:
  /keybindings list              - 列出所有快捷键
  /keybindings set <key> <action> - 设置快捷键
  /keybindings reset [key]       - 重置快捷键
  /keybindings export            - 导出快捷键配置
  /keybindings search <text>     - 搜索快捷键

别名: /kb, /shortcuts

示例:
  /keybindings list
  /keybindings set Ctrl+S save
  /keybindings reset Ctrl+R
  /keybindings search save`;
      }
    }
  },
};

export default keybindingsCommand;
