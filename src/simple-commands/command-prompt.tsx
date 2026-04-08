#!/usr/bin/env bun

/**
 * 简单的命令解析器和交互式测试程序
 */

import React, { useState, useEffect, useRef } from 'react';
import { render, Text, Box, Newline } from 'ink';

import { parseCommand, executeTextCommand, getCommand } from './commands.js';
import type { TextCommand, ReactCommand } from './types.js';

interface CommandPromptProps {
  onCommand: (command: string) => void;
}

const CommandPrompt: React.FC<CommandPromptProps> = ({ onCommand }) => {
  const [input, setInput] = useState<string>('');
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (isFocused) {
      process.stdin.setRawMode(true);
    }

    const handleKeyPress = (chunk: any) => {
      const char = chunk.toString('utf8');

      if (char === '\r' || char === '\n') {
        // 回车键 - 执行命令
        if (input.trim()) {
          onCommand(input);
          setInput('');
        }
        return;
      }

      if (char === '\x03') {
        // Ctrl+C - 退出
        process.exit(0);
        return;
      }

      if (char === '\x7F') {
        // 退格键 - 删除字符
        if (input.length > 0) {
          setInput(input.slice(0, -1));
        }
        return;
      }

      // 普通字符 - 添加到输入
      if (char.length === 1 && char >= ' ' && char <= '~') {
        setInput(input + char);
      }
    };

    const readInput = async () => {
      try {
        const buffer = Buffer.alloc(1);
        while (true) {
          await process.stdin.read(buffer);
          handleKeyPress(buffer);
        }
      } catch (error) {
        console.error('输入处理错误:', error);
      }
    };

    readInput();

    return () => {
      process.stdin.setRawMode(false);
    };
  }, [isFocused, input]);

  return (
    <Box flexDirection="row" paddingLeft={1} width="100%">
      <Text bold color="green">✏️</Text>
      <Text> /</Text>
      <Text color="cyan">{input}</Text>
    </Box>
  );
};

export default CommandPrompt;
