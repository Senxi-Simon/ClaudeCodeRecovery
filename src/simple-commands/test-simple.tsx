#!/usr/bin/env bun

/**
 * 简单的命令系统测试程序
 */

import React from 'react';
import { render, Text, Box } from 'ink';

import { registerCommand, executeTextCommand, parseCommand, getCommand, getVisibleCommands } from './commands.js';
import version from './version-command.js';
import help from './help-command.js';

// 注册测试命令
registerCommand(version);
registerCommand(help);

const TestApp: React.FC = () => {
  return (
    <Box flexDirection="column" padding={1}>
      <Box borderStyle="single" padding={1} marginBottom={1}>
        <Text bold color="blue">📋 简化版Claude Code命令系统测试</Text>
      </Box>

      <Box flexDirection="column" marginBottom={1}>
        <Text bold color="green">已注册的命令:</Text>
        {getVisibleCommands().map(cmd => (
          <Text key={cmd.name}>
            {'  • '}
            <Text color="cyan">{cmd.name}</Text>
            {cmd.aliases && cmd.aliases.length > 0 && (
              <Text color="gray"> ({cmd.aliases.join(', ')})</Text>
            )}
            {' - '}
            <Text dimColor>{cmd.description}</Text>
          </Text>
        ))}
      </Box>

      <Box flexDirection="column" marginBottom={1}>
        <Text bold color="cyan">测试命令执行:</Text>
        <Box marginTop={1}>
          <Text>  测试 /help 命令: </Text>
          <Text color="gray">(输出示例)</Text>
        </Box>
      </Box>

      <Box borderStyle="single" padding={1} marginBottom={1}>
        <Text dimColor>使用方法:</Text>
        <Text>  • 在实际应用中, 你可以输入 "/help" 或 "/version" 来执行命令</Text>
        <Text>  • 这个测试程序展示了命令系统的核心架构</Text>
      </Box>
    </Box>
  );
};

async function main() {
  console.log();

  const { unmount } = render(<TestApp />);

  await new Promise(resolve => setTimeout(resolve, 3000));

  unmount();
  console.log();
  console.log('命令系统架构测试完成！');
}

main().catch(console.error);
