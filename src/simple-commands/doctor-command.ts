/**
 * 健康检查命令
 * /doctor [options]
 */

import type { TextCommand } from './types.js';
import { gitService } from '../services/gitService.js';
import { configService } from '../services/configService.js';
import { authService } from '../services/authService.js';

interface HealthIssue {
  severity: 'error' | 'warning' | 'info';
  category: string;
  message: string;
  suggestion?: string;
}

const doctorCommand: TextCommand = {
  name: 'doctor',
  description: '健康检查',
  aliases: ['check', 'diagnose', 'health'],
  type: 'text',
  execute: async (args: string) => {
    const issues: HealthIssue[] = [];

    // 检查 Git 状态
    try {
      const isRepo = await gitService.isGitRepo();
      if (!isRepo) {
        issues.push({
          severity: 'warning',
          category: 'Git',
          message: '当前目录不是 Git 仓库',
          suggestion: '使用 /git init 初始化仓库',
        });
      }
    } catch {
      issues.push({
        severity: 'error',
        category: 'Git',
        message: '无法执行 Git 命令',
        suggestion: '确保已安装 Git',
      });
    }

    // 检查认证状态
    const isAuth = authService.isAuthenticated();
    if (!isAuth) {
      issues.push({
        severity: 'info',
        category: 'Auth',
        message: '未登录',
        suggestion: '使用 /login 登录',
      });
    }

    // 检查配置
    const model = configService.get('model');
    if (!model) {
      issues.push({
        severity: 'warning',
        category: 'Config',
        message: '未设置模型',
        suggestion: '使用 /model <model-id> 设置模型',
      });
    }

    // 检查 Node/Bun 版本
    const nodeVersion = process.version;
    issues.push({
      severity: 'info',
      category: 'Environment',
      message: `运行时: ${nodeVersion}`,
    });

    // 统计问题
    const errors = issues.filter(i => i.severity === 'error').length;
    const warnings = issues.filter(i => i.severity === 'warning').length;
    const infos = issues.filter(i => i.severity === 'info').length;

    const lines: string[] = [];
    lines.push('🔍 Claude Code 健康检查');
    lines.push('');
    lines.push(`📊 检查结果:`);
    lines.push(`   错误: ${errors}`);
    lines.push(`   警告: ${warnings}`);
    lines.push(`   信息: ${infos}`);
    lines.push('');

    if (issues.length === 0) {
      lines.push('✅ 所有检查通过！');
      return lines.join('\n');
    }

    lines.push('📋 问题列表:');
    lines.push('');

    for (const issue of issues) {
      const icon = issue.severity === 'error' ? '❌' :
                   issue.severity === 'warning' ? '⚠️' : 'ℹ️';
      lines.push(`  ${icon} [${issue.category}] ${issue.message}`);
      if (issue.suggestion) {
        lines.push(`     💡 ${issue.suggestion}`);
      }
    }

    lines.push('');
    lines.push('✨ 检查完成');

    return lines.join('\n');
  },
};

export default doctorCommand;
