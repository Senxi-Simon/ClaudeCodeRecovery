/**
 * React 多选列表命令
 * 提供多选列表界面
 */

import React, { useState } from 'react';
import { Box, Text } from 'ink';
import type { ReactCommand } from './types.js';

interface CheckboxOption {
  label: string;
  value: string;
  checked?: boolean;
}

interface CheckboxListProps {
  title: string;
  options: CheckboxOption[];
  onSubmit: (selected: string[]) => void;
  onCancel: () => void;
}

function CheckboxList({ title, options, onSubmit, onCancel }: CheckboxListProps) {
  const [items, setItems] = useState<CheckboxOption[]>(options);
  const [cursor, setCursor] = useState(0);

  const handleKeyDown = (event: any) => {
    switch (event.key) {
      case 'up':
      case 'k':
        setCursor(prev => Math.max(0, prev - 1));
        break;
      case 'down':
      case 'j':
        setCursor(prev => Math.min(items.length - 1, prev + 1));
        break;
      case 'home':
      case 'g':
        setCursor(0);
        break;
      case 'end':
      case 'G':
        setCursor(items.length - 1);
        break;
      case ' ':
        // Toggle checkbox
        setItems(prev => prev.map((item, index) => {
          if (index === cursor) {
            return { ...item, checked: !item.checked };
          }
          return item;
        }));
        break;
      case 'a':
        // Select all
        setItems(prev => prev.map(item => ({ ...item, checked: true })));
        break;
      case 'n':
        // Deselect all
        setItems(prev => prev.map(item => ({ ...item, checked: false })));
        break;
      case 'return':
      case 'enter':
        const selected = items.filter(i => i.checked).map(i => i.value);
        onSubmit(selected);
        break;
      case 'escape':
      case 'q':
        onCancel();
        break;
    }
  };

  const selectedCount = items.filter(i => i.checked).length;

  return (
    <Box
      flexDirection="column"
      onKeyDown={handleKeyDown}
      focus
    >
      <Box borderStyle="round" padding={1} borderColor="cyan" marginBottom={1}>
        <Text bold color="cyan">{title}</Text>
      </Box>

      <Box flexDirection="column" padding={1} gap={0}>
        {items.map((item, index) => {
          const isSelected = index === cursor;
          const checkmark = item.checked ? '◉' : '○';
          const textColor = isSelected ? 'green' : 'white';
          const checkColor = item.checked ? 'cyan' : 'gray';

          return (
            <Box key={item.value} paddingY={0}>
              <Text width={3} color={isSelected ? 'cyan' : 'gray'}>
                {isSelected ? '►' : ' '}
              </Text>
              <Text color={checkColor}>{checkmark}</Text>
              <Text color={textColor} bold={isSelected}> {item.label}</Text>
            </Box>
          );
        })}
      </Box>

      <Box borderStyle="single" padding={1} marginTop={1}>
        <Text dimColor>
          ↑/↓ 或 k/j 选择，空格 勾选，a 全选，n 取消，Enter 确认{selectedCount > 0 ? ` (已选 ${selectedCount} 项)` : ''}，Esc 取消 (q)
        </Text>
      </Box>
    </Box>
  );
}

const checkboxCommand: ReactCommand = {
  name: 'checkbox',
  description: '多选列表界面',
  aliases: ['checklist', 'multiselect'],
  type: 'react',
  execute: async (args: string, onClose: () => void) => {
    const defaultOptions: CheckboxOption[] = [
      { label: 'JavaScript', value: 'js', checked: true },
      { label: 'TypeScript', value: 'ts', checked: false },
      { label: 'Python', value: 'py', checked: false },
      { label: 'Go', value: 'go', checked: false },
      { label: 'Rust', value: 'rust', checked: false },
    ];

    const title = args.trim() || '请选择技术栈';

    return (
      <CheckboxList
        title={title}
        options={defaultOptions}
        onSubmit={(selected) => {
          if (selected.length === 0) {
            console.log('\n❌ 未选择任何选项\n');
          } else {
            console.log(`\n✅ 已选择: ${selected.join(', ')}\n`);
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

export default checkboxCommand;