#!/usr/bin/env bun

/**
 * 高级输入框组件
 * 支持多种类型、验证、密码模式、前缀/后缀
 */

import React, { useState, useRef } from 'react';
import { Box, Text } from 'ink';

interface InputProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly placeholder?: string;
  readonly type?: 'text' | 'password' | 'number' | 'email';
  readonly variant?: 'default' | 'success' | 'warning' | 'danger';
  readonly size?: 'small' | 'medium' | 'large';
  readonly disabled?: boolean;
  readonly autoFocus?: boolean;
  readonly prefix?: string;
  readonly suffix?: string;
  readonly maxLength?: number;
  readonly onSubmit?: () => void;
}

const variantStyles = {
  default: {
    borderColor: 'white',
    textColor: 'white'
  },
  success: {
    borderColor: 'green',
    textColor: 'green'
  },
  warning: {
    borderColor: 'yellow',
    textColor: 'yellow'
  },
  danger: {
    borderColor: 'red',
    textColor: 'red'
  }
};

const sizeStyles = {
  small: {
    paddingX: 1,
    paddingY: 0,
    height: 1
  },
  medium: {
    paddingX: 2,
    paddingY: 1,
    height: 1
  },
  large: {
    paddingX: 3,
    paddingY: 1,
    height: 1
  }
};

export default function AdvancedInput({
  value,
  onChange,
  placeholder = '',
  type = 'text',
  variant = 'default',
  size = 'medium',
  disabled = false,
  autoFocus = false,
  prefix,
  suffix,
  maxLength,
  onSubmit
}: InputProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const inputRef = useRef<any>(null);

  const style = variantStyles[variant];
  const sizeStyle = sizeStyles[size];

  const displayValue = type === 'password' ? '*'.repeat(value.length) : value;
  const showPlaceholder = value.length === 0 && placeholder;

  const handleKeyDown = (event: any) => {
    if (disabled) return;

    switch (event.key) {
      case 'backspace':
        if (value.length > 0) {
          onChange(value.slice(0, -1));
        }
        event.preventDefault();
        break;
      case 'delete':
        // Delete键向前删除
        if (value.length > 0) {
          onChange(value.slice(0, -1));
        }
        event.preventDefault();
        break;
      case 'return':
      case 'enter':
        if (onSubmit) {
          onSubmit();
        }
        event.preventDefault();
        break;
      default:
        // 处理普通字符输入
        if (event.key.length === 1 && !event.ctrlKey && !event.metaKey) {
          const newValue = value + event.key;
          if (!maxLength || newValue.length <= maxLength) {
            onChange(newValue);
          }
          event.preventDefault();
        }
    }
  };

  const handleClick = () => {
    if (!disabled && inputRef.current) {
      inputRef.current.focus();
    }
  };

  let borderColor = style.borderColor;
  if (isFocused) borderColor = 'cyan';
  else if (isHovered && !disabled) borderColor = 'cyan';
  if (disabled) borderColor = 'gray';

  return (
    <Box
      ref={inputRef}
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
      borderStyle={isFocused ? 'double' : 'single'}
      borderColor={borderColor}
      cursor={disabled ? 'not-allowed' : 'beam'}
    >
      {prefix && (
        <Text color="gray">
          {prefix}
        </Text>
      )}

      {showPlaceholder ? (
        <Text color="gray" italic>
          {placeholder}
        </Text>
      ) : (
        <Text color={disabled ? 'gray' : style.textColor}>
          {displayValue || ''}
        </Text>
      )}

      {suffix && (
        <Text color="gray">
          {suffix}
        </Text>
      )}

      {/* 光标 */}
      {isFocused && (
        <Text color="white">
          {' '}
        </Text>
      )}
    </Box>
  );
}
