/**
 * 简化版命令类型定义
 * 用于测试和原型开发
 */

import React from 'react';

export type SimpleCommandType = 'text' | 'react';

export interface SimpleCommand {
  name: string;
  description: string;
  type: SimpleCommandType;
  aliases?: string[];
  isEnabled?: () => boolean;
  isHidden?: boolean;
}

export interface TextCommand extends SimpleCommand {
  type: 'text';
  execute: (args: string) => Promise<string>;
}

export interface ReactCommand extends SimpleCommand {
  type: 'react';
  execute: (args: string, onClose: () => void) => Promise<React.ReactNode>;
}

export type SimpleCommandUnion = TextCommand | ReactCommand;

export function isTextCommand(cmd: SimpleCommandUnion): cmd is TextCommand {
  return cmd.type === 'text';
}

export function isReactCommand(cmd: SimpleCommandUnion): cmd is ReactCommand {
  return cmd.type === 'react';
}
