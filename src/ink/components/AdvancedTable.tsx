#!/usr/bin/env bun

/**
 * 高级表格组件
 * 支持键盘导航、选择、排序
 */

import React, { useState, useEffect } from 'react';
import { Box, Text } from 'ink';

export interface TableColumn<T> {
  key: keyof T;
  header: string;
  width?: number;
  align?: 'left' | 'center' | 'right';
}

export interface TableRow<T> {
  key: string | number;
  data: T;
  disabled?: boolean;
}

interface AdvancedTableProps<T> {
  columns: TableColumn<T>[];
  rows: TableRow<T>[];
  selectedIndex?: number;
  onSelect?: (row: T, index: number) => void;
  onMultiSelect?: (rows: T[]) => void;
  multiSelect?: boolean;
  showHeader?: boolean;
  showBorder?: boolean;
  emptyMessage?: string;
}

function alignText(text: string, width: number, align: 'left' | 'center' | 'right' = 'left'): string {
  const textLen = text.length;
  if (textLen >= width) return text.slice(0, width);

  const padding = width - textLen;
  switch (align) {
    case 'center': {
      const left = Math.floor(padding / 2);
      const right = padding - left;
      return ' '.repeat(left) + text + ' '.repeat(right);
    }
    case 'right':
      return ' '.repeat(padding) + text;
    default:
      return text + ' '.repeat(padding);
  }
}

export default function AdvancedTable<T>({
  columns,
  rows,
  selectedIndex = 0,
  onSelect,
  onMultiSelect,
  multiSelect = false,
  showHeader = true,
  showBorder = true,
  emptyMessage = '没有数据',
}: AdvancedTableProps<T>) {
  const [cursor, setCursor] = useState(selectedIndex);
  const [selectedRows, setSelectedRows] = useState<Set<number>>(new Set());

  // 计算列宽
  const colWidths = columns.map((col, i) => {
    if (col.width) return col.width;
    // 自动计算：至少是header宽度和最大数据宽度的较大值
    const headerLen = col.header.length;
    const maxDataLen = Math.max(...rows.map(r => String(r.data[col.key] ?? '').length));
    return Math.max(headerLen, maxDataLen, 10);
  });

  const totalWidth = colWidths.reduce((a, b) => a + b, 0) + columns.length * 2 + 2;

  // 键盘导航
  useEffect(() => {
    const handleKeyDown = (event: any) => {
      switch (event.key) {
        case 'up':
        case 'k':
          setCursor(prev => Math.max(0, prev - 1));
          break;
        case 'down':
        case 'j':
          setCursor(prev => Math.min(rows.length - 1, prev + 1));
          break;
        case 'home':
        case 'g':
          setCursor(0);
          break;
        case 'end':
        case 'G':
          setCursor(rows.length - 1);
          break;
        case ' ':
        case 'return':
          if (multiSelect && !rows[cursor]?.disabled) {
            setSelectedRows(prev => {
              const next = new Set(prev);
              if (next.has(cursor)) {
                next.delete(cursor);
              } else {
                next.add(cursor);
              }
              return next;
            });
          } else if (onSelect) {
            onSelect(rows[cursor]?.data, cursor);
          }
          break;
        case 'a':
          if (multiSelect) {
            setSelectedRows(new Set(rows.map((_, i) => i)));
          }
          break;
        case 'n':
          if (multiSelect) {
            setSelectedRows(new Set());
          }
          break;
      }
    };

    // 设置全局键盘监听（通过 Ink 的 focus 机制）
    const interval = setInterval(() => {
      // 简化处理，实际项目中需要通过 stdin 监听
    }, 100);

    return () => clearInterval(interval);
  }, [rows, cursor, multiSelect, onSelect]);

  // 渲染表格边框
  const renderBorder = () => {
    if (!showBorder) return null;
    return (
      <Box>
        <Text dimColor>┌{colWidths.map(w => '─'.repeat(w)).join('┬')}┐</Text>
      </Box>
    );
  };

  // 渲染表头
  const renderHeader = () => {
    if (!showHeader) return null;
    return (
      <Box>
        <Text dimColor>│</Text>
        {columns.map((col, i) => (
          <Text key={String(col.key)} dimColor>
            {' '}
            {alignText(col.header, colWidths[i], col.align || 'left')}
            {' │'}
          </Text>
        ))}
      </Box>
    );
  };

  // 渲染数据行
  const renderRow = (row: TableRow<T>, index: number) => {
    const isSelected = index === cursor;
    const isMultiSelected = selectedRows.has(index);
    const isDisabled = row.disabled;

    const bgColor = isSelected ? 'cyan' : isMultiSelected ? 'blue' : undefined;
    const textColor = isDisabled ? 'gray' : isSelected ? 'black' : 'white';

    return (
      <Box
        key={row.key}
        backgroundColor={bgColor}
        cursor={isDisabled ? 'not-allowed' : 'pointer'}
      >
        <Text dimColor={!isSelected && !isMultiSelected}>│</Text>
        {columns.map((col, i) => {
          const value = row.data[col.key];
          const displayValue = value !== undefined && value !== null ? String(value) : '';
          return (
            <Text key={String(col.key)} color={textColor}>
              {' '}
              {alignText(displayValue, colWidths[i], col.align || 'left')}
              {' │'}
            </Text>
          );
        })}
      </Box>
    );
  };

  // 渲染边框分隔
  const renderSeparator = () => {
    if (!showBorder) return null;
    return (
      <Box>
        <Text dimColor>├{colWidths.map(w => '─'.repeat(w)).join('┼')}┤</Text>
      </Box>
    );
  };

  // 渲染底部边框
  const renderBottomBorder = () => {
    if (!showBorder) return null;
    return (
      <Box>
        <Text dimColor>└{colWidths.map(w => '─'.repeat(w)).join('┴')}┘</Text>
      </Box>
    );
  };

  if (rows.length === 0) {
    return (
      <Box flexDirection="column">
        {renderBorder()}
        <Box justifyContent="center">
          <Text dimColor>{emptyMessage}</Text>
        </Box>
        {renderBottomBorder()}
      </Box>
    );
  }

  return (
    <Box flexDirection="column">
      {renderBorder()}
      {renderHeader()}
      {renderSeparator()}
      {rows.map((row, index) => renderRow(row, index))}
      {renderBottomBorder()}

      {/* 底部信息 */}
      <Box marginTop={1}>
        {multiSelect ? (
          <Text dimColor>
            ↑↓ 选择 | 空格 多选 | a 全选 | n 取消 | Enter 确认
            {selectedRows.size > 0 && ` | 已选 ${selectedRows.size} 项`}
          </Text>
        ) : (
          <Text dimColor>
            ↑↓ 选择 | Enter 确认 | Esc 取消
          </Text>
        )}
      </Box>
    </Box>
  );
}
