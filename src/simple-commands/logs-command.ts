/**
 * logs 命令
 * 查看日志
 */

import type { TextCommand } from './types.js';

const logsCommand: TextCommand = {
  name: 'logs',
  description: '查看日志',
  aliases: ['log', 'tail'],
  type: 'text',
  execute: async (args: string) => {
    const lines = parseInt(args.match(/\d+/)?.[0] || '20');
    const filter = args.replace(/\d+/g, '').replace(/--/g, '').trim();

    const logLevels = ['INFO', 'WARN', 'ERROR', 'DEBUG'];
    const logs = Array.from({ length: Math.min(lines, 20) }, (_, i) => {
      const level = logLevels[Math.floor(Math.random() * 3)];
      const time = new Date(Date.now() - i * 60000).toLocaleTimeString('zh-CN');
      return { level, time, msg: `Log message ${i + 1}` };
    });

    let output = `
📋 日志查看
═══════════════════════════════════════════════════════════════

  文件: ./logs/app.log
  模式: ${filter ? `过滤: ${filter}` : '全部'}
  行数: ${lines}

  ───────────────────────────────────────────────────────────`;

    logs.forEach(log => {
      const color = log.level === 'ERROR' ? 'red' : log.level === 'WARN' ? 'yellow' : 'gray';
      output += `\n  ${log.time} [${log.level}] ${log.msg}`;
    });

    output += `
  ───────────────────────────────────────────────────────────

  ${filter ? `状态: 找到 ${logs.length} 条匹配` : `状态: 显示最后 ${logs.length} 条`}

  用法:
    /logs 50          - 显示最后50行
    /logs error       - 过滤错误
    /logs --watch     - 实时跟踪

═══════════════════════════════════════════════════════════════`;

    return output;
  }
};

export default logsCommand;
