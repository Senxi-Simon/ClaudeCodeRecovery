/**
 * React 输入提示命令
 * 带输入提示的交互式组件
 */

import React, { useState } from 'react';
import { Box, Text } from 'ink';
import type { ReactCommand } from './types.js';

interface PromptProps {
  label: string;
  placeholder?: string;
  onSubmit: (value: string) => void;
  onCancel: () => void;
}

function InputPrompt({ label, placeholder, onSubmit, onCancel }: PromptProps) {
  const [value, setValue] = useState('');

  const handleKeyDown = (event: any) => {
    switch (event.key) {
      case 'backspace':
        setValue(prev => prev.slice(0, -1));
        break;
      case 'delete':
        setValue(prev => prev.slice(0, -1));
        break;
      case 'return':
      case 'enter':
        if (value.trim()) {
          onSubmit(value);
        }
        break;
      case 'escape':
      case 'q':
        onCancel();
        break;
      default:
        if (event.key.length === 1 && !event.ctrlKey && !event.metaKey) {
          setValue(prev => prev + event.key);
        }
    }
  };

  return (
    <Box
      flexDirection="column"
      onKeyDown={handleKeyDown}
      focus
    >
      <Box borderStyle="round" padding={1} borderColor="cyan">
        <Text bold color="cyan">📝 {label}</Text>
      </Box>

      <Box padding={1} marginTop={1}>
        <Text color="gray">{'> '}</Text>
        <Text color="white">{value}</Text>
        <Text color="gray">{placeholder && !value ? placeholder : ''}</Text>
      </Box>

      <Box marginTop={1}>
        <Text dimColor>按 Enter 提交，Esc 取消</Text>
      </Box>
    </Box>
  );
}

const promptCommand: ReactCommand = {
  name: 'prompt',
  description: '输入提示',
  aliases: ['input', 'ask'],
  type: 'react',
  execute: async (args: string, onClose: () => void) => {
    const label = args.trim() || '请输入';

    return (
      <InputPrompt
        label={label}
        placeholder="..."
        onSubmit={(value) => {
          console.log(`\n✅ 输入: ${value}\n`);
          onClose();
        }}
        onCancel={() => {
          console.log('\n❌ 已取消\n');
          onClose();
        }}
      />
    );
  }
};

export default promptCommand;
