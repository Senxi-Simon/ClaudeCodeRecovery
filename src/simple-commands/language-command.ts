import type { TextCommand } from './types.js';

const language: TextCommand = {
  name: 'language',
  type: 'text',
  description: '显示和设置语言',
  aliases: ['lang', 'l'],
  execute: (args) => {
    const languages = ['english', 'chinese', 'japanese', 'korean', 'french', 'german'];

    if (args.length === 0) {
      return `可用语言:\n${languages.map(lang => `  - ${lang}`).join('\n')}\n\n使用: /language [语言名称]`;
    }

    const languageName = args[0].toLowerCase();

    if (!languages.includes(languageName)) {
      return `未知语言: ${languageName}\n可用语言: ${languages.join(', ')}`;
    }

    return `语言设置为: ${languageName}`;
  }
};

export default language;
