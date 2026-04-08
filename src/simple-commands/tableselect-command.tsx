/**
 * React 表格选择命令
 * 提供表格形式的选择界面
 */

import React, { useState } from 'react';
import { Box, Text } from 'ink';
import type { ReactCommand } from './types.js';

interface TableItem {
  id: string;
  name: string;
  status: string;
  priority: string;
}

interface TableSelectProps {
  title: string;
  items: TableItem[];
  onSelect: (item: TableItem) => void;
  onCancel: () => void;
}

function TableSelect({ title, items, onSelect, onCancel }: TableSelectProps) {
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
      case 'return':
      case 'enter':
        onSelect(items[cursor]);
        break;
      case 'escape':
      case 'q':
        onCancel();
        break;
    }
  };

  const colWidths = [8, 20, 12, 12];
  const totalWidth = colWidths.reduce((a, b) => a + b, 0) + 10;

  const renderBorderTop = () => (
    <Box>
      <Text dimColor>┌{colWidths.map(w => '─'.repeat(w)).join('┬')}┐</Text>
    </Box>
  );

  const renderHeader = () => (
    <Box>
      <Text dimColor>│</Text>
      <Text dimColor> {'ID'.padEnd(colWidths[0])} │</Text>
      <Text dimColor> {'名称'.padEnd(colWidths[1])} │</Text>
      <Text dimColor> {'状态'.padEnd(colWidths[2])} │</Text>
      <Text dimColor> {'优先级'.padEnd(colWidths[3])} │</Text>
    </Box>
  );

  const renderSeparator = () => (
    <Box>
      <Text dimColor>├{colWidths.map(w => '─'.repeat(w)).join('┼')}┤</Text>
    </Box>
  );

  const renderRow = (item: TableItem, index: number) => {
    const isSelected = index === cursor;
    const bgColor = isSelected ? 'cyan' : undefined;
    const textColor = isSelected ? 'black' : 'white';

    return (
      <Box key={item.id} backgroundColor={bgColor}>
        <Text dimColor={!isSelected}>│</Text>
        <Text color={textColor}> {item.id.padEnd(colWidths[0])} │</Text>
        <Text color={textColor}> {item.name.padEnd(colWidths[1])} │</Text>
        <Text color={textColor}> {item.status.padEnd(colWidths[2])} │</Text>
        <Text color={textColor}> {item.priority.padEnd(colWidths[3])} │</Text>
      </Box>
    );
  };

  const renderBorderBottom = () => (
    <Box>
      <Text dimColor>└{colWidths.map(w => '─'.repeat(w)).join('┴')}┘</Text>
    </Box>
  );

  return (
    <Box
      flexDirection="column"
      onKeyDown={handleKeyDown}
      focus
    >
      <Box borderStyle="round" padding={1} borderColor="cyan" marginBottom={1}>
        <Text bold color="cyan">{title}</Text>
      </Box>

      {items.length === 0 ? (
        <Box padding={1}>
          <Text dimColor>没有数据</Text>
        </Box>
      ) : (
        <>
          {renderBorderTop()}
          {renderHeader()}
          {renderSeparator()}
          {items.map((item, index) => renderRow(item, index))}
          {renderBorderBottom()}
        </>
      )}

      <Box borderStyle="single" padding={1} marginTop={1}>
        <Text dimColor>
          ↑/↓ 或 k/j 选择，Enter 确认，Esc 取消 (q)
        </Text>
      </Box>
    </Box>
  );
}

const tableselectCommand: ReactCommand = {
  name: 'tableselect',
  description: '表格选择界面',
  aliases: ['table', 'tselect'],
  type: 'react',
  execute: async (args: string, onClose: () => void) => {
    const defaultItems: TableItem[] = [
      { id: '001', name: 'project-alpha', status: 'running', priority: 'high' },
      { id: '002', name: 'project-beta', status: 'stopped', priority: 'medium' },
      { id: '003', name: 'project-gamma', status: 'running', priority: 'low' },
      { id: '004', name: 'project-delta', status: 'pending', priority: 'high' },
    ];

    const title = args.trim() || '请选择项目';

    return (
      <TableSelect
        title={title}
        items={defaultItems}
        onSelect={(item) => {
          console.log(`\n✅ 已选择: ${item.name} (${item.status})\n`);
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

export default tableselectCommand;