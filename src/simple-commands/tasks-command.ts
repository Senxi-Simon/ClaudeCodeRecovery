/**
 * 任务列表命令
 * /tasks [list|add|done|remove|clear] [options]
 */

import type { TextCommand } from './types.js';

interface Task {
  id: number;
  title: string;
  description?: string;
  priority: 'high' | 'medium' | 'low';
  status: 'pending' | 'in-progress' | 'completed';
  createdAt: string;
  completedAt?: string;
  tags: string[];
}

const tasks: Map<number, Task> = new Map([
  [1, {
    id: 1,
    title: '完成项目文档',
    description: '编写完整的项目文档',
    priority: 'high',
    status: 'in-progress',
    createdAt: '2026-04-01',
    tags: ['文档', '项目'],
  }],
  [2, {
    id: 2,
    title: '代码审查',
    description: '审查新增的代码',
    priority: 'medium',
    status: 'pending',
    createdAt: '2026-04-05',
    tags: ['代码', '质量'],
  }],
]);

let taskIdCounter = 10;

const tasksCommand: TextCommand = {
  name: 'tasks',
  description: '任务列表管理',
  aliases: ['task', 'todo', 'td'],
  type: 'text',
  execute: async (args: string) => {
    const parts = args.trim().split(/\s+/);
    const action = parts[0]?.toLowerCase() || 'list';
    const title = parts.slice(1).join(' ');

    switch (action) {
      case 'list':
      case 'ls': {
        const lines: string[] = [];
        lines.push('📋 任务列表:');
        lines.push('');

        const pending = Array.from(tasks.values()).filter(t => t.status === 'pending');
        const inProgress = Array.from(tasks.values()).filter(t => t.status === 'in-progress');
        const completed = Array.from(tasks.values()).filter(t => t.status === 'completed');

        if (inProgress.length > 0) {
          lines.push('🔄 进行中:');
          for (const task of inProgress) {
            lines.push(`  [${task.id}] ${task.title} ${task.priority === 'high' ? '🔴' : task.priority === 'medium' ? '🟡' : '🟢'}`);
          }
          lines.push('');
        }

        if (pending.length > 0) {
          lines.push('📝 待办:');
          for (const task of pending) {
            lines.push(`  [${task.id}] ${task.title}`);
          }
          lines.push('');
        }

        if (completed.length > 0) {
          lines.push('✅ 已完成:');
          for (const task of completed) {
            lines.push(`  [${task.id}] ${task.title}`);
          }
          lines.push('');
        }

        if (tasks.size === 0) {
          lines.push('  没有任务');
        }

        lines.push(`共 ${tasks.size} 个任务 (${pending.length} 待办, ${inProgress.length} 进行中, ${completed.length} 已完成)`);

        return lines.join('\n');
      }

      case 'add': {
        if (!title) {
          return `❌ 请提供任务标题: /tasks add <title>

示例:
  /tasks add 完成报告 --priority high
  /tasks add 代码审查 -p medium`;
        }

        const id = ++taskIdCounter;
        const priority = parts.includes('--priority') || parts.includes('-p')
          ? (parts[parts.indexOf('--priority') + 1] || parts[parts.indexOf('-p') + 1] as 'high' | 'medium' | 'low') || 'medium'
          : 'medium';

        const newTask: Task = {
          id,
          title,
          priority,
          status: 'pending',
          createdAt: new Date().toISOString().split('T')[0],
          tags: [],
        };

        tasks.set(id, newTask);

        return `✅ 任务已添加:
   ID: ${id}
   标题: ${title}
   优先级: ${priority}

使用 /tasks start ${id} 开始任务`;
      }

      case 'done':
      case 'complete':
      case 'finish': {
        if (!title) {
          return '❌ 请指定任务ID: /tasks done <id>';
        }

        const id = parseInt(title);
        const task = tasks.get(id);

        if (!task) {
          return `❌ 任务 ${id} 不存在`;
        }

        task.status = 'completed';
        task.completedAt = new Date().toISOString();
        tasks.set(id, task);

        return `✅ 任务 "${task.title}" 已标记为完成`;
      }

      case 'start': {
        if (!title) {
          return '❌ 请指定任务ID: /tasks start <id>';
        }

        const id = parseInt(title);
        const task = tasks.get(id);

        if (!task) {
          return `❌ 任务 ${id} 不存在`;
        }

        task.status = 'in-progress';
        tasks.set(id, task);

        return `🔄 任务 "${task.title}" 开始执行`;
      }

      case 'remove':
      case 'delete':
      case 'rm': {
        if (!title) {
          return '❌ 请指定任务ID: /tasks remove <id>';
        }

        const id = parseInt(title);
        const task = tasks.get(id);

        if (!task) {
          return `❌ 任务 ${id} 不存在`;
        }

        tasks.delete(id);

        return `✅ 任务 "${task.title}" 已删除`;
      }

      case 'clear': {
        const count = tasks.size;
        tasks.clear();

        return `✅ 已清除 ${count} 个任务`;
      }

      case 'clear-done': {
        const before = tasks.size;
        for (const [id, task] of tasks) {
          if (task.status === 'completed') {
            tasks.delete(id);
          }
        }

        return `✅ 已清除 ${before - tasks.size} 个已完成任务`;
      }

      case 'info': {
        if (!title) {
          return '❌ 请指定任务ID: /tasks info <id>';
        }

        const id = parseInt(title);
        const task = tasks.get(id);

        if (!task) {
          return `❌ 任务 ${id} 不存在`;
        }

        const lines: string[] = [];
        lines.push(`📋 任务详情 [#${task.id}]:`);
        lines.push('');
        lines.push(`标题: ${task.title}`);
        if (task.description) {
          lines.push(`描述: ${task.description}`);
        }
        lines.push(`优先级: ${task.priority}`);
        lines.push(`状态: ${task.status === 'pending' ? '📝 待办' : task.status === 'in-progress' ? '🔄 进行中' : '✅ 已完成'}`);
        lines.push(`创建时间: ${task.createdAt}`);
        if (task.completedAt) {
          lines.push(`完成时间: ${task.completedAt}`);
        }

        return lines.join('\n');
      }

      default: {
        return `📖 tasks 用法:
  /tasks list              - 列出所有任务
  /tasks add <title>      - 添加任务
  /tasks start <id>        - 开始任务
  /tasks done <id>         - 完成任务
  /tasks remove <id>      - 删除任务
  /tasks info <id>         - 任务详情
  /tasks clear            - 清除所有任务
  /tasks clear-done       - 清除已完成任务

别名: /task, /todo, /td`;
      }
    }
  },
};

export default tasksCommand;
