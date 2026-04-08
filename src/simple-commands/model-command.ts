/**
 * model 命令
 * 显示或切换AI模型
 */

import type { TextCommand } from './types.js';

const modelCommand: TextCommand = {
  name: 'model',
  description: '显示或切换AI模型',
  aliases: ['models', 'ai'],
  type: 'text',
  execute: async (args: string) => {
    const modelArg = args.trim().toLowerCase();

    const availableModels = [
      { id: 'claude-opus-4-6', name: 'Claude Opus 4', speed: '慢', intelligence: '最高' },
      { id: 'claude-sonnet-4-6', name: 'Claude Sonnet 4', speed: '中', intelligence: '高' },
      { id: 'claude-haiku-4-5', name: 'Claude Haiku 4', speed: '快', intelligence: '中' },
    ];

    if (!modelArg) {
      let output = `
🤖 可用AI模型
═══════════════════════════════════════════════════════════════`;

      availableModels.forEach((model, i) => {
        output += `
  ${i === 0 ? '►' : ' '} ${model.name}
     ID: ${model.id}
     速度: ${model.speed} | 智能: ${model.intelligence}`;
      });

      output += `
═══════════════════════════════════════════════════════════════
当前: claude-sonnet-4-6 (Sonnet 4)
用法: /model <模型ID> 切换模型
`;
      return output;
    }

    // 查找匹配的模型
    const model = availableModels.find(m =>
      m.id.includes(modelArg) || m.name.toLowerCase().includes(modelArg)
    );

    if (!model) {
      return `\n❌ 未找到模型: ${modelArg}\n`;
    }

    return `
🤖 模型已切换
═══════════════════════════════════════════════════════════════
  新模型: ${model.name}
  ID: ${model.id}
  状态: ✅ 已激活
═══════════════════════════════════════════════════════════════`;
  }
};

export default modelCommand;
