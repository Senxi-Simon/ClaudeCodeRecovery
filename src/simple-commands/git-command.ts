/**
 * 完整 Git 命令
 * /git [status|log|diff|add|commit|push|pull|fetch|branch|checkout|merge|rebase] [options]
 */

import type { TextCommand } from './types.js';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

const gitCommand: TextCommand = {
  name: 'git',
  description: 'Git命令',
  aliases: ['g'],
  type: 'text',
  execute: async (args: string) => {
    const parts = args.trim().split(/\s+/);
    const subcommand = parts[0]?.toLowerCase() || 'status';
    const gitArgs = parts.slice(1);

    // 检查是否是 git 仓库
    try {
      await execAsync('git rev-parse --is-inside-work-tree', { cwd: process.cwd() });
    } catch {
      return '❌ 当前目录不是 Git 仓库\n   使用 /git init 初始化';
    }

    switch (subcommand) {
      case 'status':
      case 'st': {
        try {
          const { stdout } = await execAsync('git status --short', { cwd: process.cwd() });
          if (!stdout.trim()) {
            return '📊 Git 状态: ✅ 工作区干净';
          }
          return `📊 Git 状态:\n${stdout}`;
        } catch (error) {
          return `❌ 执行失败: ${error}`;
        }
      }

      case 'log': {
        try {
          const n = gitArgs.includes('--oneline') ? '' : '-10';
          const { stdout } = await execAsync(`git log ${n} --oneline`, { cwd: process.cwd() });
          return `📜 最近提交:\n${stdout}`;
        } catch (error) {
          return `❌ 执行失败: ${error}`;
        }
      }

      case 'diff': {
        try {
          const file = gitArgs[0] || '';
          const { stdout } = await execAsync(`git diff ${file}`, { cwd: process.cwd() });
          if (!stdout.trim()) {
            return '📝 没有未提交的更改';
          }
          return `📝 更改:\n${stdout}`;
        } catch (error) {
          return `❌ 执行失败: ${error}`;
        }
      }

      case 'add': {
        try {
          const target = gitArgs[0] || '.';
          await execAsync(`git add ${target}`, { cwd: process.cwd() });
          return `✅ 已添加 ${target} 到暂存区`;
        } catch (error) {
          return `❌ 执行失败: ${error}`;
        }
      }

      case 'commit':
      case 'ci': {
        try {
          const msg = gitArgs.find(a => a.startsWith('-m'))?.slice(2) || gitArgs.find((_, i, arr) => arr[i - 1] === '-m');
          if (!msg) {
            return '❌ 请提供提交信息: /git commit -m "message"';
          }
          await execAsync(`git commit -m "${msg}"`, { cwd: process.cwd() });
          return `✅ 提交成功: ${msg}`;
        } catch (error) {
          return `❌ 执行失败: ${error}`;
        }
      }

      case 'push': {
        try {
          const branch = gitArgs[0] || '';
          const { stdout } = await execAsync(`git push ${branch}`, { cwd: process.cwd() });
          return `📤 已推送${stdout ? ': ' + stdout : ''}`;
        } catch (error) {
          return `❌ 推送失败: ${error}`;
        }
      }

      case 'pull': {
        try {
          const { stdout } = await execAsync('git pull', { cwd: process.cwd() });
          return `📥 已拉取${stdout ? ': ' + stdout : ''}`;
        } catch (error) {
          return `❌ 拉取失败: ${error}`;
        }
      }

      case 'fetch': {
        try {
          await execAsync('git fetch', { cwd: process.cwd() });
          return '📡 已获取远程更新';
        } catch (error) {
          return `❌ 执行失败: ${error}`;
        }
      }

      case 'branch':
      case 'br': {
        try {
          const { stdout } = await execAsync('git branch -a', { cwd: process.cwd() });
          return `🌿 分支列表:\n${stdout}`;
        } catch (error) {
          return `❌ 执行失败: ${error}`;
        }
      }

      case 'checkout':
      case 'co': {
        try {
          const branch = gitArgs[0];
          if (!branch) {
            return '❌ 请提供分支名: /git checkout <branch>';
          }
          await execAsync(`git checkout ${branch}`, { cwd: process.cwd() });
          return `✅ 已切换到分支: ${branch}`;
        } catch (error) {
          return `❌ 切换失败: ${error}`;
        }
      }

      case 'merge': {
        try {
          const branch = gitArgs[0];
          if (!branch) {
            return '❌ 请提供分支名: /git merge <branch>';
          }
          await execAsync(`git merge ${branch}`, { cwd: process.cwd() });
          return `✅ 已合并分支: ${branch}`;
        } catch (error) {
          return `❌ 合并失败: ${error}`;
        }
      }

      case 'rebase': {
        try {
          const branch = gitArgs[0] || 'main';
          await execAsync(`git rebase ${branch}`, { cwd: process.cwd() });
          return `✅ 已变基到: ${branch}`;
        } catch (error) {
          return `❌ 变基失败: ${error}`;
        }
      }

      case 'stash': {
        try {
          await execAsync('git stash', { cwd: process.cwd() });
          return '📦 已暂存更改';
        } catch (error) {
          return `❌ 执行失败: ${error}`;
        }
      }

      case 'stash pop': {
        try {
          await execAsync('git stash pop', { cwd: process.cwd() });
          return '📦 已恢复暂存的更改';
        } catch (error) {
          return `❌ 执行失败: ${error}`;
        }
      }

      case 'remote': {
        try {
          const { stdout } = await execAsync('git remote -v', { cwd: process.cwd() });
          return `🔗 远程仓库:\n${stdout || '(无)'}`;
        } catch (error) {
          return `❌ 执行失败: ${error}`;
        }
      }

      case 'init': {
        try {
          await execAsync('git init', { cwd: process.cwd() });
          return '✅ Git 仓库已初始化';
        } catch (error) {
          return `❌ 初始化失败: ${error}`;
        }
      }

      case 'clone': {
        const url = gitArgs[0];
        if (!url) {
          return '❌ 请提供仓库URL: /git clone <url>';
        }
        try {
          await execAsync(`git clone ${url}`, { cwd: process.cwd() });
          return `✅ 已克隆仓库: ${url}`;
        } catch (error) {
          return `❌ 克隆失败: ${error}`;
        }
      }

      default: {
        return `📖 git 用法:
  /git status         - 查看状态
  /git log            - 查看提交历史
  /git diff [file]    - 查看更改
  /git add <file>     - 暂存文件
  /git commit -m <msg> - 提交
  /git push [branch]  - 推送到远程
  /git pull           - 拉取远程
  /git fetch          - 获取远程更新
  /git branch         - 列出分支
  /git checkout <br>  - 切换分支
  /git merge <br>     - 合并分支
  /git rebase [br]    - 变基
  /git stash          - 暂存更改
  /git remote         - 查看远程
  /git init           - 初始化仓库

别名: /g`;
      }
    }
  },
};

export default gitCommand;
