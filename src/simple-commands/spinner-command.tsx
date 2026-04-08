/**
 * React 加载动画命令
 * 显示加载状态的交互式组件
 */

import React, { useState, useEffect } from 'react';
import { Box, Text } from 'ink';
import type { ReactCommand } from './types.js';

type SpinnerVariant = 'dots' | 'line' | 'star' | 'arrow';

interface SpinnerProps {
  message: string;
  variant?: SpinnerVariant;
  duration?: number;
  onComplete?: () => void;
}

const spinners: Record<SpinnerVariant, string[]> = {
  dots: ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'],
  line: ['|', '/', '─', '\\'],
  star: ['✶', '✸', '✹', '✺', '✹', '✸'],
  arrow: ['→', '↗', '↑', '↖', '←', '↙', '↓', '↘'],
};

function Spinner({ message, variant = 'dots', duration = 3000, onComplete }: SpinnerProps) {
  const [frame, setFrame] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrame(f => (f + 1) % spinners[variant].length);
      setProgress(p => Math.min(p + 100 / (duration / 50), 100));
    }, 50);

    const timeout = setTimeout(() => {
      clearInterval(interval);
      onComplete?.();
    }, duration);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, [variant, duration, onComplete]);

  const spinnerFrames = spinners[variant];
  const currentSpinner = spinnerFrames[frame];
  const barWidth = 20;
  const filledWidth = Math.round((progress / 100) * barWidth);
  const bar = '█'.repeat(filledWidth) + '░'.repeat(barWidth - filledWidth);

  return (
    <Box flexDirection="column" padding={1} borderStyle="round" borderColor="cyan">
      <Box borderStyle="single" padding={1} marginBottom={1}>
        <Text bold color="cyan">⏳ 加载中</Text>
      </Box>

      <Box marginBottom={1}>
        <Text color="cyan">{currentSpinner}</Text>
        <Text> </Text>
        <Text>{message}</Text>
      </Box>

      <Box marginBottom={1}>
        <Text dimColor>[{bar}]</Text>
      </Box>

      <Box>
        <Text dimColor>{Math.round(progress)}%</Text>
      </Box>
    </Box>
  );
}

const spinnerCommand: ReactCommand = {
  name: 'spinner',
  description: '显示加载动画',
  aliases: ['loading', 'wait', 'spin'],
  type: 'react',
  execute: async (args: string, onClose: () => void) => {
    const parts = args.trim().split(/\s+/);
    const message = parts[0] || '请稍候...';
    const variant = (parts[1] as SpinnerVariant) || 'dots';
    const duration = parseInt(parts[2], 10) || 3000;

    const validVariants: SpinnerVariant[] = ['dots', 'line', 'star', 'arrow'];
    const selectedVariant = validVariants.includes(variant) ? variant : 'dots';

    return (
      <Spinner
        message={message}
        variant={selectedVariant}
        duration={duration}
        onComplete={() => {
          console.log('\n✅ 加载完成\n');
          onClose();
        }}
      />
    );
  },
};

export default spinnerCommand;
