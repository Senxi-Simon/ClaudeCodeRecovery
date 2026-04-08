import type { TextCommand } from './types.js';

const agent: TextCommand = {
  name: 'agent',
  type: 'text',
  description: '智能体管理命令',
  aliases: ['ag', 'agents'],
  execute: (args) => {
    const [subcommand, ...subargs] = args.split(' ');

    switch (subcommand) {
      case 'list':
      case 'ls':
        return `可用智能体:
  - default (默认): 通用编程助手
  - code-reviewer: 代码审查专家
  - architect: 架构设计师
  - tester: 测试工程师
  - teacher: 编程导师
使用: /agent list`;

      case 'use':
      case 'switch':
        const agentName = subargs[0];
        if (!agentName) {
          return '请指定智能体名称: /agent use <名称>';
        }
        const validAgents = ['default', 'code-reviewer', 'architect', 'tester', 'teacher'];
        if (!validAgents.includes(agentName)) {
          return `未知智能体: ${agentName}
可用智能体: ${validAgents.join(', ')}`;
        }
        return `已切换到智能体: ${agentName}`;

      case 'info':
        const infoName = subargs[0];
        if (!infoName) {
          return '请指定智能体名称: /agent info <名称>';
        }
        const agentInfo: Record<string, string> = {
          'default': '通用编程助手 - 适用于各种编程任务',
          'code-reviewer': '代码审查专家 - 专注于代码质量和最佳实践',
          'architect': '架构设计师 - 擅长系统设计和架构决策',
          'tester': '测试工程师 - 专注于测试策略和质量保证',
          'teacher': '编程导师 - 适合学习和教学场景'
        };
        if (agentInfo[infoName]) {
          return `智能体: ${infoName}
${agentInfo[infoName]}`;
        }
        return `未知智能体: ${infoName}`;

      default:
        return `智能体管理命令:
  /agent list (ls)       - 列出所有可用智能体
  /agent use (switch) <名称> - 切换到指定智能体
  /agent info <名称>    - 查看智能体详细信息`;
    }
  }
};

export default agent;
