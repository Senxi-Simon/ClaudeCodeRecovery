/**
 * Git分支管理命令
 * /branch [list|create|delete|switch] [name]
 */

import type { TextCommand } from './types.js';
import { gitService } from '../services/gitService.js';

const branchCommand: TextCommand = {
  name: 'branch',
  description: 'Git分支管理',
  aliases: ['br', 'branches'],
  type: 'text',
  execute: async (args: string) => {
    const parts = args.trim().split(/\s+/);
    const subcommand = parts[0]?.toLowerCase() || 'list';
    const branchName = parts.slice(1).join(' ');

    // 检查是否为Git仓库
    const isRepo = await gitService.isGitRepo();
    if (!isRepo) {
      return '❌ 当前目录不是 Git 仓库';
    }

    switch (subcommand) {
      case 'list':
      case 'ls':
      case '': {
        const branches = await gitService.listBranches();
        if (branches.length === 0) {
          return '📋 没有分支';
        }

        const lines = ['📋 分支列表:', ''];
        // 优先显示本地分支
        const localBranches = branches.filter(b => !b.remote);
        const remoteBranches = branches.filter(b => b.remote);

        for (const branch of localBranches) {
          const marker = branch.current ? '► ' : '  ';
          const name = branch.current ? `\x1b[1m${branch.name}\x1b[0m` : branch.name;
          lines.push(`  ${marker}${name}`);
        }

        if (remoteBranches.length > 0) {
          lines.push('');
          lines.push('  远程分支:');
          for (const branch of remoteBranches) {
            lines.push(`    ${branch.name}`);
          }
        }

        return lines.join('\n');
      }

      case 'create':
      case 'new': {
        if (!branchName) {
          return '❌ 请提供分支名: /branch create <name>';
        }

        if (hasWhitespace(branchName)) {
          return '❌ 分支名不能包含空格';
        }

        const result = await gitService.createBranch(branchName, false);
        return result.success ? `✅ ${result.message}` : `❌ ${result.message}`;
      }

      case 'checkout':
      case 'switch': {
        if (!branchName) {
          return '❌ 请提供分支名: /branch switch <name>';
        }

        const result = await gitService.switchBranch(branchName);
        return result.success ? `✅ ${result.message}` : `❌ ${result.message}`;
      }

      case 'delete':
      case 'rm':
      case 'd': {
        if (!branchName) {
          return '❌ 请提供分支名: /branch delete <name>';
        }

        const currentBranch = await gitService.getCurrentBranch();
        if (branchName === currentBranch) {
          return '❌ 不能删除当前所在分支';
        }

        const force = parts.includes('--force') || parts.includes('-f');
        const result = await gitService.deleteBranch(branchName, force);
        return result.success ? `✅ ${result.message}` : `❌ ${result.message}`;
      }

      case 'current':
      case 'current-branch': {
        const current = await gitService.getCurrentBranch();
        return `📍 当前分支: ${current}`;
      }

      case 'info': {
        if (!branchName) {
          return '❌ 请提供分支名: /branch info <name>';
        }

        const branches = await gitService.listBranches();
        const branch = branches.find(b => b.name === branchName);
        if (!branch) {
          return `❌ 分支 ${branchName} 不存在`;
        }

        return `📋 分支信息:
  名称: ${branch.name}
  类型: ${branch.remote ? '远程' : '本地'}
  状态: ${branch.current ? '当前' : '普通'}`;
      }

      default: {
        return `📖 branch 用法:
  /branch list          - 列出所有分支
  /branch create <name> - 创建新分支
  /branch switch <name> - 切换分支
  /branch delete <name> - 删除分支
  /branch info <name>   - 显示分支信息
  /branch current       - 显示当前分支

  别名: /br`;
      }
    }
  },
};

function hasWhitespace(str: string): boolean {
  return /\s/.test(str);
}

export default branchCommand;
