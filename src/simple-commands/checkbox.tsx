/**
 * React 多选列表命令
 * 多选列表界面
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
  const [items, setItems] = useState(options);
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
      case ' ':
      case 'return':
        setItems(prev => prev.map((item, i) =>
          i === cursor ? { ...item, checked: !item.checked } : item
        ));
        break;
      case 'a':
        setItems(prev => prev.map(item => ({ ...item, checked: true })));
        break;
      case 'n':
        setItems(prev => prev.map(item => ({ ...item, checked: false })));
        break;
      case 'escape':
      case 'q':
        onCancel();
        break;
    }
  };

  const selected = items.filter(i => i.checked).map(i => i.value);

  return (
    <Box flexDirection="column" onKeyDown={handleKeyDown} focus>
      <Box borderStyle="round" padding={1} borderColor="cyan">
        <Text bold color="cyan">{title}</Text>
      </Box>

      <Box flexDirection="column" marginTop={1} gap={0}>
        {items.map((item, index) => (
          <Box key={item.value} paddingY={0}>
            <Text width={3} color={index === cursor ? 'cyan' : 'gray'}>
              {index === cursor ? '>' : ' '}
            </Text>
            <Text color={index === cursor ? 'green' : 'white'} bold={index === cursor}>
              [{item.checked ? 'x' : ' '}] {item.label}
            </Text>
          </Box>
        ))}
      </Box>

      <Box marginTop={1}>
        <Text dimColor>Space: toggle | a: all | n: none | Enter: confirm | Esc: cancel</Text>
      </Box>

      <Box marginTop={1}>
        <Text>Selected: {selected.length} items</Text>
      </Box>
    </Box>
  );
}

const checkboxCommand: ReactCommand = {
  name: 'checkbox',
  description: 'Multi-select list',
  aliases: ['checklist', 'multiselect'],
  type: 'react',
  execute: async (args: string, onClose: () => void) => {
    const options: CheckboxOption[] = [
      { label: 'Option 1', value: 'opt1' },
      { label: 'Option 2', value: 'opt2' },
      { label: 'Option 3', value: 'opt3' },
      { label: 'Option 4', value: 'opt4' },
    ];

    return (
      <CheckboxList
        title="Multi-select"
        options={options}
        onSubmit={(selected) => {
          console.log(`\nSelected: ${selected.join(', ')}\n`);
          onClose();
        }}
        onCancel={() => {
          console.log('\nCancelled\n');
          onClose();
        }}
      />
    );
  }
};

export default checkboxCommand;
