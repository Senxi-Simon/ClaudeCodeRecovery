/**
 * 简化版命令注册与管理器
 */

import type { SimpleCommandUnion, TextCommand, ReactCommand } from './types.js';

// 全局命令注册表
const commands: Map<string, SimpleCommandUnion> = new Map();
const aliases: Map<string, string> = new Map();

/**
 * 注册一个命令
 */
export function registerCommand(command: SimpleCommandUnion): void {
  // 检查命令是否启用
  if (command.isEnabled && !command.isEnabled()) {
    return;
  }

  commands.set(command.name, command);

  // 注册别名
  if (command.aliases) {
    for (const alias of command.aliases) {
      aliases.set(alias, command.name);
    }
  }
}

/**
 * 获取命令
 */
export function getCommand(name: string): SimpleCommandUnion | undefined {
  // 先直接查找
  let cmd = commands.get(name);
  if (cmd) return cmd;

  // 再通过别名查找
  const aliasTarget = aliases.get(name);
  if (aliasTarget) {
    return commands.get(aliasTarget);
  }

  return undefined;
}

/**
 * 获取所有可见命令
 */
export function getVisibleCommands(): SimpleCommandUnion[] {
  return Array.from(commands.values()).filter(cmd => !cmd.isHidden);
}

/**
 * 执行文本命令
 */
export async function executeTextCommand(name: string, args: string = ''): Promise<string | undefined> {
  const cmd = getCommand(name);
  if (!cmd || cmd.type !== 'text') {
    return undefined;
  }
  return cmd.execute(args);
}

/**
 * 执行React命令
 */
export async function executeReactCommand(
  name: string,
  args: string = '',
  onClose: () => void
): Promise<React.ReactNode | undefined> {
  const cmd = getCommand(name);
  if (!cmd || cmd.type !== 'react') {
    return undefined;
  }
  return cmd.execute(args, onClose);
}

/**
 * 解析命令行输入
 */
export function parseCommand(input: string): { name: string; args: string } {
  const trimmed = input.trim();
  if (!trimmed) {
    return { name: '', args: '' };
  }

  const parts = trimmed.split(/\s+/);
  const name = parts[0]?.toLowerCase() || '';
  const args = parts.slice(1).join(' ');

  return { name, args };
}
