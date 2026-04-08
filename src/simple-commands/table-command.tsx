/**
 * React 表格选择命令
 * 表格形式展示数据，支持键盘导航
 */

import React, { useState } from 'react';
import { Box, Text } from 'ink';
import type { ReactCommand } from './types.js';

interface TableRow {
  id: string;
  cells: string[];
}

interface TableSelectProps {
  headers: string[];
  rows: TableRow[];
  onSelect: (row: TableRow) => void;
  onCancel: () => void;
}

function TableSelect({ headers, rows, onSelect, onCancel }: TableSelectProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const colWidths = headers.map((h, i) =>
    Math.max(h.length, ...rows.map(r => r.cells[i]?.length || 0)) + 2
  );

  const handleKeyDown = (event: any) => {
    switch (event.key) {
      case 'up':
      case 'k':
        setSelectedIndex(prev => Math.max(0, prev - 1));
        break;
      case 'down':
      case 'j':
        setSelectedIndex(prev => Math.min(rows.length - 1, prev + 1));
        break;
      case 'pageup':
        setSelectedIndex(prev => Math.max(0, prev - 5));
        break;
      case 'pagedown':
        setSelectedIndex(prev => Math.min(rows.length - 1, prev + 5));
        break;
      case 'home':
        setSelectedIndex(0);
        break;
      case 'end':
        setSelectedIndex(rows.length - 1);
        break;
      case 'return':
      case 'enter':
        onSelect(rows[selectedIndex]);
        break;
      case 'escape':
      case 'q':
        onCancel();
        break;
    }
  };

  // 绘制边框
  const borderTop = '┌' + colWidths.map(w => '─'.repeat(w)).join('┬') + '┐';
  const borderMid = '├' + colWidths.map(w => '─'.repeat(w)).join('┼') + '┤';
  const borderBot = '└' + colWidths.map(w => '─'.repeat(w)).join('┴') + '┘';

  return (
    <Box
      flexDirection="column"
      onKeyDown={handleKeyDown}
      focus
    >
      <Box borderStyle="round" padding={1} borderColor="cyan">
        <Text bold color="cyan">📊 表格选择</Text>
      </Box>

      <Box flexDirection="column" marginTop={1}>
        {/* 表头 */}
        <Text>{borderTop}</Text>
        <Text>
          {headers.map((h, i) =>
            h.padEnd(colWidths[i]).split('').map((c, j) =>
              i === 0 && selectedIndex === 0 ? <Text key={j} bold>{c}</Text> : <Text key={j}>{c}</Text>
            )
          )}
        </Text>
        <Text>{borderMid}</Text>

        {/* 数据行 */}
        {rows.map((row, rowIndex) => (
          <Text key={row.id}>
            {row.cells.map((cell, cellIndex) => {
              const text = cell.padEnd(colWidths[cellIndex]);
              const isSelected = rowIndex === selectedIndex;
              return isSelected ? (
                <Text key={cellIndex} color="cyan" bold>{text}</Text>
              ) : (
                <Text key={cellIndex}>{text}</Text>
              );
            })}
          </Text>
        ))}
        <Text>{borderBot}</Text>
      </Box>

      <Box marginTop={1}>
        <Text dimColor>↑/↓ 选择, Enter 确认, Esc 取消</Text>
      </Box>
    </Box>
  );
}

const tableSelectCommand: ReactCommand = {
  name: 'tableselect',
  description: '表格形式选择数据',
  aliases: ['table', 'tselect'],
  type: 'react',
  execute: async (args: string, onClose: () => void) => {
    const headers = ['ID', '名称', '状态', '优先级'];
    const rows: TableRow[] = [
      { id: '1', cells: ['1', '项目Alpha', '进行中', '高'] },
      { id: '2', cells: ['2', '项目Beta', '待处理', '中'] },
      { id: '3', cells: ['3', '项目Gamma', '已完成', '低'] },
      { id: '4', cells: ['4', '项目Delta', '进行中', '高'] },
    ];

    return (
      <TableSelect
        headers={headers}
        rows={rows}
        onSelect={(row) => {
          console.log(`\n✅ 已选择: ${row.cells[1]} (${row.cells[2]})\n`);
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

export default tableSelectCommand;
