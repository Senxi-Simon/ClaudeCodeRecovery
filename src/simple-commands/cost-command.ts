/**
 * 成本统计命令
 * /cost [today|week|month|reset|预算] [options]
 */

import type { TextCommand } from './types.js';

interface CostStats {
  totalTokens: number;
  totalCost: number;
  promptTokens: number;
  completionTokens: number;
  cacheReads: number;
  cacheWrites: number;
  dailyStats: Array<{
    date: string;
    tokens: number;
    cost: number;
    requests: number;
  }>;
  budget?: {
    daily?: number;
    monthly?: number;
  };
}

const costStats: CostStats = {
  totalTokens: 1250000,
  totalCost: 8.75,
  promptTokens: 850000,
  completionTokens: 400000,
  cacheReads: 250000,
  cacheWrites: 75000,
  dailyStats: [
    { date: '2026-04-07', tokens: 450000, cost: 3.15, requests: 125 },
    { date: '2026-04-06', tokens: 380000, cost: 2.66, requests: 98 },
    { date: '2026-04-05', tokens: 420000, cost: 2.94, requests: 112 },
  ],
  budget: {
    daily: 10,
    monthly: 100,
  },
};

// Anthropic API pricing (approximate)
const PRICING = {
  prompt: 0.000003, // $3.00 per M tokens
  completion: 0.000015, // $15.00 per M tokens
  cacheRead: 0.0000003, // $0.30 per M tokens
  cacheWrite: 0.000003, // $3.00 per M tokens
};

const costCommand: TextCommand = {
  name: 'cost',
  description: '成本统计',
  aliases: ['usage', 'stats', 'billing'],
  type: 'text',
  execute: async (args: string) => {
    const parts = args.trim().split(/\s+/);
    const action = parts[0]?.toLowerCase() || 'today';

    switch (action) {
      case 'today': {
        const today = costStats.dailyStats[0];

        const lines: string[] = [];
        lines.push('💰 今日成本统计');
        lines.push('');
        lines.push(`日期: ${today.date}`);
        lines.push(`Token使用: ${(today.tokens / 1000).toFixed(1)}K`);
        lines.push(`成本: $${today.cost.toFixed(4)}`);
        lines.push(`API请求: ${today.requests}次`);

        if (costStats.budget?.daily) {
          const percent = (today.cost / costStats.budget.daily * 100).toFixed(1);
          lines.push('');
          lines.push(`📊 日预算: $${costStats.budget.daily} (${percent}%)`);
        }

        return lines.join('\n');
      }

      case 'week': {
        const weekStats = costStats.dailyStats.slice(0, 7);
        const weekTokens = weekStats.reduce((sum, d) => sum + d.tokens, 0);
        const weekCost = weekStats.reduce((sum, d) => sum + d.cost, 0);
        const weekRequests = weekStats.reduce((sum, d) => sum + d.requests, 0);

        const lines: string[] = [];
        lines.push('📅 本周成本统计');
        lines.push('');
        lines.push(`总Token: ${(weekTokens / 1000).toFixed(1)}K`);
        lines.push(`总成本: $${weekCost.toFixed(4)}`);
        lines.push(`总请求: ${weekRequests}次`);
        lines.push(`日均成本: $${(weekCost / weekStats.length).toFixed(4)}`);

        return lines.join('\n');
      }

      case 'month': {
        // 模拟月度数据
        const lines: string[] = [];
        lines.push('📆 本月成本统计 (预估)');
        lines.push('');
        lines.push(`总Token: ${(costStats.totalTokens / 1000).toFixed(1)}K`);
        lines.push(`总成本: $${costStats.totalCost.toFixed(4)}`);
        lines.push('');
        lines.push('Token分类:');
        lines.push(`  Prompt: ${(costStats.promptTokens / 1000).toFixed(1)}K ($${(costStats.promptTokens * PRICING.prompt).toFixed(4)})`);
        lines.push(`  Completion: ${(costStats.completionTokens / 1000).toFixed(1)}K ($${(costStats.completionTokens * PRICING.completion).toFixed(4)})`);

        if (costStats.budget?.monthly) {
          const percent = (costStats.totalCost / costStats.budget.monthly * 100).toFixed(1);
          lines.push('');
          lines.push(`📊 月预算: $${costStats.budget.monthly} (${percent}%)`);
        }

        return lines.join('\n');
      }

      case 'total': {
        const lines: string[] = [];
        lines.push('💎 总成本统计');
        lines.push('');
        lines.push(`总Token: ${(costStats.totalTokens / 1000).toFixed(1)}K`);
        lines.push(`总成本: $${costStats.totalCost.toFixed(4)}`);
        lines.push('');
        lines.push('Token使用:');
        lines.push(`  Prompt: ${(costStats.promptTokens / 1000).toFixed(1)}K`);
        lines.push(`  Completion: ${(costStats.completionTokens / 1000).toFixed(1)}K`);
        lines.push('');
        lines.push('缓存使用:');
        lines.push(`  Cache Read: ${(costStats.cacheReads / 1000).toFixed(1)}K`);
        lines.push(`  Cache Write: ${(costStats.cacheWrites / 1000).toFixed(1)}K`);

        return lines.join('\n');
      }

      case 'budget': {
        const budgetAction = parts[1]?.toLowerCase();
        const budgetValue = parseFloat(parts[2]);

        if (budgetAction === 'daily') {
          if (isNaN(budgetValue)) {
            return `❌ 无效预算值: ${parts[2]}`;
          }
          costStats.budget = costStats.budget || {};
          costStats.budget.daily = budgetValue;
          return `✅ 日预算已设置为: $${budgetValue}`;
        }

        if (budgetAction === 'monthly') {
          if (isNaN(budgetValue)) {
            return `❌ 无效预算值: ${parts[2]}`;
          }
          costStats.budget = costStats.budget || {};
          costStats.budget.monthly = budgetValue;
          return `✅ 月预算已设置为: $${budgetValue}`;
        }

        const lines: string[] = [];
        lines.push('💼 预算设置');
        lines.push('');
        lines.push(`日预算: ${costStats.budget?.daily ? '$' + costStats.budget.daily : '未设置'}`);
        lines.push(`月预算: ${costStats.budget?.monthly ? '$' + costStats.budget.monthly : '未设置'}`);
        lines.push('');
        lines.push('设置预算:');
        lines.push('  /cost budget daily <金额>');
        lines.push('  /cost budget monthly <金额>');

        return lines.join('\n');
      }

      case 'reset': {
        costStats.totalTokens = 0;
        costStats.totalCost = 0;
        costStats.promptTokens = 0;
        costStats.completionTokens = 0;
        costStats.dailyStats = [];

        return '✅ 成本统计已重置';
      }

      default: {
        return `📖 cost 用法:
  /cost today      - 今日统计
  /cost week      - 本周统计
  /cost month     - 本月统计
  /cost total     - 总统计
  /cost budget    - 查看/设置预算
  /cost reset     - 重置统计

别名: /usage, /stats, /billing

提示: 使用 /cost budget daily <金额> 设置日预算`;
      }
    }
  },
};

export default costCommand;
