/**
 * 项目上下文分析命令
 * /context [options]
 */

import type { TextCommand } from './types.js';
import { fileExists, readDir } from '../utils/fileUtils.js';
import { gitService } from '../services/gitService.js';
import path from 'path';
import { cwd } from 'process';

const contextCommand: TextCommand = {
  name: 'context',
  description: '分析当前项目上下文',
  aliases: ['analyze', 'ctx', 'project'],
  type: 'text',
  execute: async (args: string) => {
    const lines: string[] = [];
    const projectPath = cwd();
    const projectName = path.basename(projectPath);

    // 标题
    lines.push(`🔍 项目上下文分析: ${projectName}`);
    lines.push('');

    // 1. Git状态
    const isRepo = await gitService.isGitRepo();
    if (isRepo) {
      const branch = await gitService.getCurrentBranch();
      const status = await gitService.getStatus();
      const remote = await gitService.getRemoteInfo();

      lines.push('📊 Git 状态:');
      lines.push(`   分支: ${branch}`);
      if (remote) {
        lines.push(`   远程: ${remote.name} (${remote.url})`);
      }
      if (status.modified > 0) {
        lines.push(`   修改: ${status.modified} 个文件`);
      }
      if (status.untracked > 0) {
        lines.push(`   未跟踪: ${status.untracked} 个文件`);
      }
      lines.push('');
    } else {
      lines.push('📊 Git 状态: ❌ 非Git仓库');
      lines.push('');
    }

    // 2. 项目结构
    lines.push('📁 项目结构:');
    try {
      const entries = await readDir(projectPath);
      const dirs = entries.filter(e => !e.startsWith('.') && !e.startsWith('node_modules'));
      const visibleEntries = dirs.slice(0, 10);

      for (const entry of visibleEntries) {
        const entryPath = path.join(projectPath, entry);
        // 简单判断是文件还是目录
        lines.push(`   ${entry}/`);
      }

      if (dirs.length > 10) {
        lines.push(`   ... 还有 ${dirs.length - 10} 个目录/文件`);
      }
      lines.push('');
    } catch {
      lines.push('   无法读取目录');
      lines.push('');
    }

    // 3. 框架检测
    lines.push('⚙️  技术栈:');
    const packageJsonExists = fileExists(path.join(projectPath, 'package.json'));
    const tsconfigExists = fileExists(path.join(projectPath, 'tsconfig.json'));
    const cargoExists = fileExists(path.join(projectPath, 'Cargo.toml'));
    const requirementsExists = fileExists(path.join(projectPath, 'requirements.txt'));

    if (packageJsonExists) {
      try {
        const content = await import('fs').then(fs => fs.promises.readFile(path.join(projectPath, 'package.json'), 'utf-8'));
        const pkg = JSON.parse(content);
        const deps = { ...pkg.dependencies, ...pkg.devDependencies };

        lines.push(`   语言: ${pkg.type === 'module' ? 'JavaScript (ESM)' : 'JavaScript'}`);

        if (deps.react) lines.push('   框架: React');
        if (deps.vue) lines.push('   框架: Vue');
        if (deps.angular) lines.push('   框架: Angular');
        if (deps.next) lines.push('   框架: Next.js');
        if (deps.express) lines.push('   框架: Express');
        if (deps.fastify) lines.push('   框架: Fastify');
        if (deps.typescript) lines.push('   TypeScript: ✅');
      } catch {
        lines.push('   无法解析 package.json');
      }
    } else if (tsconfigExists) {
      lines.push('   语言: TypeScript');
    } else if (cargoExists) {
      lines.push('   语言: Rust');
    } else if (requirementsExists) {
      lines.push('   语言: Python');
    } else {
      lines.push('   未知');
    }
    lines.push('');

    // 4. CLAUDE.md 检查
    const claudeMdExists = fileExists(path.join(projectPath, 'CLAUDE.md'));
    const claudeLocalMdExists = fileExists(path.join(projectPath, 'CLAUDE.local.md'));

    lines.push('📝 配置文件:');
    lines.push(`   CLAUDE.md: ${claudeMdExists ? '✅' : '❌'}`);
    lines.push(`   CLAUDE.local.md: ${claudeLocalMdExists ? '✅' : '❌'}`);
    lines.push('');

    // 5. MCP配置
    const mcpEnabled = fileExists(path.join(projectPath, 'mcp.json'));
    lines.push('🔌 MCP:');
    lines.push(`   配置: ${mcpEnabled ? '✅' : '❌'}`);
    lines.push('');

    return lines.join('\n');
  },
};

export default contextCommand;
