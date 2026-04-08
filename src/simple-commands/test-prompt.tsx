#!/usr/bin/env bun

/**
 * 命令系统测试程序
 */

import React, { useState } from 'react';
import { render, Text, Box, Newline, ScrollBox } from 'ink';

import CommandPrompt from './command-prompt.js';
import { registerCommand, executeTextCommand, parseCommand, getCommand } from './commands.js';
import version from './version-command.js';
import help from './help-command.js';

const TestApp: React.FC = () => {
  const [history, setHistory] = useState<string[]>([]);

  const addHistory = (text: string) => {
    setHistory(prev => [...prev, text]);
  };

  const handleCommand = async (command: string) => {
    addHistory(`/ ${command}`);

    const { name, args } = parseCommand(command);
    const cmd = getCommand(name);

    if (!cmd) {
      addHistory(`错误: 未知命令 "${name}"`);
      return;
    }

    try {
      if (cmd.type === 'text') {
        const result = await executeTextCommand(name, args);
        if (result) {
          addHistory(result);
        }
      } else {
        addHistory(`错误: React命令 "${name}" 暂未实现`);
      }
    } catch (error) {
      addHistory(`错误: ${(error as Error).message}`);
    }
  };

  return (
    <Box flexDirection="column" width="100%">
      <Box borderStyle="single" padding={1} marginBottom={1} width="100%">
        <Text bold color="blue">📋 简化版Claude Code测试命令系统</Text>
      </Box>

      <ScrollBox height={20} borderStyle="single">
        {history.map((line, index) => (
          <React.Fragment key={index}>
            <Text dimColor>{new Date().toLocaleTimeString()} </Text>
            <Text>{line}</Text>
            <Newline />
          </React.Fragment>
        ))}
      </ScrollBox>

      <Box marginTop={1} borderTop={true} paddingTop={1}>
        <Text color="gray">使用方法: /help 查看帮助，/version 查看版本</Text>
      </Box>

      <CommandPrompt onCommand={handleCommand} />
    </Box>
  );
};

// 注册测试命令
registerCommand(version);
registerCommand(help);

async function main() {
  try {
    const { unmount } = render(<TestApp />);

    process.on('SIGINT', () => {
      unmount();
      process.exit(0);
    });
  } catch (error) {
    console.error('应用程序启动失败:', error);
  }
}

main().catch(console.error);
