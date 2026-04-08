#!/usr/bin/env bun

/**
 * 高级组件测试
 * 测试 AdvancedButton、AdvancedLink 和 AdvancedScrollBox 组件
 */

import React, { useState } from 'react';
import { render, Box, Text } from 'ink';

// 简化版本的高级按钮组件
function SimpleAdvancedButton({
  children,
  onAction,
  variant = 'primary',
  disabled = false
}) {
  const colors = {
    primary: { bg: 'blue', text: 'white' },
    secondary: { bg: 'gray', text: 'white' },
    danger: { bg: 'red', text: 'white' },
    success: { bg: 'green', text: 'white' }
  };
  const style = colors[variant];

  return (
    <Box
      tabIndex={0}
      onKeyDown={(event) => {
        if (!disabled && (event.key === 'return' || event.key === ' ')) {
          event.preventDefault();
          onAction();
        }
      }}
      onClick={() => {
        if (!disabled) onAction();
      }}
      paddingX={2}
      paddingY={1}
      backgroundColor={disabled ? 'gray' : style.bg}
      cursor={disabled ? 'not-allowed' : 'pointer'}
    >
      <Text color={disabled ? 'gray' : style.text} bold={!disabled}>
        {children}
      </Text>
    </Box>
  );
}

// 简化版本的高级链接组件
function SimpleAdvancedLink({
  children,
  url,
  variant = 'default',
  onClick
}) {
  const colors = {
    default: 'cyan',
    success: 'green',
    warning: 'yellow',
    danger: 'red'
  };
  const color = colors[variant];
  const content = children ?? url;

  return (
    <Text
      color={color}
      bold={true}
      underline={true}
      onClick={() => {
        if (onClick) onClick();
        else console.log('Opening link:', url);
      }}
      cursor="pointer"
    >
      {content}
    </Text>
  );
}

const AdvancedComponentTest = () => {
  const [count, setCount] = useState(0);
  const [lastAction, setLastAction] = useState('暂无');

  const handleIncrement = () => {
    setCount(count + 1);
    setLastAction('点击了递增按钮');
  };

  const handleDecrement = () => {
    setCount(count - 1);
    setLastAction('点击了递减按钮');
  };

  const handleReset = () => {
    setCount(0);
    setLastAction('点击了重置按钮');
  };

  const handleLinkClick = () => {
    setLastAction('点击了链接');
  };

  const generateLongContent = () => {
    const lines = [];
    for (let i = 0; i < 50; i++) {
      lines.push(`第 ${i + 1} 行: 这是滚动容器的示例内容，可以使用上下键或 j/k 键来滚动。`);
    }
    return lines;
  };

  return (
    <Box flexDirection="column" padding={1}>
      <Box borderStyle="single" padding={1} marginBottom={2}>
        <Text color="cyan" bold>
          🎨 Ink 高级组件测试
        </Text>
      </Box>

      <Box flexDirection="column" marginBottom={2}>
        <Text bold>1. AdvancedButton 测试</Text>
        <Box flexDirection="row" marginTop={1} gap={2}>
          <SimpleAdvancedButton
            variant="primary"
            onAction={handleIncrement}
          >
            递增 (+)
          </SimpleAdvancedButton>
          <SimpleAdvancedButton
            variant="secondary"
            onAction={handleDecrement}
            disabled={count <= 0}
          >
            递减 (-)
          </SimpleAdvancedButton>
          <SimpleAdvancedButton
            variant="danger"
            onAction={handleReset}
          >
            重置
          </SimpleAdvancedButton>
        </Box>
        <Box marginTop={1}>
          <Text>
            当前计数: <Text color="green" bold>{count}</Text>
          </Text>
          <Text color="gray">
            最后操作: {lastAction}
          </Text>
        </Box>
      </Box>

      <Box flexDirection="column" marginBottom={2}>
        <Text bold>2. AdvancedButton 变体</Text>
        <Box flexDirection="row" marginTop={1} gap={2}>
          <SimpleAdvancedButton
            variant="primary"
            onAction={() => setLastAction('点击了蓝色按钮')}
          >
            蓝色
          </SimpleAdvancedButton>
          <SimpleAdvancedButton
            variant="success"
            onAction={() => setLastAction('点击了成功按钮')}
          >
            成功
          </SimpleAdvancedButton>
          <SimpleAdvancedButton
            variant="danger"
            onAction={() => setLastAction('点击了危险按钮')}
          >
            危险
          </SimpleAdvancedButton>
        </Box>
      </Box>

      <Box flexDirection="column" marginBottom={2}>
        <Text bold>3. AdvancedLink 测试</Text>
        <Box flexDirection="column" marginTop={1} gap={1}>
          <Text>
            默认链接:{' '}
            <SimpleAdvancedLink
              url="https://github.com/anthropics/claude"
              onClick={handleLinkClick}
            >
              GitHub 仓库
            </SimpleAdvancedLink>
          </Text>
          <Text>
            成功链接:{' '}
            <SimpleAdvancedLink
              url="https://claude.ai"
              variant="success"
              onClick={handleLinkClick}
            >
              Claude AI
            </SimpleAdvancedLink>
          </Text>
          <Text>
            警告链接:{' '}
            <SimpleAdvancedLink
              url="https://example.com/warning"
              variant="warning"
              onClick={handleLinkClick}
            >
              警告示例
            </SimpleAdvancedLink>
          </Text>
          <Text>
            危险链接:{' '}
            <SimpleAdvancedLink
              url="https://example.com/danger"
              variant="danger"
              onClick={handleLinkClick}
            >
              危险示例
            </SimpleAdvancedLink>
          </Text>
        </Box>
      </Box>

      <Box borderStyle="single" padding={1}>
        <Text color="gray">
          高级组件功能展示:
        </Text>
        <Text color="gray">
          - AdvancedButton: 主题变体、禁用状态、键盘事件
        </Text>
        <Text color="gray">
          - AdvancedLink: 多种颜色、事件处理、自动检测
        </Text>
      </Box>
    </Box>
  );
};

async function main() {
  console.log();
  const { unmount } = render(<AdvancedComponentTest />);

  await new Promise(resolve => setTimeout(resolve, 3000));

  unmount();
  console.log();
}

main().catch(error => {
  console.error('测试失败:', error);
  process.exit(1);
});
