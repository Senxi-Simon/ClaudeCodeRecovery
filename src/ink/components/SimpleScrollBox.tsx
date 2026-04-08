#!/usr/bin/env bun

/**
 * 简化版ScrollBox组件
 * 用于测试基础滚动功能
 */

import React from 'react';
import Box from './Box.js';

interface Props {
  readonly children?: React.ReactNode;
  readonly height?: number;
  readonly overflow?: 'hidden' | 'scroll';
}

export default function SimpleScrollBox({
  children,
  height = 10,
  overflow = 'scroll'
}: Props) {
  return (
    <Box
      height={height}
      overflowY={overflow}
      borderStyle="single"
      padding={1}
    >
      {children}
    </Box>
  );
}
