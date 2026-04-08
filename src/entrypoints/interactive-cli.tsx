#!/usr/bin/env bun

/**
 * 交互式CLI程序
 * 使用命令执行器运行所有命令
 */

import React, { useState, useEffect } from 'react';
import { render, Box, Text } from 'ink';
import {
  initializeCommands,
  runCommand,
  getCommandStats,
  getVisibleCommands
} from '../simple-commands/execute-command.js';

// 初始化命令
const stats = initializeCommands();

console.log(`
╔═══════════════════════════════════════════════════════════════╗
║                                                               ║
║     ██████╗ ██████╗ ███╗   ███╗███████╗ ██████╗ ███╗   ██╗ ║
║     ██╔════╝██╔═══██╗████╗ ████║██╔════╝██╔═══██╗████╗  ██║ ║
║     ██║     ██║   ██║██╔████╔██║█████╗  ██║   ██║██╔██╗ ██║ ║
║     ██║     ██║   ██║██║╚██╔╝██║██╔══╝  ██║   ██║██║╚██╗██║ ║
║     ╚██████╗╚██████╔╝██║ ╚═╝ ██║███████╗╚██████╔╝██║ ╚████║ ║
║      ╚═════╝ ╚═════╝ ╚═╝     ╚═╝╚══════╝ ╚═════╝ ╚═╝  ╚═══╝ ║
║                                                               ║
║                    CLI Recovery Project                       ║
║                    Version 2.1.88                             ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
`);

console.log(`已加载 ${stats.totalCommands} 个命令\n`);
console.log('使用 /help 查看所有命令\n');

// 简单的命令提示符
function CommandPrompt() {
  const [input, setInput] = useState('');

  useEffect(() => {
    // 显示提示符
    process.stdout.write('\n> ');
  }, []);

  return (
    <Box flexDirection="column">
      <Text color="cyan">输入命令 (或 /help 查看帮助):</Text>
      <Text color="gray">按 Ctrl+C 退出</Text>
    </Box>
  );
}

// 运行交互式提示
async function main() {
  const { unmount } = render(<CommandPrompt />);

  // 简单的readline交互
  const readline = await import('readline');
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  const askQuestion = () => {
    rl.question('\n> ', async (answer) => {
      if (answer.trim()) {
        const result = await runCommand(answer.trim());
        if (result.output) {
          console.log(result.output);
        }
        if (result.component) {
          // 对于React组件，单独渲染
          console.log('[交互式组件]');
        }
      }
      askQuestion();
    });
  };

  // 处理 Ctrl+C
  rl.on('close', () => {
    console.log('\n\n再见!\n');
    unmount();
    process.exit(0);
  });

  askQuestion();
}

main().catch(console.error);
