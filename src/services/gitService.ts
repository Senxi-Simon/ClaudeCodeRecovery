/**
 * Git服务
 * 提供Git操作接口
 */

import { createStore } from '../state/store.js';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export interface Branch {
  name: string;
  current: boolean;
  remote?: boolean;
}

export interface GitStatus {
  isRepo: boolean;
  branch: string;
  ahead: number;
  behind: number;
  staged: number;
  modified: number;
  untracked: number;
  conflicted: number;
}

const initialState = {
  isRepo: false,
  branch: '',
};

class GitService {
  private store = createStore<{ isRepo: boolean; branch: string }>(initialState);

  // 检查是否是Git仓库
  async isGitRepo(): Promise<boolean> {
    try {
      await execAsync('git rev-parse --is-inside-work-tree', { cwd: process.cwd() });
      return true;
    } catch {
      return false;
    }
  }

  // 获取当前分支
  async getCurrentBranch(): Promise<string> {
    try {
      const { stdout } = await execAsync('git branch --show-current', { cwd: process.cwd() });
      return stdout.trim();
    } catch {
      return '';
    }
  }

  // 列出所有分支
  async listBranches(): Promise<Branch[]> {
    try {
      const { stdout } = await execAsync('git branch -a', { cwd: process.cwd() });
      const current = await this.getCurrentBranch();
      const branches: Branch[] = stdout
        .split('\n')
        .filter(line => line.trim())
        .map(line => {
          const name = line.replace(/^\*?\s*/, '').trim();
          const isRemote = line.includes('remotes/');
          return {
            name: name.replace(/^remotes\/[^/]+\//, ''),
            current: name === current || line.startsWith('*'),
            remote: isRemote,
          };
        });
      return branches;
    } catch {
      return [];
    }
  }

  // 创建分支
  async createBranch(name: string, checkout = false): Promise<{ success: boolean; message: string }> {
    try {
      if (checkout) {
        await execAsync(`git checkout -b "${name}"`, { cwd: process.cwd() });
      } else {
        await execAsync(`git branch "${name}"`, { cwd: process.cwd() });
      }
      return { success: true, message: `分支 ${name} 创建成功` };
    } catch (error) {
      return { success: false, message: `创建分支失败: ${error}` };
    }
  }

  // 切换分支
  async switchBranch(name: string): Promise<{ success: boolean; message: string }> {
    try {
      await execAsync(`git checkout "${name}"`, { cwd: process.cwd() });
      return { success: true, message: `已切换到分支 ${name}` };
    } catch (error) {
      return { success: false, message: `切换分支失败: ${error}` };
    }
  }

  // 删除分支
  async deleteBranch(name: string, force = false): Promise<{ success: boolean; message: string }> {
    const flag = force ? '-D' : '-d';
    try {
      await execAsync(`git branch ${flag} "${name}"`, { cwd: process.cwd() });
      return { success: true, message: `分支 ${name} 已删除` };
    } catch (error) {
      return { success: false, message: `删除分支失败: ${error}` };
    }
  }

  // 获取Git状态
  async getStatus(): Promise<GitStatus> {
    try {
      const [branch, diffStat] = await Promise.all([
        this.getCurrentBranch(),
        execAsync('git diff --stat', { cwd: process.cwd() }),
      ]);

      // 解析 diff stat
      const lines = diffStat.stdout.trim().split('\n');
      let modified = 0;
      let untracked = 0;

      if (lines.length > 0) {
        const lastLine = lines[lines.length - 1];
        const match = lastLine.match(/(\d+) file.*?, (\d+) insertion/);
        if (match) {
          modified = parseInt(match[1], 10);
        }
      }

      // 统计未跟踪文件
      try {
        const { stdout } = await execAsync('git ls-files --others --exclude-standard', { cwd: process.cwd() });
        untracked = stdout.trim().split('\n').filter(f => f.trim()).length;
      } catch {
        // ignore
      }

      return {
        isRepo: true,
        branch,
        ahead: 0,
        behind: 0,
        staged: 0,
        modified,
        untracked,
        conflicted: 0,
      };
    } catch {
      return {
        isRepo: false,
        branch: '',
        ahead: 0,
        behind: 0,
        staged: 0,
        modified: 0,
        untracked: 0,
        conflicted: 0,
      };
    }
  }

  // 获取远程仓库信息
  async getRemoteInfo(): Promise<{ name: string; url: string } | null> {
    try {
      const { stdout } = await execAsync('git remote get-url origin', { cwd: process.cwd() });
      return {
        name: 'origin',
        url: stdout.trim(),
      };
    } catch {
      return null;
    }
  }

  // 获取最近提交
  async getRecentCommits(count = 5): Promise<Array<{ hash: string; message: string; date: string }>> {
    try {
      const { stdout } = await execAsync(`git log --oneline -${count}`, { cwd: process.cwd() });
      return stdout
        .trim()
        .split('\n')
        .map(line => {
          const [hash, ...messageParts] = line.split(' ');
          return {
            hash,
            message: messageParts.join(' '),
            date: '',
          };
        });
    } catch {
      return [];
    }
  }
}

export const gitService = new GitService();
export default gitService;
