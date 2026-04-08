#!/usr/bin/env bun

/**
 * 测试Ink组件
 * 验证基础终端UI功能
 */

import React from 'react';
import { render, Text, Box, Button, Link } from '../ink.js';

const TestComponents = () => {
  return (
    <Box flexDirection="column" padding={1}>
      <Box borderStyle="single" padding={1} marginBottom={1}>
        <Text color="cyan" bold>
          🎨 Ink 组件测试
        </Text>
      </Box>

      <Box flexDirection="column" marginBottom={2}>
        <Text bold>基础文本样式：</Text>
        <Box flexDirection="row" marginTop={1}>
          <Text color="red">红色文本</Text>
          <Text color="gray"> | </Text>
          <Text color="green" bold>绿色粗体</Text>
          <Text color="gray"> | </Text>
          <Text color="blue" italic>蓝色斜体</Text>
          <Text color="gray"> | </Text>
          <Text backgroundColor="yellow" color="black">黄色背景</Text>
        </Box>
      </Box>

      <Box flexDirection="column" marginBottom={2}>
        <Text bold>布局测试：</Text>
        <Box
          flexDirection="row"
          justifyContent="space-between"
          alignItems="center"
          padding={1}
          marginTop={1}
        >
          <Text>左对齐</Text>
          <Text bold>居中对齐</Text>
          <Text>右对齐</Text>
        </Box>
      </Box>

      <Box flexDirection="column" marginBottom={2}>
        <Text bold>按钮测试：</Text>
        <Box flexDirection="row" marginTop={1} gap={2}>
          <Button
            onAction={() => console.log('确认按钮点击')}
          >
            确认
          </Button>
          <Button
            onAction={() => console.log('取消按钮点击')}
          >
            取消
          </Button>
          <Button
            onAction={() => console.log('危险按钮点击')}
          >
            危险
          </Button>
        </Box>
      </Box>

      <Box flexDirection="column" marginBottom={2}>
        <Text bold>链接测试：</Text>
        <Box flexDirection="column" marginTop={1} gap={1}>
          <Link url="https://github.com/anthropics/claude">GitHub 仓库</Link>
          <Link url="https://claude.ai">Claude 官网</Link>
        </Box>
      </Box>

      <Box borderStyle="single" padding={1} marginTop={1}>
        <Text color="gray">
          Ink 框架展示：
        </Text>
        <Text color="gray">
          - 布局系统（flexbox）
        </Text>
        <Text color="gray">
          - 文本样式（颜色、粗细、斜体等）
        </Text>
        <Text color="gray">
          - 组件系统（Button、Link、Box、Text）
        </Text>
      </Box>
    </Box>
  );
};

async function main() {
  console.log();
  const { unmount } = render(<TestComponents />);

  // 简单的延迟以确保渲染完成
  await new Promise((resolve) => setTimeout(resolve, 200));

  unmount();
  console.log();
}

main().catch((error) => {
  console.error('错误:', error);
  process.exit(1);
});
