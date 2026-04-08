#!/usr/bin/env bun

/**
 * 简化版Link组件
 * 用于测试超链接功能
 */

import React from 'react';
import Text from './Text.js';

interface Props {
  readonly children?: React.ReactNode;
  readonly url: string;
  readonly fallback?: React.ReactNode;
}

export default function SimpleLink({
  children,
  url,
  fallback
}: Props) {
  const content = children ?? url;

  // 简化版本：总是显示为可点击的链接
  return (
    <Text color="cyan" underline>
      {fallback ?? content}
    </Text>
  );
}
