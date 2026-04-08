#!/usr/bin/env bun

/**
 * 简化版Button组件
 * 用于测试基础按钮交互功能
 */

import React, { useState } from 'react';
import Box from './Box.js';
import Text from './Text.js';

interface ButtonState {
  readonly focused: boolean;
  readonly hovered: boolean;
  readonly active: boolean;
}

interface Props {
  readonly children: ((state: ButtonState) => React.ReactNode) | React.ReactNode;
  readonly onAction: () => void;
  readonly tabIndex?: number;
  readonly autoFocus?: boolean;
  readonly disabled?: boolean;
}

export default function SimpleButton({
  children,
  onAction,
  tabIndex = 0,
  autoFocus = false,
  disabled = false
}: Props) {
  const [isFocused, setIsFocused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const state: ButtonState = {
    focused: isFocused,
    hovered: isHovered,
    active: isActive
  };

  const content = typeof children === 'function' ? children(state) : children;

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

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => setIsFocused(false);
  const handleMouseEnter = () => setIsHovered(true);
  const handleMouseLeave = () => setIsHovered(false);

  return (
    <Box
      tabIndex={disabled ? -1 : tabIndex}
      autoFocus={autoFocus}
      onKeyDown={handleKeyDown}
      onClick={handleClick}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      paddingX={2}
      paddingY={1}
      backgroundColor={disabled ? 'gray' : (isActive ? 'blue' : (isHovered ? 'cyan' : 'blue'))}
      cursor={disabled ? 'not-allowed' : 'pointer'}
    >
      <Text color={disabled ? 'gray' : 'white'} bold={!disabled}>
        {content}
      </Text>
    </Box>
  );
}

export type { ButtonState };
