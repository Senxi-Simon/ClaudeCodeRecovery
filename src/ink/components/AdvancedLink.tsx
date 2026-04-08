#!/usr/bin/env bun

/**
 * 高级链接组件
 * 支持多种样式、事件处理和自动检测
 */

import React from 'react';
import { Text } from 'ink';

interface LinkProps {
  readonly children?: React.ReactNode;
  readonly url: string;
  readonly variant?: 'default' | 'success' | 'warning' | 'danger';
  readonly bold?: boolean;
  readonly underline?: boolean;
  readonly onClick?: () => void;
}

const linkColors = {
  default: 'cyan',
  success: 'green',
  warning: 'yellow',
  danger: 'red'
};

export default function AdvancedLink({
  children,
  url,
  variant = 'default',
  bold = true,
  underline = true,
  onClick
}: LinkProps) {
  const content = children ?? url;
  const color = linkColors[variant];

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      // 默认行为：打开链接
      console.log('Opening link:', url);
      // 这里可以使用 open 库打开链接
    }
  };

  return (
    <Text
      color={color}
      bold={bold}
      underline={underline}
      onClick={handleClick}
      cursor="pointer"
    >
      {content}
    </Text>
  );
}
