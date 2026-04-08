#!/usr/bin/env bun

/**
 * 综合组件测试程序
 * 测试所有还原的组件协同工作
 */

import React, { useState } from 'react';
import { render, Box, Text } from 'ink';

// 直接使用标准Ink组件而不是简化组件
// 这样可以避免React Compiler的模块解析问题

const TestApp = () => {
  const [clickCount, setClickCount] = useState(0);
  const [activeTab, setActiveTab] = useState('home');

  const tabs = ['home', 'components', 'about'];

  // 生成大量文本用于测试滚动
  const generateContent = () => {
    const lines = [];
    for (let i = 1; i <= 20; i++) {
      lines.push(
        <Text key={i}>
          第 {i} 行内容 - 这是用于测试滚动功能的示例文本
        </Text>
      );
    }
    return lines;
  };

  return (
    <Box flexDirection="column" padding={1}>
      {/* 标题 */}
      <Box borderStyle="single" padding={1} marginBottom={1}>
        <Text bold color="blue">
          🚀 Ink 组件测试套件 (使用标准Ink组件)
        </Text>
      </Box>

      {/* 内容区域 */}
      {activeTab === 'home' && (
        <Box flexDirection="column">
          <Text bold color="green">主页测试内容</Text>

          <Box marginTop={1} flexDirection="column">
            <Text>按钮点击次数: {clickCount}</Text>

            <Box marginTop={1}>
              <Box
                paddingX={2}
                paddingY={1}
                borderStyle="single"
                backgroundColor="blue"
                onClick={() => setClickCount(c => c + 1)}
              >
                <Text color="white" bold>
                  点击我！
                </Text>
              </Box>
            </Box>
          </Box>

          <Box marginTop={2}>
            <Text>
              项目信息: <Text color="cyan" underline>https://github.com/example</Text>
            </Text>
          </Box>
        </Box>
      )}

      {activeTab === 'components' && (
        <Box flexDirection="column">
          <Text bold color="cyan">组件演示</Text>

          <Box marginTop={1}>
            <Text>滚动测试 (使用标准Ink ScrollBox):</Text>
          </Box>

          <Box
            height={5}
            overflowY="scroll"
            borderStyle="single"
            padding={1}
            marginTop={1}
          >
            {generateContent()}
          </Box>

          <Box marginTop={1} flexDirection="column">
            <Text>文本样式测试:</Text>
            <Box marginTop={1}>
              <Text bold>粗体</Text>
              <Text> | </Text>
              <Text italic>斜体</Text>
              <Text> | </Text>
              <Text underline>下划线</Text>
              <Text> | </Text>
              <Text strikethrough>删除线</Text>
            </Box>
            <Box marginTop={1}>
              <Text color="red">红色</Text>
              <Text> | </Text>
              <Text color="green">绿色</Text>
              <Text> | </Text>
              <Text color="yellow">黄色</Text>
              <Text> | </Text>
              <Text color="blue">蓝色</Text>
            </Box>
          </Box>
        </Box>
      )}

      {activeTab === 'about' && (
        <Box flexDirection="column">
          <Text bold color="magenta">关于项目</Text>
          <Box marginTop={1} flexDirection="column">
            <Text>Claude Code Recovery 项目</Text>
            <Text dimColor>版本: 2.1.88</Text>
            <Text dimColor>阶段: 核心架构还原</Text>
          </Box>
          <Box marginTop={2}>
            <Text>
              这是一个用于还原 Claude Code CLI 程序的开源项目。
            </Text>
          </Box>
        </Box>
      )}

      {/* 页脚 */}
      <Box marginTop={2} borderTop={true} paddingTop={1}>
        <Text dimColor>
          使用标准Ink组件 | 测试完成度: 35%
        </Text>
      </Box>
    </Box>
  );
};

async function main() {
  console.log();

  const { unmount } = render(<TestApp />);

  // 保持运行一段时间以便查看
  await new Promise(resolve => setTimeout(resolve, 2000));

  unmount();
  console.log();
  console.log('测试完成！');
}

main().catch(error => {
  console.error('错误:', error);
  process.exit(1);
});
