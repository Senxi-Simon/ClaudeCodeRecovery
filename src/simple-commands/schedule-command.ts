/**
 * 定时任务命令
 * /schedule [list|add|remove|run|clear] [options]
 */

import type { TextCommand } from './types.js';

interface ScheduledTask {
  id: string;
  name: string;
  command: string;
  interval: number; // minutes
  lastRun?: string;
  nextRun?: string;
  status: 'active' | 'paused' | 'running';
}

const scheduledTasks: Map<string, ScheduledTask> = new Map([
  ['1', {
    id: '1',
    name: '每日备份',
    command: '/backup',
    interval: 1440, // 24小时
    status: 'paused',
  }],
]);

let taskIdCounter = 10;

const scheduleCommand: TextCommand = {
  name: 'schedule',
  description: '定时任务管理',
  aliases: ['cron', 'timer', 'at'],
  type: 'text',
  execute: async (args: string) => {
    const parts = args.trim().split(/\s+/);
    const action = parts[0]?.toLowerCase() || 'list';
    const name = parts[1];
    const command = parts.slice(2).join(' ');

    switch (action) {
      case 'list':
      case 'ls': {
        const lines: string[] = [];
        lines.push('📅 定时任务列表:');
        lines.push('');

        if (scheduledTasks.size === 0) {
          lines.push('  没有定时任务');
          lines.push('');
          lines.push('使用 /schedule add <name> <command> 创建任务');
          return lines.join('\n');
        }

        for (const [id, task] of scheduledTasks) {
          const statusIcon = task.status === 'active' ? '🟢' :
                           task.status === 'running' ? '🔄' : '⏸️';
          lines.push(`  ${statusIcon} [${id}] ${task.name}`);
          lines.push(`      命令: ${task.command}`);
          lines.push(`      间隔: ${task.interval} 分钟`);
          if (task.nextRun) {
            lines.push(`      下次: ${task.nextRun}`);
          }
          lines.push('');
        }

        lines.push(`共 ${scheduledTasks.size} 个任务`);

        return lines.join('\n');
      }

      case 'add': {
        if (!name || !command) {
          return `❌ 请提供任务名称和命令: /schedule add <name> <command>

示例:
  /schedule add 备份 /backup
  /schedule add 清理 "/cleanup --days 7"`;
        }

        const id = String(++taskIdCounter);
        const newTask: ScheduledTask = {
          id,
          name,
          command,
          interval: 60, // 默认1小时
          status: 'paused',
          nextRun: new Date(Date.now() + 3600000).toISOString(),
        };

        scheduledTasks.set(id, newTask);

        return `✅ 任务已创建:
   ID: ${id}
   名称: ${name}
   命令: ${command}
   间隔: 60 分钟

使用 /schedule start ${id} 启动任务`;
      }

      case 'remove':
      case 'delete':
      case 'rm': {
        if (!name) {
          return '❌ 请指定任务ID: /schedule remove <id>';
        }

        if (!scheduledTasks.has(name)) {
          return `❌ 任务 ${name} 不存在`;
        }

        scheduledTasks.delete(name);

        return `✅ 任务 ${name} 已删除`;
      }

      case 'start': {
        if (!name) {
          return '❌ 请指定任务ID: /schedule start <id>';
        }

        const task = scheduledTasks.get(name);
        if (!task) {
          return `❌ 任务 ${name} 不存在`;
        }

        task.status = 'active';
        task.nextRun = new Date(Date.now() + task.interval * 60000).toISOString();
        scheduledTasks.set(name, task);

        return `🟢 任务 ${task.name} 已启动`;
      }

      case 'stop': {
        if (!name) {
          return '❌ 请指定任务ID: /schedule stop <id>';
        }

        const task = scheduledTasks.get(name);
        if (!task) {
          return `❌ 任务 ${name} 不存在`;
        }

        task.status = 'paused';
        scheduledTasks.set(name, task);

        return `⏸️  任务 ${task.name} 已暂停`;
      }

      case 'run': {
        if (!name) {
          return '❌ 请指定任务ID: /schedule run <id>';
        }

        const task = scheduledTasks.get(name);
        if (!task) {
          return `❌ 任务 ${name} 不存在`;
        }

        task.status = 'running';
        scheduledTasks.set(name, task);

        const lines: string[] = [];
        lines.push(`🔄 正在执行任务: ${task.name}`);
        lines.push(`   命令: ${task.command}`);
        lines.push('');
        lines.push('💡 实际执行需要后台任务系统支持');

        return lines.join('\n');
      }

      case 'clear': {
        const count = scheduledTasks.size;
        scheduledTasks.clear();

        return `✅ 已清除 ${count} 个定时任务`;
      }

      case 'interval': {
        const [id, minutes] = [name, parseInt(command)];

        if (!id || !minutes) {
          return '❌ 请指定任务ID和间隔: /schedule interval <id> <minutes>';
        }

        const task = scheduledTasks.get(id);
        if (!task) {
          return `❌ 任务 ${id} 不存在`;
        }

        task.interval = minutes;
        task.nextRun = new Date(Date.now() + minutes * 60000).toISOString();
        scheduledTasks.set(id, task);

        return `✅ 任务间隔已设置为 ${minutes} 分钟`;
      }

      default: {
        return `📖 schedule 用法:
  /schedule list              - 列出所有任务
  /schedule add <name> <cmd> - 添加任务
  /schedule remove <id>      - 删除任务
  /schedule start <id>       - 启动任务
  /schedule stop <id>        - 暂停任务
  /schedule run <id>         - 立即执行任务
  /schedule interval <id> <m> - 设置执行间隔(分钟)
  /schedule clear            - 清除所有任务

别名: /cron, /timer`;
      }
    }
  },
};

export default scheduleCommand;
