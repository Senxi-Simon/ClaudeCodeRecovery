/**
 * React 选择列表命令
 * 提供可选择的列表界面
 */

import React, { useState } from 'react';
import { Box, Text } from 'ink';
import type { ReactCommand } from './types.js';

interface SelectOption {
  label: string;
  value: string;
  description?: string;
}

interface SelectListProps {
  title: string;
  options: SelectOption[];
  onSelect: (value: string) => void;
  onCancel: () => void;
}

function SelectList({ title, options, onSelect, onCancel }: SelectListProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const handleKeyDown = (event: any) => {
    switch (event.key) {
      case 'up':
      case 'k':
        setSelectedIndex(prev => Math.max(0, prev - 1));
        break;
      case 'down':
      case 'j':
        setSelectedIndex(prev => Math.min(options.length - 1, prev + 1));
        break;
      case 'home':
        setSelectedIndex(0);
        break;
      case 'end':
        setSelectedIndex(options.length - 1);
        break;
      case 'return':
      case 'enter':
        onSelect(options[selectedIndex].value);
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
        <Text bold color="cyan">{title}</Text>
      </Box>

      <Box flexDirection="column" padding={1} gap={0}>
        {options.map((option, index) => (
          <Box key={option.value} paddingY={0}>
            <Text width={3} color={index === selectedIndex ? 'cyan' : 'gray'}>
              {index === selectedIndex ? '►' : ' '}
            </Text>
            <Text
              color={index === selectedIndex ? 'green' : 'white'}
              bold={index === selectedIndex}
            >
              {option.label}
            </Text>
            {option.description && (
              <Text dimColor> - {option.description}</Text>
            )}
          </Box>
        ))}
      </Box>

      <Box borderStyle="single" padding={1} marginTop={1}>
        <Text dimColor>
          ↑/↓ 或 k/j 选择，Enter 确认，Esc 取消 (q)
        </Text>
      </Box>
    </Box>
  );
}

const selectCommand: ReactCommand = {
  name: 'select',
  description: '显示可选择的列表',
  aliases: ['choose', 'pick'],
  type: 'react',
  execute: async (args: string, onClose: () => void) => {
    // 默认选项
    const defaultOptions: SelectOption[] = [
      { label: 'Option 1', value: 'opt1', description: '第一个选项' },
      { label: 'Option 2', value: 'opt2', description: '第二个选项' },
      { label: 'Option 3', value: 'opt3', description: '第三个选项' },
      { label: 'Cancel', value: 'cancel', description: '取消操作' },
    ];

    const title = args.trim() || '请选择一个选项';

    return (
      <SelectList
        title={title}
        options={defaultOptions}
        onSelect={(value) => {
          if (value === 'cancel') {
            console.log('\n❌ 已取消选择\n');
          } else {
            console.log(`\n✅ 已选择: ${value}\n`);
          }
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

export default selectCommand;
