#!/usr/bin/env bun

/**
 * 高级按钮组件
 * 支持主题变化、状态管理、事件处理
 */

import React, { useState } from 'react';
import { Box, Text } from 'ink';

interface ButtonProps {
  readonly children: React.ReactNode;
  readonly onAction: () => void;
  readonly variant?: 'primary' | 'secondary' | 'danger' | 'success';
  readonly size?: 'small' | 'medium' | 'large';
  readonly disabled?: boolean;
  readonly autoFocus?: boolean;
}

const buttonStyles = {
  primary: {
    backgroundColor: 'blue',
    textColor: 'white'
  },
  secondary: {
    backgroundColor: 'gray',
    textColor: 'white'
  },
  danger: {
    backgroundColor: 'red',
    textColor: 'white'
  },
  success: {
    backgroundColor: 'green',
    textColor: 'white'
  }
};

const sizeStyles = {
  small: {
    paddingX: 1,
    paddingY: 0
  },
  medium: {
    paddingX: 2,
    paddingY: 1
  },
  large: {
    paddingX: 3,
    paddingY: 2
  }
};

export default function AdvancedButton({
  children,
  onAction,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  autoFocus = false
}: ButtonProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const style = buttonStyles[variant];
  const sizeStyle = sizeStyles[size];

  const handleKeyDown = (event: any) => {
    if (disabled) return;
    if (event.key === 'return' || event.key === ' ') {
      event.preventDefault();
      setIsActive(true);
      onAction();
      setTimeout(() => setIsActive(false), 100);
    }
  };

  const handleClick = () => {
    if (disabled) return;
    setIsActive(true);
    onAction();
    setTimeout(() => setIsActive(false), 100);
  };

  let backgroundColor = style.backgroundColor;
  if (isFocused) backgroundColor = 'cyan';
  if (isHovered) backgroundColor = 'cyan';
  if (isActive) backgroundColor = 'blue';
  if (disabled) backgroundColor = 'gray';

  return (
    <Box
      tabIndex={disabled ? -1 : 0}
      autoFocus={autoFocus}
      onKeyDown={handleKeyDown}
      onClick={handleClick}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      paddingX={sizeStyle.paddingX}
      paddingY={sizeStyle.paddingY}
      backgroundColor={backgroundColor}
      cursor={disabled ? 'not-allowed' : 'pointer'}
      borderStyle={isFocused ? 'double' : 'single'}
    >
      <Text color={disabled ? 'gray' : style.textColor} bold={!disabled}>
        {children}
      </Text>
    </Box>
  );
}
