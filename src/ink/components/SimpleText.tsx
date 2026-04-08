#!/usr/bin/env bun

/**
 * 简化版Text组件
 * 用于测试基础文本渲染功能
 */

import React, { type ReactNode } from 'react';

interface Props {
  readonly children?: ReactNode;
  readonly color?: string;
  readonly backgroundColor?: string;
  readonly bold?: boolean;
  readonly italic?: boolean;
  readonly underline?: boolean;
  readonly strikethrough?: boolean;
  readonly dim?: boolean;
  readonly inverse?: boolean;
  readonly wrap?: 'wrap' | 'truncate' | 'truncate-start' | 'truncate-middle' | 'truncate-end';
}

export default function SimpleText({
  children,
  color,
  backgroundColor,
  bold = false,
  italic = false,
  underline = false,
  strikethrough = false,
  dim = false,
  inverse = false,
  wrap = 'wrap'
}: Props) {
  if (children === undefined || children === null) {
    return null;
  }

  const textStyles = {
    ...(color && { color }),
    ...(backgroundColor && { backgroundColor }),
    ...(bold && { bold }),
    ...(dim && { dim }),
    ...(italic && { italic }),
    ...(underline && { underline }),
    ...(strikethrough && { strikethrough }),
    ...(inverse && { inverse })
  };

  const wrapStyles = {
    flexGrow: 0,
    flexShrink: 1,
    flexDirection: 'row',
    textWrap: wrap
  };

  return (
    <ink-text style={wrapStyles} textStyles={textStyles}>
      {children}
    </ink-text>
  );
}
