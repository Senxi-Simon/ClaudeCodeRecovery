/**
 * ps 命令
 * 显示进程列表
 */

import type { TextCommand } from './types.js';

const psCommand: TextCommand = {
  name: 'ps',
  description: '显示进程列表',
  aliases: ['processes', 'top'],
  type: 'text',
  execute: async (args: string) => {
    const showAll = args.includes('-a') || args.includes('-e');

    // 模拟进程列表
    const processes = [
      { pid: 1, name: 'init', cpu: '0.0', mem: '0.1' },
      { pid: 1024, name: 'node', cpu: '0.5', mem: '2.3' },
      { pid: 1025, name: 'bun', cpu: '0.3', mem: '1.8' },
      { pid: 2048, name: 'git', cpu: '0.0', mem: '0.2' },
      { pid: 4096, name: 'bash', cpu: '0.1', mem: '0.5' },
    ];

    if (showAll) {
      processes.push({ pid: 8192, name: 'systemd', cpu: '0.0', mem: '0.1' });
      processes.push({ pid: 16384, name: 'sshd', cpu: '0.0', mem: '0.2' });
    }

    let output = `
📊 进程列表
═══════════════════════════════════════════════════════════════
  PID      名称          CPU%    内存%
───────────────────────────────────────────────────────────────`;

    processes.forEach(p => {
      output += `\n  ${String(p.pid).padStart(8)} ${p.name.padEnd(12)} ${p.cpu.padStart(6)}    ${p.mem}`;
    });

    output += `
═══════════════════════════════════════════════════════════════
  共 ${processes.length} 个进程`;

    return output;
  }
};

export default psCommand;
