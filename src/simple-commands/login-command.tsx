/**
 * 登录命令
 * React交互式登录界面
 */

import React, { useState } from 'react';
import { Box, Text } from 'ink';
import type { ReactCommand } from './types.js';
import { authService } from '../services/authService.js';

interface LoginFormProps {
  onSuccess: () => void;
  onCancel: () => void;
}

function LoginForm({ onSuccess, onCancel }: LoginFormProps) {
  const [step, setStep] = useState<'api-key' | 'validating' | 'success' | 'error'>('api-key');
  const [apiKey, setApiKey] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!apiKey.trim()) {
      setError('请输入 API Key');
      return;
    }

    if (!authService.validateApiKey(apiKey)) {
      setError('API Key 格式不正确，应以 sk-ant- 开头');
      return;
    }

    setIsLoading(true);
    setStep('validating');

    // 模拟验证过程
    await new Promise(resolve => setTimeout(resolve, 1000));

    try {
      authService.login(apiKey);
      setStep('success');
      setTimeout(onSuccess, 1000);
    } catch (err) {
      setStep('error');
      setError(`登录失败: ${err}`);
    }

    setIsLoading(false);
  };

  const handleCancel = () => {
    onCancel();
  };

  return (
    <Box flexDirection="column" padding={1} borderStyle="round" borderColor="cyan">
      <Box borderStyle="single" padding={1} marginBottom={1}>
        <Text bold color="cyan">🔐 Claude Code 登录</Text>
      </Box>

      {step === 'api-key' && (
        <>
          <Text>请输入您的 Anthropic API Key:</Text>
          <Text dimColor>格式: sk-ant-api03-...</Text>
          <Box marginTop={1}>
            <Text color="gray">{'> '}</Text>
            <Text color="white">{apiKey}</Text>
            <Text color="gray">_</Text>
          </Box>
          {error && (
            <Text color="red" marginTop={1}>{error}</Text>
          )}
          <Box marginTop={1}>
            <Text dimColor>按 Enter 登录，Esc 取消</Text>
          </Box>
        </>
      )}

      {step === 'validating' && (
        <>
          <Text>🔄 正在验证 API Key...</Text>
        </>
      )}

      {step === 'success' && (
        <>
          <Text color="green">✅ 登录成功！</Text>
        </>
      )}

      {step === 'error' && (
        <>
          <Text color="red">❌ {error}</Text>
          <Box marginTop={1}>
            <Text dimColor>按任意键重试，Esc 取消</Text>
          </Box>
        </>
      )}
    </Box>
  );
}

const loginCommand: ReactCommand = {
  name: 'login',
  description: '登录Claude Code',
  aliases: ['auth', 'signin'],
  type: 'react',
  execute: async (args: string, onClose: () => void) => {
    // 如果已经登录，显示当前状态
    if (authService.isAuthenticated()) {
      const state = authService.getState();
      return (
        <Box flexDirection="column" padding={1} borderStyle="round" borderColor="green">
          <Text bold color="green">✅ 已登录</Text>
          {state.user && (
            <Text>用户: {state.user.name}</Text>
          )}
          <Text dimColor marginTop={1}>使用 /logout 登出</Text>
        </Box>
      );
    }

    return (
      <LoginForm
        onSuccess={() => {
          console.log('\n✅ 登录成功\n');
          onClose();
        }}
        onCancel={() => {
          console.log('\n❌ 已取消登录\n');
          onClose();
        }}
      />
    );
  },
};

export default loginCommand;
