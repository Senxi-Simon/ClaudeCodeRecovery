#!/usr/bin/env bun

/**
 * 调试命令行参数
 */

console.log('命令行参数:');
console.log('process.argv:', process.argv);
console.log('slice(2):', process.argv.slice(2));

const args = process.argv.slice(2);

if (args.length > 0) {
  const firstArg = args[0];
  console.log('第一个参数:', firstArg);

  if (firstArg === '/help' || firstArg === '/h' || firstArg === '/?') {
    console.log('✓ 检测到 /help 命令');
  }

  if (firstArg === '/version' || firstArg === '/v' || firstArg === '/ver') {
    console.log('✓ 检测到 /version 命令');
  }
}

console.log('调试完成');
