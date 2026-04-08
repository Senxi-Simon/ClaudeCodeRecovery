#!/usr/bin/env bun

/**
 * Claude Code 2.1.88 CLI入口点
 * 集成完整命令系统
 */

import React, { useState, useEffect } from 'react';
import { render, Text, Box, Newline } from 'ink';
import chalk from 'chalk';

// 导入所有命令
import {
  registerCommand,
  getCommand,
  getVisibleCommands,
  executeTextCommand
} from '../simple-commands/commands.js';

import version from '../simple-commands/version-command.js';
import help from '../simple-commands/help-command.js';
import config from '../simple-commands/config-command.js';
import theme from '../simple-commands/theme-command.js';
import language from '../simple-commands/language-command.js';
import clear from '../simple-commands/clear-command.js';
import about from '../simple-commands/about-command.js';
import session from '../simple-commands/session-command.js';
import task from '../simple-commands/task-command.js';
import agent from '../simple-commands/agent-command.js';
import statusCmd from '../simple-commands/status-command.js';
import historyCmd from '../simple-commands/history-command.js';
import exitCmd from '../simple-commands/exit-command.js';
import echoCmd from '../simple-commands/echo-command.js';
import timeCmd from '../simple-commands/time-command.js';
import whoamiCmd from '../simple-commands/whoami-command.js';
import pwdCmd from '../simple-commands/pwd-command.js';
import lsCmd from '../simple-commands/ls-command.js';
import envCmd from '../simple-commands/env-command.js';
import gitCmd from '../simple-commands/git-command.ts';
import uptimeCmd from '../simple-commands/uptime-command.js';
import catCmd from '../simple-commands/cat-command.js';
import whichCmd from '../simple-commands/which-command.js';
import psCmd from '../simple-commands/ps-command.js';
import grepCmd from '../simple-commands/grep-command.js';
import mkdirCmd from '../simple-commands/mkdir-command.ts';
import rmCmd from '../simple-commands/rm-command.ts';
import cpCmd from '../simple-commands/cp-command.ts';
import mvCmd from '../simple-commands/mv-command.ts';
import cliresultCmd from '../simple-commands/cliresult-command.js';
import topicsCmd from '../simple-commands/help-topics-command.js';
import temperatureCmd from '../simple-commands/temperature-command.js';
import tokensCmd from '../simple-commands/tokens-command.js';
import modelCmd from '../simple-commands/model-command.js';
import systemCmd from '../simple-commands/system-command.js';
import skillsCmd from '../simple-commands/skills-command.js';
import reviewsCmd from '../simple-commands/reviews-command.js';
import diffCmd from '../simple-commands/diff-command.ts';
import findCmd from '../simple-commands/find-command.ts';
import watchCmd from '../simple-commands/watch-command.ts';
import formatCmd from '../simple-commands/format-command.ts';
import lintCmd from '../simple-commands/lint-command.ts';
import buildCmd from '../simple-commands/build-command.ts';
import testCmd from '../simple-commands/test-command.ts';
import commitCmd from '../simple-commands/commit-command.ts';
import logsCmd from '../simple-commands/logs-command.ts';
import updateCmd from '../simple-commands/update-command.ts';
import deployCmd from '../simple-commands/deploy-command.ts';
import migrateCmd from '../simple-commands/migrate-command.ts';
import initCmd from '../simple-commands/init-command.ts';
import loginCmd from '../simple-commands/login-command.tsx';
import logoutCmd from '../simple-commands/logout-command.ts';
import branchCmd from '../simple-commands/branch-command.ts';
import mcpCmd from '../simple-commands/mcp-command.ts';
import contextCmd from '../simple-commands/context-command.ts';
import searchCmd from '../simple-commands/search-command.ts';
import compactCmd from '../simple-commands/compact-command.ts';
import workflowsCmd from '../simple-commands/workflows-command.ts';
import spinnerCmd from '../simple-commands/spinner-command.tsx';
import teleportCmd from '../simple-commands/teleport-command.ts';
import shareCmd from '../simple-commands/share-command.ts';
import doctorCmd from '../simple-commands/doctor-command.ts';
import ultrareviewCmd from '../simple-commands/ultrareview-command.ts';
import keybindingsCmd from '../simple-commands/keybindings-command.ts';
import voiceCmd from '../simple-commands/voice-command.ts';
import colorCmd from '../simple-commands/color-command.ts';
import statuslineCmd from '../simple-commands/statusline-command.ts';
import advisorCmd from '../simple-commands/advisor-command.ts';
import proactiveCmd from '../simple-commands/proactive-command.ts';
import costCmd from '../simple-commands/cost-command.ts';
import previewCmd from '../simple-commands/preview-command.ts';
import editCmd from '../simple-commands/edit-command.ts';
import scheduleCmd from '../simple-commands/schedule-command.ts';
import tasksCmd from '../simple-commands/tasks-command.ts';
import pingCmd from '../simple-commands/ping-command.ts';
import curlCmd from '../simple-commands/curl-command.ts';
import networkCmd from '../simple-commands/network-command.ts';
import dbCmd from '../simple-commands/db-command.ts';
import dockerCmd from '../simple-commands/docker-command.ts';
import tableselectCmd from '../simple-commands/tableselect-command.tsx';
import checkboxCmd from '../simple-commands/checkbox-command.tsx';

// 注册所有命令
registerCommand(version);
registerCommand(help);
registerCommand(config);
registerCommand(theme);
registerCommand(language);
registerCommand(clear);
registerCommand(about);
registerCommand(session);
registerCommand(task);
registerCommand(agent);
registerCommand(statusCmd);
registerCommand(historyCmd);
registerCommand(exitCmd);
registerCommand(echoCmd);
registerCommand(timeCmd);
registerCommand(whoamiCmd);
registerCommand(pwdCmd);
registerCommand(lsCmd);
registerCommand(envCmd);
registerCommand(gitCmd);
registerCommand(uptimeCmd);
registerCommand(catCmd);
registerCommand(whichCmd);
registerCommand(psCmd);
registerCommand(grepCmd);
registerCommand(mkdirCmd);
registerCommand(rmCmd);
registerCommand(cpCmd);
registerCommand(mvCmd);
registerCommand(cliresultCmd);
registerCommand(topicsCmd);
registerCommand(temperatureCmd);
registerCommand(tokensCmd);
registerCommand(modelCmd);
registerCommand(systemCmd);
registerCommand(skillsCmd);
registerCommand(reviewsCmd);
registerCommand(diffCmd);
registerCommand(findCmd);
registerCommand(watchCmd);
registerCommand(formatCmd);
registerCommand(lintCmd);
registerCommand(buildCmd);
registerCommand(testCmd);
registerCommand(commitCmd);
registerCommand(logsCmd);
registerCommand(updateCmd);
registerCommand(deployCmd);
registerCommand(migrateCmd);
registerCommand(initCmd);
registerCommand(loginCmd);
registerCommand(logoutCmd);
registerCommand(branchCmd);
registerCommand(mcpCmd);
registerCommand(contextCmd);
registerCommand(searchCmd);
registerCommand(compactCmd);
registerCommand(workflowsCmd);
registerCommand(spinnerCmd);
registerCommand(teleportCmd);
registerCommand(shareCmd);
registerCommand(doctorCmd);
registerCommand(ultrareviewCmd);
registerCommand(keybindingsCmd);
registerCommand(voiceCmd);
registerCommand(colorCmd);
registerCommand(statuslineCmd);
registerCommand(advisorCmd);
registerCommand(proactiveCmd);
registerCommand(costCmd);
registerCommand(previewCmd);
registerCommand(editCmd);
registerCommand(scheduleCmd);
registerCommand(tasksCmd);
registerCommand(pingCmd);
registerCommand(curlCmd);
registerCommand(networkCmd);
registerCommand(dbCmd);
registerCommand(dockerCmd);
registerCommand(tableselectCmd);
registerCommand(checkboxCmd);

interface RootProps {
  args: string[];
}

// CommandOutput 组件 - 处理异步命令执行
interface CommandOutputProps {
  command: string;
  args: string;
  isReact?: boolean;
}

const CommandOutput: React.FC<CommandOutputProps> = ({ command, args, isReact }) => {
  const [output, setOutput] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const runCommand = async () => {
      try {
        const result = await executeTextCommand(command, args);
        if (!cancelled) {
          setOutput(result || '(无输出)');
          setLoading(false);
        }
      } catch (error) {
        if (!cancelled) {
          setOutput(`执行错误: ${error instanceof Error ? error.message : String(error)}`);
          setLoading(false);
        }
      }
    };

    runCommand();

    return () => {
      cancelled = true;
    };
  }, [command, args]);

  if (loading) {
    return (
      <Box flexDirection="column">
        <Text dimColor>正在执行命令: /{command} {args}</Text>
      </Box>
    );
  }

  return (
    <Box flexDirection="column">
      {output.split('\n').map((line, i) => (
        <Text key={i}>{line}</Text>
      ))}
    </Box>
  );
};

// Root 组件属性
interface RootProps {
  args: string[];
}

const Root = ({ args }: RootProps) => {
  // 处理 --version 快速路径
  if (args.includes('--version') || args.includes('-v')) {
    return (
      <Box flexDirection="column">
        <Text>{chalk.blue('Claude Code Recovery')} 2.1.88</Text>
        <Text color="gray">测试版本</Text>
      </Box>
    );
  }

  // 处理 --help 快速路径
  if (args.includes('--help') || args.includes('-h')) {
    return (
      <Box flexDirection="column">
        <Text>{chalk.blue('Claude Code 2.1.88 - 测试版本')}</Text>
        <Newline />
        <Text>使用方法:</Text>
        <Text>  claude --version, -v 显示版本信息</Text>
        <Text>  claude --help, -h 显示帮助信息</Text>
        <Text>  claude /help, /h 显示命令帮助</Text>
        <Text>  claude /version, /v 显示版本</Text>
        <Newline />
        <Text>项目位置: {chalk.gray('C:\\Users\\Administrator\\.claude\\ClaudeCodeRecovery')}</Text>
      </Box>
    );
  }

  // 处理简化命令系统的命令
  const renderHelp = () => {
    const commands = getVisibleCommands();
    return (
      <Box flexDirection="column">
        <Text bold>可用命令:</Text>
        <Newline />
        {commands.map(cmd => (
          <Box key={cmd.name} flexDirection="column">
            <Text>
              <Text color="cyan">{cmd.name}</Text>
              {cmd.aliases && cmd.aliases.length > 0 && (
                <Text color="gray"> ({cmd.aliases.join(', ')})</Text>
              )}
            </Text>
            <Text color="dim">  {cmd.description}</Text>
            <Newline />
          </Box>
        ))}
        <Text>使用方法: /命令名 [参数]</Text>
      </Box>
    );
  };

  // 检查是否有 / 命令
  if (args.length > 0) {
    const firstArg = args[0];

    if (firstArg === '/help' || firstArg === '/h' || firstArg === '/?') {
      return renderHelp();
    }

    if (firstArg === '/version' || firstArg === '/v' || firstArg === '/ver') {
      return (
        <Box flexDirection="column">
          <Text>Claude Code Recovery 2.1.88 (测试版本)</Text>
        </Box>
      );
    }

    // 通用命令处理
    if (firstArg.startsWith('/')) {
      const commandName = firstArg.slice(1).toLowerCase();
      const command = getCommand(commandName);

      if (command && command.type === 'text') {
        const cmdArgs = args.slice(1).join(' ');
        // 返回命令输出组件（异步处理）
        return <CommandOutput command={commandName} args={cmdArgs} />;
      } else if (command && command.type === 'react') {
        const cmdArgs = args.slice(1).join(' ');
        return <CommandOutput command={commandName} args={cmdArgs} isReact={true} />;
      } else {
        return (
          <Box flexDirection="column">
            <Text color="red">未知命令: {commandName}</Text>
            <Text color="gray">使用 /help 查看可用命令</Text>
          </Box>
        );
      }
    }
  }

  // 显示欢迎信息
  return (
    <Box flexDirection="column">
      <Text>{chalk.blue('👋 欢迎使用 Claude Code 2.1.88 (测试版)')}</Text>
      <Newline />
      <Text color="gray">项目正在还原中... 目前支持基础命令系统。</Text>
      <Newline />
      <Text>
        <Text color="gray">使用 </Text>
        <Text color="cyan">/help</Text>
        <Text color="gray"> 查看可用命令</Text>
      </Text>
      <Text>
        <Text color="gray">使用 </Text>
        <Text color="cyan">/version</Text>
        <Text color="gray"> 查看版本信息</Text>
      </Text>
    </Box>
  );
};

async function main() {
  const args = process.argv.slice(2);

  console.log();
  const { unmount } = render(<Root args={args} />);

  // 简单的延迟以确保渲染完成
  await new Promise((resolve) => setTimeout(resolve, 200));

  unmount();
  console.log();
}

// 启动应用
main().catch((error) => {
  console.error(chalk.red('错误:'), error.message);
  if (process.env.DEBUG) {
    console.error(error.stack);
  }
  process.exit(1);
});
