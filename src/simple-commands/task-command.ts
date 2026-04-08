import type { TextCommand } from './types.js';

const task: TextCommand = {
  name: 'task',
  type: 'text',
  description: '任务管理命令',
  aliases: ['tsk', 'tasks'],
  execute: (args) => {
    const [subcommand, ...subargs] = args.split(' ');

    switch (subcommand) {
      case 'list':
      case 'ls':
        return `任务列表:
  1. [✓] 完成项目初始化
  2. [✓] 配置开发环境
  3. [🔄] 实现核心功能 (进行中)
  4. [⏳] 添加测试用例 (待开始)
  5. [⏳] 优化性能 (待开始)
使用: /task list`;

      case 'add':
        const taskDesc = subargs.join(' ');
        if (!taskDesc) {
          return '请指定任务描述: /task add <描述>';
        }
        return `任务已添加: ${taskDesc}`;

      case 'done':
      case 'complete':
        const taskId = subargs[0];
        if (!taskId) {
          return '请指定任务ID: /task done <id>';
        }
        return `任务 ${taskId} 标记为完成`;

      case 'remove':
      case 'rm':
        const removeId = subargs[0];
        if (!removeId) {
          return '请指定任务ID: /task remove <id>';
        }
        return `任务 ${removeId} 已删除`;

      case 'clear':
        return '所有任务已清空';

      default:
        return `任务管理命令:
  /task list (ls)       - 列出所有任务
  /task add <描述>      - 添加新任务
  /task done (complete) <id> - 标记任务完成
  /task remove (rm) <id> - 删除任务
  /task clear           - 清空所有任务`;
    }
  }
};

export default task;
