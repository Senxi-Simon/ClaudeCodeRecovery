/**
 * React 确认命令
 * 提供交互式确认界面
 */

import React, { useState } from 'react';
import { Box, Text } from 'ink';
import type { ReactCommand } from './types.js';

interface ConfirmProps {
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

function ConfirmDialog({ message, onConfirm, onCancel }: ConfirmProps) {
  const [selected, setSelected] = useState<'yes' | 'no'>('yes');

  const handleKeyDown = (event: any) => {
    switch (event.key) {
      case 'left':
      case 'right':
        setSelected(prev => prev === 'yes' ? 'no' : 'yes');
        break;
      case 'return':
      case 'enter':
        if (selected === 'yes') {
          onConfirm();
        } else {
          onCancel();
        }
        break;
      case 'escape':
      case 'q':
        onCancel();
        break;
    }
  };

  return (
    <Box
      flexDirection="column"
      onKeyDown={handleKeyDown}
      focus
    >
      <Box borderStyle="round" padding={1} borderColor="cyan">
        <Text bold color="yellow">⚠️ 确认</Text>
      </Box>

      <Box padding={1} paddingLeft={2}>
        <Text>{message}</Text>
      </Box>

      <Box padding={1} paddingLeft={2} gap={2}>
        <Text>选择: </Text>
        <Text
          color={selected === 'yes' ? 'green' : 'gray'}
          bold={selected === 'yes'}
        >
          {selected === 'yes' ? '► ' : '  '} Yes
        </Text>
        <Text
          color={selected === 'no' ? 'red' : 'gray'}
          bold={selected === 'no'}
        >
          {selected === 'no' ? '► ' : '  '} No
        </Text>
      </Box>

      <Box padding={1} paddingLeft={2}>
        <Text dimColor>使用 ←/→ 键选择，Enter 确认，Esc 取消</Text>
      </Box>
    </Box>
  );
}

const confirmCommand: ReactCommand = {
  name: 'confirm',
  description: '显示确认对话框',
  aliases: ['ask', 'yesno'],
  type: 'react',
  execute: async (args: string, onClose: () => void) => {
    const message = args.trim() || '确定要继续吗？';

    return (
      <ConfirmDialog
        message={message}
        onConfirm={() => {
          console.log('\n✅ 用户确认\n');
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

export default confirmCommand;
