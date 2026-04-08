#!/usr/bin/env bun

/**
 * 新命令验证程序
 * 验证所有新命令能正常执行
 */

import { render, Box, Text } from 'ink';
import { registerCommand, executeTextCommand } from './commands.js';
import statusCmd from './status-command.js';
import historyCmd from './history-command.js';
import exitCmd from './exit-command.js';
import echoCmd from './echo-command.js';
import timeCmd from './time-command.js';
import whoamiCmd from './whoami-command.js';

// 注册新命令
registerCommand(statusCmd);
registerCommand(historyCmd);
registerCommand(exitCmd);
registerCommand(echoCmd);
registerCommand(timeCmd);
registerCommand(whoamiCmd);

async function testCommands() {
  console.log('\n🧪 新命令验证\n');
  console.log('═'.repeat(50));

  const tests = [
    { name: 'status', desc: '显示系统状态' },
    { name: 'history', desc: '显示命令历史' },
    { name: 'echo Hello World', desc: '回显文本' },
    { name: 'time', desc: '显示当前时间' },
    { name: 'whoami', desc: '显示用户信息' },
  ];

  for (const test of tests) {
    process.stdout.write(`\n📌 ${test.name}: ${test.desc}\n`);
    process.stdout.write('─'.repeat(40) + '\n');

    const result = await executeTextCommand(test.name.split(' ')[0], test.name.includes(' ') ? test.name.split(' ').slice(1).join(' ') : '');

    if (result) {
      console.log(result);
    } else {
      console.log('(无输出)');
    }
  }

  console.log('\n' + '═'.repeat(50));
  console.log('✅ 新命令验证完成\n');
}

testCommands().catch(console.error);
