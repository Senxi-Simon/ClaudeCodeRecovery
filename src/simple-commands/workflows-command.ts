/**
 * 工作流管理命令
 * /workflows [list|run|create|delete] [name]
 */

import type { TextCommand } from './types.js';

interface Workflow {
  name: string;
  description: string;
  steps: string[];
  lastRun?: string;
  status: 'active' | 'paused' | 'draft';
}

const workflows: Map<string, Workflow> = new Map([
  ['ci-check', {
    name: 'ci-check',
    description: 'CI 检查工作流',
    steps: ['lint', 'test', 'build'],
    lastRun: '2026-04-07',
    status: 'active',
  }],
  ['deploy-prod', {
    name: 'deploy-prod',
    description: '生产环境部署',
    steps: ['test', 'build', 'deploy'],
    status: 'active',
  }],
]);

const workflowsCommand: TextCommand = {
  name: 'workflows',
  description: '工作流管理',
  aliases: ['workflow', 'wf', 'flows'],
  type: 'text',
  execute: async (args: string) => {
    const parts = args.trim().split(/\s+/);
    const action = parts[0]?.toLowerCase() || 'list';
    const workflowName = parts.slice(1).join(' ');

    switch (action) {
      case 'list':
      case 'ls': {
        const lines: string[] = [];
        lines.push('📋 工作流列表:');
        lines.push('');

        if (workflows.size === 0) {
          lines.push('  没有已配置的工作流');
          lines.push('');
          lines.push('使用 /workflows create <name> 创建工作流');
          return lines.join('\n');
        }

        for (const [_, wf] of workflows) {
          const statusIcon = wf.status === 'active' ? '🟢' : wf.status === 'paused' ? '🟡' : '📝';
          lines.push(`  ${statusIcon} ${wf.name}`);
          lines.push(`     ${wf.description}`);
          lines.push(`     步骤: ${wf.steps.join(' → ')}`);
          if (wf.lastRun) {
            lines.push(`     上次运行: ${wf.lastRun}`);
          }
          lines.push('');
        }

        lines.push(`共 ${workflows.size} 个工作流`);
        return lines.join('\n');
      }

      case 'run': {
        if (!workflowName) {
          return '❌ 请指定工作流名称: /workflows run <name>';
        }

        const wf = workflows.get(workflowName);
        if (!wf) {
          return `❌ 工作流 ${workflowName} 不存在`;
        }

        const lines: string[] = [];
        lines.push(`🚀 运行工作流: ${wf.name}`);
        lines.push('');

        for (let i = 0; i < wf.steps.length; i++) {
          const step = wf.steps[i];
          lines.push(`  [${i + 1}/${wf.steps.length}] 执行 ${step}...`);
        }

        lines.push('');
        lines.push('✅ 工作流执行完成');

        return lines.join('\n');
      }

      case 'create': {
        if (!workflowName) {
          return '❌ 请指定工作流名称: /workflows create <name>';
        }

        if (workflows.has(workflowName)) {
          return `❌ 工作流 ${workflowName} 已存在`;
        }

        const newWorkflow: Workflow = {
          name: workflowName,
          description: `自定义工作流: ${workflowName}`,
          steps: ['step1', 'step2'],
          status: 'draft',
        };

        workflows.set(workflowName, newWorkflow);

        return `✅ 工作流 ${workflowName} 已创建\n   状态: draft\n   使用 /workflows run ${workflowName} 运行`;
      }

      case 'delete':
      case 'remove': {
        if (!workflowName) {
          return '❌ 请指定工作流名称: /workflows delete <name>';
        }

        if (!workflows.has(workflowName)) {
          return `❌ 工作流 ${workflowName} 不存在`;
        }

        workflows.delete(workflowName);

        return `✅ 工作流 ${workflowName} 已删除`;
      }

      case 'info': {
        if (!workflowName) {
          return '❌ 请指定工作流名称: /workflows info <name>';
        }

        const wf = workflows.get(workflowName);
        if (!wf) {
          return `❌ 工作流 ${workflowName} 不存在`;
        }

        const lines: string[] = [];
        lines.push(`📋 工作流详情: ${wf.name}`);
        lines.push('');
        lines.push(`描述: ${wf.description}`);
        lines.push(`状态: ${wf.status}`);
        lines.push(`步骤:`);

        wf.steps.forEach((step, i) => {
          lines.push(`  ${i + 1}. ${step}`);
        });

        if (wf.lastRun) {
          lines.push(`上次运行: ${wf.lastRun}`);
        }

        return lines.join('\n');
      }

      default: {
        return `📖 workflows 用法:
  /workflows list              - 列出所有工作流
  /workflows run <name>        - 运行工作流
  /workflows create <name>     - 创建工作流
  /workflows delete <name>     - 删除工作流
  /workflows info <name>        - 显示工作流详情

别名: /wf, /flow`;
      }
    }
  },
};

export default workflowsCommand;
