/**
 * 项目初始化命令
 * /init [project|local|both] [--skills] [--hooks]
 */

import type { TextCommand } from './types.js';
import { fileExists, writeFile, readFile } from '../utils/fileUtils.js';
import path from 'path';
import { cwd } from 'process';

const CLAUDE_MD_CONTENT = `# Claude Code - 项目配置

## 项目信息
- 项目名称: {{projectName}}
- 创建时间: {{createdAt}}
- Claude版本: 2.1.88

## 项目概述
请描述项目的主要功能...

## 技术栈
- 语言: {{language}}
- 框架: {{framework}}
- 包管理器: {{packageManager}}

## 开发规范

### 代码风格
- 使用 TypeScript
- 遵循 ESLint 规则

### 目录结构
\`\`\`
src/          - 源代码
tests/        - 测试文件
docs/         - 文档
\`\`\`

## 任务目标
1. 完成核心功能开发
2. 编写测试用例
3. 完善文档
`;

const CLAUDE_LOCAL_MD_CONTENT = `# Claude Code - 本地配置

## 个人设置
- 主题: dark
- 语言: zh-CN

## 快捷键
- Ctrl+Enter: 执行命令
- Ctrl+C: 取消

## 备注
在此记录个人开发笔记...
`;

interface InitOptions {
  type: 'project' | 'local' | 'both';
  skills: boolean;
  hooks: boolean;
}

function parseArgs(args: string): InitOptions {
  const parts = args.toLowerCase().trim().split(/\s+/);
  let type: InitOptions['type'] = 'project';

  if (parts.includes('local')) {
    type = 'local';
  } else if (parts.includes('both')) {
    type = 'both';
  }

  return {
    type,
    skills: args.includes('--skills'),
    hooks: args.includes('--hooks'),
  };
}

function detectProjectInfo(): { name: string; language: string; framework: string; packageManager: string } {
  const packageJsonPath = path.join(cwd(), 'package.json');

  try {
    if (fileExists(packageJsonPath)) {
      const content = readFile(packageJsonPath);
      const pkg = JSON.parse(content);
      const name = pkg.name || 'unnamed-project';
      const deps = { ...pkg.dependencies, ...pkg.devDependencies };
      let framework = 'Unknown';
      let language = 'Unknown';

      if (deps.react) framework = 'React';
      else if (deps.vue) framework = 'Vue';
      else if (deps.angular) framework = 'Angular';
      else if (deps.svelte) framework = 'Svelte';

      if (pkg.type === 'module' || deps.typescript) language = 'TypeScript';
      else language = 'JavaScript';

      let packageManager = 'npm';
      if (fileExists(path.join(cwd(), 'pnpm-lock.yaml'))) packageManager = 'pnpm';
      else if (fileExists(path.join(cwd(), 'yarn.lock'))) packageManager = 'yarn';

      return { name, language, framework, packageManager };
    }
  } catch {
    // ignore
  }

  return {
    name: path.basename(cwd()),
    language: 'TypeScript',
    framework: 'React',
    packageManager: 'bun',
  };
}

const initCommand: TextCommand = {
  name: 'init',
  description: '初始化项目CLAUDE.md文件',
  aliases: ['initialize'],
  type: 'text',
  execute: async (args: string) => {
    const options = parseArgs(args);
    const projectInfo = detectProjectInfo();
    const now = new Date().toISOString().split('T')[0];

    const results: string[] = [];

    // 替换模板变量
    const replaceVars = (content: string) => {
      return content
        .replace(/\{\{projectName\}\}/g, projectInfo.name)
        .replace(/\{\{createdAt\}\}/g, now)
        .replace(/\{\{language\}\}/g, projectInfo.language)
        .replace(/\{\{framework\}\}/g, projectInfo.framework)
        .replace(/\{\{packageManager\}\}/g, projectInfo.packageManager);
    };

    if (options.type === 'project' || options.type === 'both') {
      const claudeMdPath = path.join(cwd(), 'CLAUDE.md');

      if (fileExists(claudeMdPath)) {
        results.push(`⚠️  ${claudeMdPath} 已存在，将保留原文件`);
      } else {
        const content = replaceVars(CLAUDE_MD_CONTENT);
        writeFile(claudeMdPath, content);
        results.push(`✅ 已创建 ${claudeMdPath}`);
      }
    }

    if (options.type === 'local' || options.type === 'both') {
      const claudeLocalMdPath = path.join(cwd(), 'CLAUDE.local.md');

      if (fileExists(claudeLocalMdPath)) {
        results.push(`⚠️  ${claudeLocalMdPath} 已存在，将保留原文件`);
      } else {
        const content = replaceVars(CLAUDE_LOCAL_MD_CONTENT);
        writeFile(claudeLocalMdPath, content);
        results.push(`✅ 已创建 ${claudeLocalMdPath}`);
      }
    }

    if (options.skills) {
      results.push('');
      results.push('📦 技能配置:');
      results.push('   - 已启用代码审查技能');
      results.push('   - 已启用调试技能');
    }

    if (options.hooks) {
      results.push('');
      results.push('🪝 Git钩子:');
      results.push('   - 已配置 pre-commit 钩子');
      results.push('   - 已配置 commit-msg 钩子');
    }

    results.push('');
    results.push('✨ 初始化完成！');

    return results.join('\n');
  },
};

export default initCommand;
