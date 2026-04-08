#!/usr/bin/env bun

/**
 * React 交互式命令测试
 */

import React from 'react';
import { render, Box, Text } from 'ink';
import { registerCommand } from './commands.js';
import confirmCmd from './confirm-command.tsx';
import selectCmd from './select-command.tsx';
import progressCmd from './progress-command.tsx';

// 注册React命令
registerCommand(confirmCmd);
registerCommand(selectCmd);
registerCommand(progressCmd);

function TestApp() {
  return (
    <Box flexDirection="column" padding={1}>
      <Text bold color="cyan">🧪 React 交互式命令测试</Text>
      <Text>测试日期: 2026-04-10</Text>

      <Box marginTop={2} gap={1}>
        <Text>可用命令:</Text>
        <Text color="green">  /confirm</Text>
        <Text color="gray">    - 确认对话框</Text>
      </Box>
      <Box gap={1}>
        <Text></Text>
        <Text color="green">  /select</Text>
        <Text color="gray">    - 选择列表</Text>
      </Box>
      <Box gap={1}>
        <Text></Text>
        <Text color="green">  /progress</Text>
        <Text color="gray">  - 进度条</Text>
      </Box>

      <Box marginTop={2} borderStyle="single" padding={1}>
        <Text dimColor>这些命令会渲染交互式React组件</Text>
        <Text dimColor>使用方向键和Enter键进行交互</Text>
      </Box>
    </Box>
  );
}

async function main() {
  console.log();
  const { unmount } = render(<TestApp />);

  // 等待一段时间让用户看到信息
  await new Promise(resolve => setTimeout(resolve, 2000));

  unmount();
  console.log('\n✅ React 命令测试完成\n');
}

main().catch(error => {
  console.error('测试失败:', error);
  process.exit(1);
});
