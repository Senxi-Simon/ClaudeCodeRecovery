/**
 * 颜色设置命令
 * /color [list|set|reset|preview] [category] [color]
 */

import type { TextCommand } from './types.js';

interface ColorScheme {
  name: string;
  primary: string;
  secondary: string;
  success: string;
  warning: string;
  error: string;
  info: string;
  background: string;
  foreground: string;
}

const builtInSchemes: Record<string, ColorScheme> = {
  default: {
    name: '默认',
    primary: 'cyan',
    secondary: 'magenta',
    success: 'green',
    warning: 'yellow',
    error: 'red',
    info: 'blue',
    background: '#000000',
    foreground: '#ffffff',
  },
  dark: {
    name: '深色',
    primary: 'cyan',
    secondary: 'blue',
    success: 'green',
    warning: 'yellow',
    error: 'red',
    info: 'blue',
    background: '#1a1a2e',
    foreground: '#eaeaea',
  },
  light: {
    name: '浅色',
    primary: 'blue',
    secondary: 'magenta',
    success: 'green',
    warning: 'yellow',
    error: 'red',
    info: 'cyan',
    background: '#ffffff',
    foreground: '#1a1a2e',
  },
  monokai: {
    name: 'Monokai',
    primary: '#66D9EF',
    secondary: '#A6E22E',
    success: '#A6E22E',
    warning: '#E6DB74',
    error: '#F92672',
    info: '#66D9EF',
    background: '#272822',
    foreground: '#F8F8F0',
  },
  dracula: {
    name: 'Dracula',
    primary: '#BD93F9',
    secondary: '#FF79C6',
    success: '#50FA7B',
    warning: '#FFB86C',
    error: '#FF5555',
    info: '#8BE9FD',
    background: '#282A36',
    foreground: '#F8F8F2',
  },
  nord: {
    name: 'Nord',
    primary: '#88C0D0',
    secondary: '#81A1C1',
    success: '#A3BE8C',
    warning: '#EBCB8B',
    error: '#BF616A',
    info: '#8BE9FD',
    background: '#2E3440',
    foreground: '#ECEFF4',
  },
};

const customColors: Record<string, string> = {};

const colorCommand: TextCommand = {
  name: 'color',
  description: '颜色设置',
  aliases: ['colour', 'colors', 'colours'],
  type: 'text',
  execute: async (args: string) => {
    const parts = args.trim().split(/\s+/);
    const action = parts[0]?.toLowerCase() || 'list';
    const category = parts[1]?.toLowerCase();
    const color = parts[2];

    switch (action) {
      case 'list': {
        const lines: string[] = [];
        lines.push('🎨 可用配色方案:');
        lines.push('');

        for (const [id, scheme] of Object.entries(builtInSchemes)) {
          lines.push(`  ${id.padEnd(10)} ${scheme.name}`);
        }

        lines.push('');
        lines.push('💡 使用 /color set <scheme> 应用配色');

        return lines.join('\n');
      }

      case 'set': {
        if (!category) {
          return `❌ 请指定配色方案: /color set <scheme>

可用方案:
${Object.entries(builtInSchemes).map(([id, s]) => `  ${id.padEnd(10)} - ${s.name}`).join('\n')}`;
        }

        const scheme = builtInSchemes[category];

        if (!scheme) {
          return `❌ 未知配色方案: ${category}

使用 /color list 查看可用方案`;
        }

        // 应用配色
        customColors.primary = scheme.primary;
        customColors.secondary = scheme.secondary;
        customColors.success = scheme.success;
        customColors.warning = scheme.warning;
        customColors.error = scheme.error;
        customColors.info = scheme.info;

        const lines: string[] = [];
        lines.push(`✅ 配色方案已设置为: ${scheme.name}`);
        lines.push('');
        lines.push('颜色预览:');
        lines.push(`  primary:   ${scheme.primary}`);
        lines.push(`  secondary: ${scheme.secondary}`);
        lines.push(`  success:   ${scheme.success}`);
        lines.push(`  warning:   ${scheme.warning}`);
        lines.push(`  error:     ${scheme.error}`);
        lines.push(`  info:      ${scheme.info}`);

        return lines.join('\n');
      }

      case 'get': {
        if (!category) {
          return `❌ 请指定颜色类别: /color get <category>

可用类别: primary, secondary, success, warning, error, info`;
        }

        const colorValue = customColors[category] || builtInSchemes.default[category as keyof typeof builtInSchemes.default];

        if (!colorValue) {
          return `❌ 未知颜色类别: ${category}`;
        }

        return `${category}: ${colorValue}`;
      }

      case 'preview': {
        const lines: string[] = [];
        lines.push('🎨 颜色预览:');
        lines.push('');
        lines.push('ANSI 颜色:');

        const ansiColors = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white'];

        for (const c of ansiColors) {
          lines.push(`  ${c.padEnd(10)} ████████`);
        }

        lines.push('');
        lines.push('自定义颜色:');

        for (const [name, value] of Object.entries(customColors)) {
          lines.push(`  ${name.padEnd(10)} ${value}`);
        }

        return lines.join('\n');
      }

      case 'reset': {
        Object.keys(customColors).forEach(key => delete customColors[key]);

        return '✅ 颜色设置已重置为默认';
      }

      case 'scheme': {
        const lines: string[] = [];
        lines.push('🎨 当前配色方案信息:');
        lines.push('');

        for (const [id, scheme] of Object.entries(builtInSchemes)) {
          lines.push(`${id}: ${scheme.name}`);
        }

        return lines.join('\n');
      }

      default: {
        return `📖 color 用法:
  /color list           - 列出可用配色方案
  /color set <scheme>  - 设置配色方案
  /color get <category> - 获取颜色值
  /color preview        - 预览所有颜色
  /color reset         - 重置颜色设置

配色方案: ${Object.keys(builtInSchemes).join(', ')}

别名: /colour, /colors`;
      }
    }
  },
};

export default colorCommand;
