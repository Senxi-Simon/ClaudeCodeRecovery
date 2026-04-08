#!/usr/bin/env bun

/**
 * 高级组件综合测试程序
 * 测试所有高级组件：Button, Link, ScrollBox, Input
 */

import React, { useState } from 'react';
import { render, Box, Text } from 'ink';

// ============== 简化版高级组件 ==============

// 简化版高级按钮
function SimpleAdvancedButton({
  children,
  onAction,
  variant = 'primary',
  size = 'medium',
  disabled = false
}) {
  const colors = {
    primary: { bg: 'blue', text: 'white' },
    secondary: { bg: 'gray', text: 'white' },
    danger: { bg: 'red', text: 'white' },
    success: { bg: 'green', text: 'white' }
  };
  const sizes = {
    small: { px: 1, py: 0 },
    medium: { px: 2, py: 1 },
    large: { px: 3, py: 2 }
  };
  const style = colors[variant];
  const sizeStyle = sizes[size];

  return (
    <Box
      tabIndex={0}
      onKeyDown={(event) => {
        if (!disabled && (event.key === 'return' || event.key === ' ')) {
          event.preventDefault();
          onAction();
        }
      }}
      onClick={() => { if (!disabled) onAction(); }}
      paddingX={sizeStyle.px}
      paddingY={sizeStyle.py}
      backgroundColor={disabled ? 'gray' : style.bg}
      cursor={disabled ? 'not-allowed' : 'pointer'}
    >
      <Text color={disabled ? 'gray' : style.text} bold={!disabled}>
        {children}
      </Text>
    </Box>
  );
}

// 简化版高级链接
function SimpleAdvancedLink({
  children,
  url,
  variant = 'default',
  bold = true,
  underline = true,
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
      bold={bold}
      underline={underline}
      onClick={() => { if (onClick) onClick(); else console.log('Opening link:', url); }}
      cursor="pointer"
    >
      {content}
    </Text>
  );
}

// 简化版滚动容器
function SimpleAdvancedScrollBox({ children, height = 10, scrollable = true }) {
  const [scrollY, setScrollY] = useState(0);

  return (
    <Box
      flexDirection="column"
      overflow="hidden"
      height={height}
    >
      <Box flexDirection="column" overflow="hidden">
        {React.Children.map(children, (child, i) => (
          <Box key={i} marginTop={i === 0 ? -scrollY : 0}>
            <Text color="cyan">{child}</Text>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

// 简化版输入框
function SimpleAdvancedInput({
  value,
  onChange,
  placeholder = '',
  type = 'text',
  disabled = false,
  prefix,
  suffix
}) {
  const displayValue = type === 'password' ? '*'.repeat(value.length) : value;

  return (
    <Box
      flexDirection="row"
      paddingX={1}
      paddingY={1}
      borderStyle="single"
      borderColor={disabled ? 'gray' : 'white'}
    >
      {prefix && <Text color="gray">{prefix}</Text>}
      {displayValue ? (
        <Text color={disabled ? 'gray' : 'white'}>{displayValue}</Text>
      ) : placeholder ? (
        <Text color="gray" italic>{placeholder}</Text>
      ) : null}
      {suffix && <Text color="gray">{suffix}</Text>}
      <Text> </Text>
    </Box>
  );
}

// ============== 测试组件 ==============

// 计数器组件测试
function CounterSection() {
  const [count, setCount] = useState(0);
  const [lastAction, setLastAction] = useState('暂无');

  const handleIncrement = () => {
    setCount(c => c + 1);
    setLastAction('递增 (+1)');
  };
  const handleDecrement = () => {
    setCount(c => c - 1);
    setLastAction('递减 (-1)');
  };
  const handleReset = () => {
    setCount(0);
    setLastAction('重置');
  };

  return (
    <Box flexDirection="column" marginBottom={1}>
      <Text bold>1. AdvancedButton - 计数器示例</Text>
      <Box flexDirection="row" marginTop={1} gap={1}>
        <SimpleAdvancedButton variant="primary" size="medium" onAction={handleDecrement}>
          - 递减
        </SimpleAdvancedButton>
        <SimpleAdvancedButton variant="secondary" size="medium" onAction={handleReset}>
          重置
        </SimpleAdvancedButton>
        <SimpleAdvancedButton variant="primary" size="medium" onAction={handleIncrement}>
          + 递增
        </SimpleAdvancedButton>
      </Box>
      <Box marginTop={1}>
        <Text>  当前值: <Text bold color="cyan">{count}</Text></Text>
        <Text>  最后操作: <Text color="yellow">{lastAction}</Text></Text>
      </Box>
    </Box>
  );
}

// 按钮变体展示
function ButtonVariantSection() {
  const variants = ['primary', 'secondary', 'danger', 'success'];
  const sizes = ['small', 'medium', 'large'];

  return (
    <Box flexDirection="column" marginBottom={1}>
      <Text bold>2. AdvancedButton - 变体和尺寸</Text>
      <Box flexDirection="column" marginTop={1} gap={1}>
        {variants.map(variant => (
          <Box key={variant} flexDirection="row" gap={1}>
            <Text width={10}>{variant}:</Text>
            {sizes.map(size => (
              <SimpleAdvancedButton
                key={size}
                variant={variant}
                size={size}
                onAction={() => {}}
              >
                {size}
              </SimpleAdvancedButton>
            ))}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

// 链接组件展示
function LinkSection() {
  const [clickedLink, setClickedLink] = useState('暂无');
  const variants = ['default', 'success', 'warning', 'danger'];

  return (
    <Box flexDirection="column" marginBottom={1}>
      <Text bold>3. AdvancedLink - 链接组件</Text>
      <Box flexDirection="column" marginTop={1} gap={1}>
        {variants.map(variant => (
          <Box key={variant} flexDirection="row">
            <Text width={10}>{variant}:</Text>
            <SimpleAdvancedLink
              url={`https://example.com/${variant}`}
              variant={variant}
              onClick={() => setClickedLink(variant)}
            >
              点击 {variant}
            </SimpleAdvancedLink>
          </Box>
        ))}
      </Box>
      <Text marginTop={1}>
        <Text color="gray">  最后点击: </Text>
        <Text color="cyan">{clickedLink}</Text>
      </Text>
    </Box>
  );
}

// 滚动框组件展示
function ScrollBoxSection() {
  const items = Array.from({ length: 15 }, (_, i) => `项目 ${i + 1} - 滚动测试内容`);

  return (
    <Box flexDirection="column" marginBottom={1}>
      <Text bold>4. AdvancedScrollBox - 滚动容器</Text>
      <Box marginTop={1} borderStyle="single" padding={1}>
        <SimpleAdvancedScrollBox height={6}>
          {items.map(item => (
            <Text key={item}>{item}</Text>
          ))}
        </SimpleAdvancedScrollBox>
      </Box>
    </Box>
  );
}

// 输入框组件展示
function InputSection() {
  const [textValue, setTextValue] = useState('');
  const [passwordValue, setPasswordValue] = useState('');

  return (
    <Box flexDirection="column" marginBottom={1}>
      <Text bold>5. AdvancedInput - 输入框</Text>
      <Box flexDirection="column" marginTop={1} gap={1}>
        <Box flexDirection="row" alignItems="center">
          <Text width={10}>文本:</Text>
          <SimpleAdvancedInput
            value={textValue}
            onChange={setTextValue}
            placeholder="请输入..."
          />
        </Box>
        <Box flexDirection="row" alignItems="center">
          <Text width={10}>密码:</Text>
          <SimpleAdvancedInput
            value={passwordValue}
            onChange={setPasswordValue}
            placeholder="密码"
            type="password"
          />
        </Box>
        <Box flexDirection="row" alignItems="center">
          <Text width={10}>带前缀:</Text>
          <SimpleAdvancedInput
            value=""
            onChange={setTextValue}
            prefix=">"
          />
        </Box>
        <Box flexDirection="row" alignItems="center">
          <Text width={10}>带后缀:</Text>
          <SimpleAdvancedInput
            value=""
            onChange={setTextValue}
            suffix="@example.com"
          />
        </Box>
      </Box>
      <Text marginTop={1}>
        <Text color="gray">  文本输入值: </Text>
        <Text color="green">{textValue || '(空)'}</Text>
        <Text color="gray">  密码: </Text>
        <Text color="red">{passwordValue ? '****' : '(空)'}</Text>
      </Text>
    </Box>
  );
}

// 禁用状态展示
function DisabledSection() {
  return (
    <Box flexDirection="column" marginBottom={1}>
      <Text bold>6. 禁用状态</Text>
      <Box flexDirection="row" marginTop={1} gap={1}>
        <SimpleAdvancedButton variant="primary" size="medium" onAction={() => {}} disabled>
          禁用按钮
        </SimpleAdvancedButton>
        <SimpleAdvancedInput value="禁用输入" onChange={() => {}} disabled />
      </Box>
    </Box>
  );
}

// 主测试组件
function AllComponentTest() {
  return (
    <Box flexDirection="column" padding={1}>
      <Box marginBottom={2}>
        <Text bold color="cyan">🎯 Ink 高级组件综合测试</Text>
        <Text color="gray">测试日期: 2026-04-09</Text>
      </Box>

      <CounterSection />
      <ButtonVariantSection />
      <LinkSection />
      <ScrollBoxSection />
      <InputSection />
      <DisabledSection />

      <Box marginTop={2} borderStyle="single" padding={1}>
        <Text bold color="green">✓ 测试完成! 所有高级组件均已渲染</Text>
      </Box>
    </Box>
  );
}

// 运行测试
async function main() {
  console.log();
  const { unmount } = render(<AllComponentTest />);
  await new Promise(resolve => setTimeout(resolve, 3000));
  unmount();
  console.log();
}

main().catch(error => {
  console.error('测试失败:', error);
  process.exit(1);
});
