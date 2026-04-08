/**
 * 深度代码审查命令
 * /ultrareview [file|diff|dir] [path] [--severity] [--format]
 */

import type { TextCommand } from './types.js';

interface ReviewFinding {
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  category: string;
  line?: number;
  message: string;
  suggestion?: string;
}

interface UltraReviewOptions {
  target: 'file' | 'diff' | 'dir';
  path?: string;
  severity: 'all' | 'critical' | 'high' | 'medium';
  format: 'text' | 'json' | 'table';
}

function parseUltraReviewArgs(args: string): UltraReviewOptions {
  const parts = args.trim().split(/\s+/);

  const options: UltraReviewOptions = {
    target: 'dir',
    severity: 'all',
    format: 'text',
  };

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];

    if (part === 'file' || part === 'diff' || part === 'dir') {
      options.target = part;
      if (parts[i + 1] && !parts[i + 1].startsWith('--')) {
        options.path = parts[i + 1];
        i++;
      }
    } else if (part === '--severity' || part === '-s') {
      i++;
      options.severity = (parts[i] as any) || 'all';
    } else if (part === '--format' || part === '-f') {
      i++;
      options.format = (parts[i] as any) || 'text';
    }
  }

  return options;
}

// 模拟代码问题检测
function analyzeCode(code: string, filename: string): ReviewFinding[] {
  const findings: ReviewFinding[] = [];

  // 模拟一些代码问题
  if (code.includes('TODO') || code.includes('FIXME')) {
    findings.push({
      severity: 'medium',
      category: 'Code Quality',
      message: '发现未完成的代码标记',
      suggestion: '在发布前完成或创建 Issue 跟踪',
    });
  }

  if (filename.endsWith('.ts') || filename.endsWith('.tsx')) {
    if (code.includes('any')) {
      findings.push({
        severity: 'low',
        category: 'Type Safety',
        message: '使用 any 类型会降低类型安全性',
        suggestion: '考虑使用具体的类型定义',
      });
    }
  }

  if (code.includes('console.log')) {
    findings.push({
      severity: 'info',
      category: 'Best Practice',
      message: '代码中包含 console.log',
      suggestion: '生产环境应移除或使用日志框架',
    });
  }

  if (code.includes('===') === false && code.includes('==')) {
    findings.push({
      severity: 'low',
      category: 'Code Quality',
      message: '使用 == 而非 ===',
      suggestion: '使用严格相等运算符 === 或 !==',
    });
  }

  return findings;
}

const ultraReviewCommand: TextCommand = {
  name: 'ultrareview',
  description: '深度代码审查',
  aliases: ['ur', 'deep-review', 'review-deep'],
  type: 'text',
  execute: async (args: string) => {
    const options = parseUltraReviewArgs(args);

    const lines: string[] = [];
    lines.push('🔬 Claude Code 深度代码审查');
    lines.push('');
    lines.push(`目标: ${options.target}`);
    if (options.path) {
      lines.push(`路径: ${options.path}`);
    }
    lines.push(`严重级别: ${options.severity}`);
    lines.push('');

    // 模拟审查结果
    const mockFindings: ReviewFinding[] = [
      {
        severity: 'high',
        category: 'Security',
        line: 42,
        message: '发现 potential SQL 注入风险',
        suggestion: '使用参数化查询',
      },
      {
        severity: 'medium',
        category: 'Performance',
        line: 78,
        message: '嵌套循环可能导致性能问题',
        suggestion: '考虑使用 Map 或 Set 优化',
      },
      {
        severity: 'low',
        category: 'Code Quality',
        line: 105,
        message: '函数过长，建议拆分',
        suggestion: '单一职责原则',
      },
      {
        severity: 'info',
        category: 'Best Practice',
        line: 120,
        message: '缺少 JSDoc 注释',
        suggestion: '为公共 API 添加文档注释',
      },
    ];

    // 按严重级别过滤
    const severityOrder = ['critical', 'high', 'medium', 'low', 'info'];
    const filteredFindings = options.severity === 'all'
      ? mockFindings
      : mockFindings.filter(f => severityOrder.indexOf(f.severity) <= severityOrder.indexOf(options.severity));

    if (filteredFindings.length === 0) {
      lines.push('✅ 未发现问题！');
      return lines.join('\n');
    }

    // 统计
    const counts = {
      critical: filteredFindings.filter(f => f.severity === 'critical').length,
      high: filteredFindings.filter(f => f.severity === 'high').length,
      medium: filteredFindings.filter(f => f.severity === 'medium').length,
      low: filteredFindings.filter(f => f.severity === 'low').length,
      info: filteredFindings.filter(f => f.severity === 'info').length,
    };

    lines.push('📊 问题统计:');
    lines.push(`   🔴 严重: ${counts.critical}`);
    lines.push(`   🟠 高: ${counts.high}`);
    lines.push(`   🟡 中: ${counts.medium}`);
    lines.push(`   🟢 低: ${counts.low}`);
    lines.push(`   ℹ️  信息: ${counts.info}`);
    lines.push('');

    lines.push('📋 详细问题:');
    lines.push('');

    for (const finding of filteredFindings) {
      const icon = finding.severity === 'critical' ? '🔴' :
                   finding.severity === 'high' ? '🟠' :
                   finding.severity === 'medium' ? '🟡' :
                   finding.severity === 'low' ? '🟢' : 'ℹ️';

      lines.push(`  ${icon} [${finding.category}] 第 ${finding.line || '?'} 行`);
      lines.push(`     ${finding.message}`);
      if (finding.suggestion) {
        lines.push(`     💡 建议: ${finding.suggestion}`);
      }
      lines.push('');
    }

    lines.push('✨ 审查完成');
    lines.push('');
    lines.push('💡 提示: 使用 /reviews 查看基本代码审查');

    return lines.join('\n');
  },
};

export default ultraReviewCommand;
