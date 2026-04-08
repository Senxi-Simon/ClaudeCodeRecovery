/**
 * 顾问/建议命令
 * /advisor [category] [--detailed]
 */

import type { TextCommand } from './types.js';

interface Advice {
  category: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
}

const advisorData: Record<string, Advice[]> = {
  performance: [
    {
      category: 'Performance',
      title: '使用缓存',
      description: '对于频繁访问的数据，考虑使用缓存机制减少重复计算',
      priority: 'high',
    },
    {
      category: 'Performance',
      title: '懒加载',
      description: '对于大型列表或复杂组件，使用懒加载提高首屏渲染速度',
      priority: 'medium',
    },
    {
      category: 'Performance',
      title: '代码分割',
      description: '将大型应用拆分为小块，按需加载',
      priority: 'medium',
    },
  ],
  security: [
    {
      category: 'Security',
      title: '输入验证',
      description: '始终验证和清理用户输入，防止注入攻击',
      priority: 'high',
    },
    {
      category: 'Security',
      title: '敏感信息',
      description: '不要在代码中硬编码敏感信息，使用环境变量',
      priority: 'high',
    },
    {
      category: 'Security',
      title: '依赖更新',
      description: '定期更新依赖包，修复已知漏洞',
      priority: 'medium',
    },
  ],
  codeQuality: [
    {
      category: 'Code Quality',
      title: '代码审查',
      description: '提交前进行代码审查，提高代码质量',
      priority: 'high',
    },
    {
      category: 'Code Quality',
      title: '测试覆盖',
      description: '编写单元测试和集成测试，保持高测试覆盖率',
      priority: 'high',
    },
    {
      category: 'Code Quality',
      title: '文档注释',
      description: '为公共API和复杂逻辑添加文档注释',
      priority: 'low',
    },
  ],
  git: [
    {
      category: 'Git',
      title: '有意义的提交信息',
      description: '提交信息应清晰描述做了什么和为什么',
      priority: 'high',
    },
    {
      category: 'Git',
      title: '频繁提交',
      description: '小而频繁的提交比大批量提交更好管理',
      priority: 'medium',
    },
    {
      category: 'Git',
      title: '使用分支',
      description: '新功能使用分支开发，完成后再合并',
      priority: 'medium',
    },
  ],
  general: [
    {
      category: 'General',
      title: '定期备份',
      description: '定期备份重要数据和工作',
      priority: 'high',
    },
    {
      category: 'General',
      title: '了解工具',
      description: '深入了解您使用的工具，提高效率',
      priority: 'medium',
    },
  ],
};

const advisorCommand: TextCommand = {
  name: 'advisor',
  description: '开发顾问建议',
  aliases: ['advice', 'tips', 'suggest'],
  type: 'text',
  execute: async (args: string) => {
    const parts = args.trim().split(/\s+/);
    const category = parts[0]?.toLowerCase();
    const detailed = args.includes('--detailed') || args.includes('-d');

    const lines: string[] = [];
    lines.push('💡 Claude Code 开发顾问');
    lines.push('');

    // 如果指定了分类，显示该分类的建议
    if (category && advisorData[category]) {
      const advices = advisorData[category];

      lines.push(`📂 ${category.toUpperCase()} 建议:`);
      lines.push('');

      for (const advice of advices) {
        const icon = advice.priority === 'high' ? '🔴' :
                     advice.priority === 'medium' ? '🟡' : '🟢';
        lines.push(`  ${icon} ${advice.title}`);

        if (detailed) {
          lines.push(`     ${advice.description}`);
          lines.push('');
        }
      }

      return lines.join('\n');
    }

    // 显示所有分类
    lines.push('📋 可用建议分类:');
    lines.push('');

    for (const [cat, advices] of Object.entries(advisorData)) {
      const highCount = advices.filter(a => a.priority === 'high').length;
      lines.push(`  📁 ${cat.padEnd(15)} (${advices.length}条建议, ${highCount}个高优先级)`);
    }

    lines.push('');
    lines.push('💡 使用 /advisor <category> 查看建议');
    lines.push('💡 使用 /advisor <category> --detailed 查看详情');

    // 随机显示一条高优先级建议
    const allHighPriority = Object.values(advisorData)
      .flat()
      .filter(a => a.priority === 'high');

    if (allHighPriority.length > 0) {
      const randomAdvice = allHighPriority[Math.floor(Math.random() * allHighPriority.length)];
      lines.push('');
      lines.push('🎯 今日推荐:');
      lines.push(`   ${randomAdvice.title}`);
      lines.push(`   ${randomAdvice.description}`);
    }

    return lines.join('\n');
  },
};

export default advisorCommand;
