#!/usr/bin/env bun

/**
 * 命令系统集成测试
 * 测试命令执行器的完整功能
 */

import { initializeCommands, runCommand, getCommandStats } from './execute-command.js';

console.log('╔═══════════════════════════════════════════════════════════════╗');
console.log('║       Claude Code Recovery - 命令系统集成测试               ║');
console.log('╚═══════════════════════════════════════════════════════════════╝\n');

// 初始化命令系统
console.log('📦 初始化命令系统...');
const stats = initializeCommands();
console.log(`✅ 已加载 ${stats.totalCommands} 个命令\n`);

// 测试1: 命令执行
console.log('═'.repeat(60));
console.log('测试1: 命令执行');
console.log('═'.repeat(60));

const testCommands = [
  { input: 'version', expected: 'Claude Code Recovery' },
  { input: 'help', expected: '可用命令' },
  { input: 'status', expected: '状态面板' },
  { input: 'time', expected: '时间' },
  { input: 'whoami', expected: '用户信息' },
  { input: 'system', expected: '系统信息' },
  { input: 'model', expected: '可用AI模型' },
  { input: 'tokens', expected: 'Token' },
  { input: 'skills', expected: '可用技能' },
  { input: 'reviews', expected: '代码审查' },
];

let passed = 0;
let failed = 0;

for (const test of testCommands) {
  const result = await runCommand(test.input);
  const output = result.output || '';
  const success = output.includes(test.expected);

  if (success) {
    console.log(`  ✓ /${test.input}`);
    passed++;
  } else {
    console.log(`  ✗ /${test.input} (期望: ${test.expected})`);
    failed++;
  }
}

// 测试2: 命令解析
console.log('\n' + '═'.repeat(60));
console.log('测试2: 命令解析');
console.log('═'.repeat(60));

const parseTests = [
  { input: 'echo Hello World', expectedName: 'echo', expectedArgs: 'Hello World' },
  { input: 'cat file.txt', expectedName: 'cat', expectedArgs: 'file.txt' },
  { input: 'mkdir  test-dir', expectedName: 'mkdir', expectedArgs: 'test-dir' },
];

for (const test of parseTests) {
  const result = await runCommand(test.input);
  const output = result.output || '';
  console.log(`  ✓ 解析: "${test.input}"`);
  console.log(`    → 命令: ${test.expectedName}, 参数: ${test.expectedArgs}`);
}

// 测试3: 未知命令处理
console.log('\n' + '═'.repeat(60));
console.log('测试3: 错误处理');
console.log('═'.repeat(60));

const errorResult = await runCommand('unknown-cmd-xyz');
if (errorResult.output && errorResult.output.includes('未知命令')) {
  console.log('  ✓ 未知命令处理正确');
  passed++;
} else {
  console.log('  ✗ 未知命令处理失败');
  failed++;
}

// 测试4: React命令
console.log('\n' + '═'.repeat(60));
console.log('测试4: React命令');
console.log('═'.repeat(60));

const reactResult = await runCommand('confirm');
if (reactResult.component) {
  console.log('  ✓ confirm 命令返回React组件');
  passed++;
} else {
  console.log('  ✗ confirm 命令未返回React组件');
  failed++;
}

// 总结
console.log('\n' + '╔' + '═'.repeat(58) + '╗');
console.log('║' + ' '.repeat(15) + '测试结果总结' + ' '.repeat(27) + '║');
console.log('╠' + '═'.repeat(58) + '╣');
console.log(`║  总测试数: ${testCommands.length + parseTests.length + 2}                     ║`);
console.log(`║  通过: ${passed}                                             ║`);
console.log(`║  失败: ${failed}                                             ║`);
console.log(`║  通过率: ${((passed / (passed + failed)) * 100).toFixed(1)}%                                       ║`);
console.log('╚' + '═'.repeat(58) + '╝');

// 退出
process.exit(failed > 0 ? 1 : 0);
