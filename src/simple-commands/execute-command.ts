/**
 * 命令执行器
 * 集成所有命令，提供统一的命令执行接口
 */

import React from 'react';
import { render, Box, Text } from 'ink';
import {
  registerCommand,
  getCommand,
  getVisibleCommands,
  executeTextCommand,
  executeReactCommand,
  parseCommand
} from './commands.js';

// 导入所有命令
import versionCmd from './version-command.js';
import helpCmd from './help-command.js';
import configCmd from './config-command.js';
import themeCmd from './theme-command.js';
import languageCmd from './language-command.js';
import clearCmd from './clear-command.js';
import aboutCmd from './about-command.js';
import sessionCmd from './session-command.js';
import taskCmd from './task-command.js';
import agentCmd from './agent-command.js';
import statusCmd from './status-command.js';
import historyCmd from './history-command.js';
import exitCmd from './exit-command.js';
import echoCmd from './echo-command.js';
import timeCmd from './time-command.js';
import whoamiCmd from './whoami-command.js';
import pwdCmd from './pwd-command.js';
import lsCmd from './ls-command.js';
import envCmd from './env-command.js';
import gitCmd from './git-command.ts';
import uptimeCmd from './uptime-command.js';
import catCmd from './cat-command.js';
import whichCmd from './which-command.js';
import psCmd from './ps-command.js';
import grepCmd from './grep-command.js';
import confirmCmd from './confirm-command.tsx';
import selectCmd from './select-command.tsx';
import progressCmd from './progress-command.tsx';
import mkdirCmd from './mkdir-command.ts';
import rmCmd from './rm-command.ts';
import cpCmd from './cp-command.ts';
import mvCmd from './mv-command.ts';
import cliresultCmd from './cliresult-command.js';
import topicsCmd from './help-topics-command.js';
import temperatureCmd from './temperature-command.js';
import tokensCmd from './tokens-command.js';
import modelCmd from './model-command.js';
import systemCmd from './system-command.js';
import skillsCmd from './skills-command.js';
import reviewsCmd from './reviews-command.js';
import diffCmd from './diff-command.ts';
import findCmd from './find-command.ts';
import watchCmd from './watch-command.ts';
import formatCmd from './format-command.ts';
import lintCmd from './lint-command.ts';
import buildCmd from './build-command.ts';
import testCmd from './test-command.ts';
import commitCmd from './commit-command.ts';
import logsCmd from './logs-command.ts';
import updateCmd from './update-command.ts';
import deployCmd from './deploy-command.ts';
import migrateCmd from './migrate-command.ts';
import initCmd from './init-command.ts';
import loginCmd from './login-command.tsx';
import logoutCmd from './logout-command.ts';
import branchCmd from './branch-command.ts';
import mcpCmd from './mcp-command.ts';
import contextCmd from './context-command.ts';
import searchCmd from './search-command.ts';
import compactCmd from './compact-command.ts';
import workflowsCmd from './workflows-command.ts';
import spinnerCmd from './spinner-command.tsx';
import teleportCmd from './teleport-command.ts';
import shareCmd from './share-command.ts';
import doctorCmd from './doctor-command.ts';
import ultrareviewCmd from './ultrareview-command.ts';
import keybindingsCmd from './keybindings-command.ts';
import voiceCmd from './voice-command.ts';
import colorCmd from './color-command.ts';
import statuslineCmd from './statusline-command.ts';
import advisorCmd from './advisor-command.ts';
import proactiveCmd from './proactive-command.ts';
import costCmd from './cost-command.ts';
import previewCmd from './preview-command.ts';
import editCmd from './edit-command.ts';
import scheduleCmd from './schedule-command.ts';
import tasksCmd from './tasks-command.ts';
import pingCmd from './ping-command.ts';
import curlCmd from './curl-command.ts';
import networkCmd from './network-command.ts';
import dbCmd from './db-command.ts';
import dockerCmd from './docker-command.ts';
import tableselectCmd from './tableselect-command.tsx';
import checkboxCmd from './checkbox-command.tsx';

// 注册所有命令
function registerAllCommands() {
  const commands = [
    versionCmd, helpCmd, configCmd, themeCmd, languageCmd,
    clearCmd, aboutCmd, sessionCmd, taskCmd, agentCmd,
    statusCmd, historyCmd, exitCmd, echoCmd, timeCmd,
    whoamiCmd, pwdCmd, lsCmd, envCmd, gitCmd, uptimeCmd,
    catCmd, whichCmd, psCmd, grepCmd,
    mkdirCmd, rmCmd, cpCmd, mvCmd,
    cliresultCmd, topicsCmd, temperatureCmd, tokensCmd,
    modelCmd, systemCmd, skillsCmd, reviewsCmd,
    diffCmd, findCmd, watchCmd, formatCmd, lintCmd, buildCmd,
    testCmd, commitCmd, logsCmd, updateCmd, deployCmd, migrateCmd,
    initCmd, logoutCmd, branchCmd, mcpCmd, contextCmd,
    searchCmd, compactCmd, workflowsCmd,
    teleportCmd, shareCmd, doctorCmd,
    ultrareviewCmd, keybindingsCmd,
    voiceCmd, colorCmd,
    statuslineCmd, advisorCmd,
    proactiveCmd, costCmd, previewCmd, editCmd, scheduleCmd, tasksCmd, pingCmd, curlCmd, networkCmd, dbCmd, dockerCmd, tableselectCmd, checkboxCmd,
    // React命令
    confirmCmd, selectCmd, progressCmd, loginCmd, spinnerCmd,
  ];

  commands.forEach(cmd => {
    if (cmd) {
      registerCommand(cmd);
    }
  });
}

// 初始化命令系统
export function initializeCommands() {
  registerAllCommands();
  return {
    totalCommands: getVisibleCommands().length,
    commands: getVisibleCommands().map(c => ({ name: c.name, type: c.type }))
  };
}

// 执行命令
export async function runCommand(input: string): Promise<{ output?: string; component?: React.ReactNode }> {
  const { name, args } = parseCommand(input);

  if (!name) {
    return { output: '请输入命令，使用 /help 查看可用命令' };
  }

  const cmd = getCommand(name);

  if (!cmd) {
    return { output: `❌ 未知命令: ${name}\n使用 /help 查看可用命令` };
  }

  if (cmd.type === 'text') {
    const output = await executeTextCommand(name, args);
    return { output };
  } else if (cmd.type === 'react') {
    const component = await executeReactCommand(name, args, () => {
      // onClose callback
    });
    return { component };
  }

  return { output: '命令执行失败' };
}

// 获取命令统计
export function getCommandStats() {
  const visible = getVisibleCommands();
  const textCommands = visible.filter(c => c.type === 'text');
  const reactCommands = visible.filter(c => c.type === 'react');

  return {
    total: visible.length,
    text: textCommands.length,
    react: reactCommands.length,
    all: visible
  };
}

// 导出组件
export { getVisibleCommands, getCommand, parseCommand };

// 默认导出
export default {
  initializeCommands,
  runCommand,
  getCommandStats,
  getVisibleCommands,
  getCommand,
  parseCommand
};
