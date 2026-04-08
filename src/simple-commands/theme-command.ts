import type { TextCommand } from './types.js';

const theme: TextCommand = {
  name: 'theme',
  type: 'text',
  description: '显示和设置主题',
  aliases: ['t', 'theme'],
  execute: (args) => {
    const themes = ['light', 'dark', 'blue', 'green', 'red'];

    if (args.length === 0) {
      return `可用主题:\n${themes.map(theme => `  - ${theme}`).join('\n')}\n\n使用: /theme [主题名称]`;
    }

    const themeName = args[0].toLowerCase();

    if (!themes.includes(themeName)) {
      return `未知主题: ${themeName}\n可用主题: ${themes.join(', ')}`;
    }

    return `主题设置为: ${themeName}`;
  }
};

export default theme;
