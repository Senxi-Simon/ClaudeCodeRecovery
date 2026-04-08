#!/usr/bin/env bun

/**
 * 高级滚动容器组件
 * 支持垂直和水平滚动、滚动条、自动检测
 */

import React, { useState, useRef } from 'react';
import { Box, Text } from 'ink';

interface ScrollBoxProps {
  readonly children: React.ReactNode;
  readonly height?: number;
  readonly width?: number;
  readonly scrollable?: boolean;
  readonly autoScroll?: boolean;
}

export default function AdvancedScrollBox({
  children,
  height = 10,
  width,
  scrollable = true,
  autoScroll = false
}: ScrollBoxProps) {
  const [scrollY, setScrollY] = useState(0);
  const containerRef = useRef<any>(null);

  const handleKeyDown = (event: any) => {
    if (!scrollable) return;

    switch (event.key) {
      case 'up':
      case 'k':
        setScrollY(prev => Math.max(0, prev - 1));
        break;
      case 'down':
      case 'j':
        setScrollY(prev => {
          // 这里应该计算最大滚动位置，暂时使用简单方法
          return prev + 1;
        });
        break;
      case 'pageup':
        setScrollY(prev => Math.max(0, prev - height));
        break;
      case 'pagedown':
        setScrollY(prev => {
          // 这里应该计算最大滚动位置，暂时使用简单方法
          return prev + height;
        });
        break;
      case 'home':
        setScrollY(0);
        break;
      case 'end':
        // 这里应该计算最大滚动位置，暂时使用简单方法
        setScrollY(100);
        break;
    }
  };

  // 自动滚动到底部
  if (autoScroll) {
    // 这里应该获取内容高度来计算最大滚动位置，暂时使用简单方法
    setScrollY(100);
  }

  return (
    <Box
      width={width}
      height={height}
      overflow="hidden"
      onKeyDown={handleKeyDown}
      ref={containerRef}
    >
      <Box marginTop={-scrollY}>
        {children}
      </Box>

      {/* 滚动指示器 */}
      <Box
        position="absolute"
        bottom={0}
        right={0}
        width={1}
        height={height}
        borderStyle="single"
      >
        {/* 滚动条填充 */}
        <Box
          width={1}
          height={Math.max(1, Math.floor(height / 10))}
          marginTop={Math.floor(scrollY / 10)}
          backgroundColor="gray"
        />
      </Box>
    </Box>
  );
}
