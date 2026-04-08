/**
 * React 进度条命令
 * 显示进度条动画
 */

import React, { useState, useEffect } from 'react';
import { Box, Text } from 'ink';
import type { ReactCommand } from './types.js';

interface ProgressBarProps {
  label: string;
  total: number;
  onComplete: () => void;
}

function ProgressBar({ label, total, onComplete }: ProgressBarProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (progress >= total) {
      setTimeout(onComplete, 500);
      return;
    }

    const timer = setTimeout(() => {
      setProgress(prev => Math.min(prev + 1, total));
    }, 50);

    return () => clearTimeout(timer);
  }, [progress, total, onComplete]);

  const percentage = Math.round((progress / total) * 100);
  const barWidth = 30;
  const filledWidth = Math.round((progress / total) * barWidth);
  const emptyWidth = barWidth - filledWidth;

  const bar = '█'.repeat(filledWidth) + '░'.repeat(emptyWidth);

  return (
    <Box flexDirection="column" padding={1}>
      <Box marginBottom={1}>
        <Text bold color="cyan">{label}</Text>
      </Box>

      <Box>
        <Text>进度: </Text>
        <Text color="cyan">{bar}</Text>
        <Text> {percentage}%</Text>
      </Box>

      <Box marginTop={1}>
        <Text dimColor>
          {progress} / {total} 步骤完成
        </Text>
      </Box>

      {progress >= total && (
        <Box marginTop={1}>
          <Text bold color="green">✅ 完成!</Text>
        </Box>
      )}
    </Box>
  );
}

const progressCommand: ReactCommand = {
  name: 'progress',
  description: '显示进度条',
  aliases: ['progressbar', 'loading'],
  type: 'react',
  execute: async (args: string, onClose: () => void) => {
    const total = parseInt(args.trim(), 10) || 20;
    const label = '任务进度';

    return (
      <ProgressBar
        label={label}
        total={Math.min(total, 50)}
        onComplete={onClose}
      />
    );
  }
};

export default progressCommand;
