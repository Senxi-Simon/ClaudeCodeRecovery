#!/usr/bin/env bun

/**
 * 命令系统演示程序
 * 展示命令执行功能
 */

import React, { useState, useEffect } from 'react';
import { render, Text, Box } from 'ink';

import { registerCommand, executeTextCommand, getVisibleCommands } from './commands.js';
import version from './version-command.js';
import help from './help-command.js';

// 注册命令
registerCommand(version);
registerCommand(help);

const DemoApp: React.FC = () => {
  const [output, setOutput] = useState<string[]>([]);

  useEffect(() => {
    const runDemo = async () => {
      setOutput(['命令系统演示程序', '================', '']);

      // 演示 /help
      setOutput(prev => [...prev, '$ /help']);
      const helpResult = await executeTextCommand('help', '');
      if (helpResult) {
        const lines = helpResult.split('\n').slice(0, 6); // 只显示前几行
        setOutput(prev => [...prev, ...lines, '  ... (更多内容)', '']);
      }

      // 演示 /version
      setOutput(prev => [...prev, '$ /version']);
      const versionResult = await executeTextCommand('version', '');
      if (versionResult) {
        setOutput(prev => [...prev, versionResult, '']);
      }

      setOutput(prev => [...prev, '演示完成！']);
    };

    runDemo();
  }, []);

  return (
    <Box flexDirection="column" padding={1}>
      <Box borderStyle="single" padding={1} marginBottom={1}>
        <Text bold color="blue">🎮 命令系统演示</Text>
      </Box>

      {output.map((line, index) => (
        <Text key={index}>{line}</Text>
      ))}
    </Box>
  );
};

async function main() {
  console.log();
  const { unmount } = render(<DemoApp />);
  await new Promise(resolve => setTimeout(resolve, 3000));
  unmount();
  console.log();
}

main().catch(console.error);
