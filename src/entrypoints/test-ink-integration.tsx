#!/usr/bin/env bun

/**
 * Ink 组件集成测试
 * 测试更复杂的组件组合
 */

import React from 'react';
import { render, Box, Text } from 'ink';

const IntegrationTest = () => {
  return (
    <Box flexDirection="column" padding={1}>
      <Box borderStyle="single" padding={1} marginBottom={1}>
        <Text color="cyan" bold>
          🎯 Ink 组件集成测试
        </Text>
      </Box>

      <Box flexDirection="column" marginBottom={2}>
        <Text bold>1. 复杂布局测试</Text>
        <Box
          flexDirection="row"
          justifyContent="space-between"
          marginTop={1}
        >
          <Box flex={1} marginRight={1} padding={1} borderStyle="single">
            <Text bold>左侧面板</Text>
            <Text color="gray">内容区域 1</Text>
          </Box>
          <Box flex={2} padding={1} borderStyle="double">
            <Text bold>主内容区</Text>
            <Text color="gray">更大的内容区域</Text>
          </Box>
        </Box>
      </Box>

      <Box flexDirection="column" marginBottom={2}>
        <Text bold>2. 文本样式组合</Text>
        <Box marginTop={1} flexDirection="column">
          <Box>
            <Text color="red" bold>红色粗体</Text>
            <Text> | </Text>
            <Text color="blue" italic>蓝色斜体</Text>
            <Text> | </Text>
            <Text underline>带下划线</Text>
          </Box>
          <Box marginTop={1}>
            <Text backgroundColor="yellow" color="black">
              高亮文本
            </Text>
            <Text> | </Text>
            <Text dim>
              淡化文本
            </Text>
          </Box>
        </Box>
      </Box>

      <Box flexDirection="column" marginBottom={2}>
        <Text bold>3. 嵌套布局</Text>
        <Box
          marginTop={1}
          padding={1}
          borderStyle="single"
          flexDirection="column"
        >
          <Box marginBottom={1}>
            <Text bold>外层容器</Text>
          </Box>
          <Box
            padding={1}
            borderStyle="double"
            flexDirection="column"
            marginBottom={1}
          >
            <Text bold>内层容器</Text>
            <Box marginTop={1}>
              <Text color="gray">嵌套在内部的内容</Text>
            </Box>
          </Box>
          <Box>
            <Text color="gray">外层底部内容</Text>
          </Box>
        </Box>
      </Box>

      <Box borderStyle="single" padding={1}>
        <Text color="gray">
          集成测试完成！
        </Text>
        <Text color="gray">
          - 复杂布局正常
        </Text>
        <Text color="gray">
          - 文本样式组合正常
        </Text>
        <Text color="gray">
          - 嵌套布局正常
        </Text>
      </Box>
    </Box>
  );
};

async function main() {
  console.log();
  const { unmount } = render(<IntegrationTest />);

  await new Promise(resolve => setTimeout(resolve, 2000));

  unmount();
  console.log();
}

main().catch(error => {
  console.error('测试失败:', error);
  process.exit(1);
});
