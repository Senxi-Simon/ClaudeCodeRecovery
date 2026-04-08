#!/usr/bin/env bun

/**
 * 简化版Box组件
 * 用于测试基础布局功能
 */

import React, { type ReactNode } from 'react';

interface Props {
  readonly children?: ReactNode;
  readonly flexDirection?: 'row' | 'column';
  readonly justifyContent?: 'flex-start' | 'flex-end' | 'center' | 'space-between' | 'space-around';
  readonly alignItems?: 'flex-start' | 'flex-end' | 'center' | 'stretch';
  readonly padding?: number;
  readonly margin?: number;
  readonly width?: number | string;
  readonly height?: number | string;
  readonly backgroundColor?: string;
  readonly borderStyle?: 'single' | 'double' | 'round' | 'bold' | 'none';
}

export default function SimpleBox({
  children,
  flexDirection = 'row',
  justifyContent = 'flex-start',
  alignItems = 'stretch',
  padding = 0,
  margin = 0,
  width,
  height,
  backgroundColor,
  borderStyle = 'none'
}: Props) {
  return (
    <ink-box
      style={{
        flexDirection,
        justifyContent,
        alignItems,
        padding,
        margin,
        width,
        height,
        backgroundColor,
        borderStyle
      }}
    >
      {children}
    </ink-box>
  );
}
