#!/usr/bin/env bun

/**
 * config命令测试程序
 */

import React from 'react';
import { render, Text, Box } from 'ink';

import { registerCommand, executeTextCommand } from './commands.js';
import config from './config-command.js';

// 注册命令
registerCommand(config);

const TestApp: React.FC = () => {
  return (
    <Box flexDirection="column" padding={1}>
      <Box borderStyle="single" padding={1} marginBottom={1}>
        <Text bold color="blue">📋 配置命令测试</Text>
      </Box>

      <Box marginBottom={1}>
        <Text color="cyan">测试 config 命令:</Text>
      </Box>

      <Box marginBottom={1}>
        <Text> /config list</Text>
        <Text color="gray"> 列出所有配置选项</Text>
      </Box>

      <Box marginBottom={1}>
        <Text> /config theme=dark</Text>
        <Text color="gray"> 设置主题为暗色</Text>
      </Box>

      <Box marginBottom={1}>
        <Text> /config api_key</Text>
        <Text color="gray"> 显示API密钥</Text>
      </Box>

      <Box borderStyle="single" padding={1} marginBottom={1}>
        <Text color="dim">这个测试展示了config命令的简化版本</Text>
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

  // 直接测试命令
  console.log('=== 命令执行测试 ===');
  const listResult = await executeTextCommand('config', 'list');
  console.log(listResult);
  console.log();

  const setResult = await executeTextCommand('config', 'theme=dark');
  console.log(setResult);
}

main().catch(console.error);
