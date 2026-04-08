#!/usr/bin/env bun

/**
 * 简化版测试入口点
 * 用于验证自定义简化组件
 */

import React from 'react';
import { render, Text, Box } from 'ink';

const TestApp = () => {
  return (
    <Box flexDirection="column" padding={1}>
      <Text bold color="blue">
        🚀 简化组件测试
      </Text>

      <Box marginTop={1}>
        <Text>
          测试 Box 和 Text 组件（使用标准Ink库）...
        </Text>
      </Box>

      <Box marginTop={1} padding={1} borderStyle="single">
        <Text>
          这是一个带边框的盒子
        </Text>
      </Box>

      <Box marginTop={1}>
        <Text bold>粗体</Text>
        <Text> | </Text>
        <Text italic>斜体</Text>
        <Text> | </Text>
        <Text underline>下划线</Text>
      </Box>

      <Box marginTop={1}>
        <Text color="green">绿色</Text>
        <Text> | </Text>
        <Text color="yellow">黄色</Text>
        <Text> | </Text>
        <Text color="red">红色</Text>
      </Box>

      <Box marginTop={2}>
        <Text dimColor>
          测试完成！标准Ink组件正常工作。
        </Text>
      </Box>
    </Box>
  );
};

async function main() {
  console.log();

  const { unmount } = render(<TestApp />);

  await new Promise(resolve => setTimeout(resolve, 500));

  unmount();
  console.log();
}

main().catch(error => {
  console.error('错误:', error);
  process.exit(1);
});
