#!/usr/bin/env bun

/**
 * 简单的CLI测试入口点
 */

import React from 'react';
import { render, Text, Box, Newline } from 'ink';
import chalk from 'chalk';

interface RootProps {
  args: string[];
}

const Root = ({ args }: RootProps) => {
  if (args.length > 0) {
    const firstArg = args[0];

    if (firstArg === '/help' || firstArg === '/h' || firstArg === '/?') {
      return (
        <Box flexDirection="column">
          <Text bold>可用命令:</Text>
          <Newline />
          <Text>  <Text color="cyan">version</Text> (v, ver) - 显示版本信息</Text>
          <Text>  <Text color="cyan">help</Text> (h, ?) - 显示帮助信息和可用命令</Text>
          <Newline />
          <Text>使用方法: /命令名 [参数]</Text>
        </Box>
      );
    }

    if (firstArg === '/version' || firstArg === '/v' || firstArg === '/ver') {
      return (
        <Box flexDirection="column">
          <Text>Claude Code Recovery 2.1.88 (测试版本)</Text>
        </Box>
      );
    }
  }

  return (
    <Box flexDirection="column">
      <Text>{chalk.blue('👋 欢迎使用 Claude Code 2.1.88 (测试版)')}</Text>
      <Newline />
      <Text color="gray">项目正在还原中... 目前支持基础命令系统。</Text>
      <Newline />
      <Text>
        <Text color="gray">使用 </Text>
        <Text color="cyan">/help</Text>
        <Text color="gray"> 查看可用命令</Text>
      </Text>
    </Box>
  );
};

async function main() {
  const args = process.argv.slice(2);

  console.log();
  const { unmount } = render(<Root args={args} />);

  await new Promise((resolve) => setTimeout(resolve, 200));

  unmount();
  console.log();
}

main().catch((error) => {
  console.error(chalk.red('错误:'), error.message);
  if (process.env.DEBUG) {
    console.error(error.stack);
  }
  process.exit(1);
});
