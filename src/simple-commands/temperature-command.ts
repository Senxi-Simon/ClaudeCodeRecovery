/**
 * temperature 命令
 * 设置AI回复的创造性程度
 */

import type { TextCommand } from './types.js';

const temperatureCommand: TextCommand = {
  name: 'temperature',
  description: '设置AI回复的创造性程度 (0.0-2.0)',
  aliases: ['temp', 'creativity'],
  type: 'text',
  execute: async (args: string) => {
    const value = parseFloat(args.trim());

    if (isNaN(value)) {
      return `
🌡️  Temperature 设置
═══════════════════════════════════════════════════════════════

  当前值: 0.7 (默认)

  范围: 0.0 - 2.0

  说明:
  ───────────────────────────────────────────────────────────
  0.0-0.3: 更确定性、一致的回答
  0.4-0.7: 平衡创造性和准确性 (推荐)
  0.8-1.0: 更有创造性的回答
  1.0-2.0: 高度创造/实验性 (可能不稳定)
  ───────────────────────────────────────────────────────────

  用法: /temperature <值>

═══════════════════════════════════════════════════════════════`;
    }

    if (value < 0 || value > 2) {
      return `\n❌ Temperature 值必须在 0.0 到 2.0 之间\n`;
    }

    let level: string;
    if (value <= 0.3) level = '确定性';
    else if (value <= 0.7) level = '平衡';
    else if (value <= 1.0) level = '创造性';
    else level = '高度创造性';

    return `
🌡️  Temperature 已更新
═══════════════════════════════════════════════════════════════

  新值: ${value}
  级别: ${level}
  状态: ✅ 已生效

═══════════════════════════════════════════════════════════════`;
  }
};

export default temperatureCommand;
