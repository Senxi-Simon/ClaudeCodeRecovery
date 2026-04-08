#!/usr/bin/env bun

/**
 * 命令系统测试套件
 */

import React from 'react';
import { render, Text, Box, Newline } from 'ink';
import chalk from 'chalk';

import { registerCommand, getCommand, getVisibleCommands } from './commands.js';
import version from './version-command.js';
import help from './help-command.js';
import config from './config-command.js';
import theme from './theme-command.js';
import language from './language-command.js';
import clear from './clear-command.js';
import about from './about-command.js';
import session from './session-command.js';
import task from './task-command.js';
import agent from './agent-command.js';
import statusCmd from './status-command.js';
import historyCmd from './history-command.js';
import exitCmd from './exit-command.js';
import echoCmd from './echo-command.js';
import timeCmd from './time-command.js';
import whoamiCmd from './whoami-command.js';
import pwdCmd from './pwd-command.js';
import lsCmd from './ls-command.js';
import envCmd from './env-command.js';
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
import tableCmd from './table-command.tsx';
import diffCmd from './diff-command.ts';
import findCmd from './find-command.ts';
import watchCmd from './watch-command.ts';
import formatCmd from './format-command.ts';
import lintCmd from './lint-command.ts';
import buildCmd from './build-command.ts';

// 注册所有测试命令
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
registerCommand(confirmCmd);
registerCommand(selectCmd);
registerCommand(progressCmd);
registerCommand(tableCmd);
registerCommand(diffCmd);
registerCommand(findCmd);
registerCommand(watchCmd);
registerCommand(formatCmd);
registerCommand(lintCmd);
registerCommand(buildCmd);
registerCommand(whoamiCmd);
registerCommand(pwdCmd);
registerCommand(lsCmd);
registerCommand(envCmd);
registerCommand(uptimeCmd);
registerCommand(catCmd);
registerCommand(whichCmd);
registerCommand(psCmd);
registerCommand(grepCmd);
registerCommand(confirmCmd);
registerCommand(selectCmd);
registerCommand(progressCmd);
registerCommand(mkdirCmd);
registerCommand(rmCmd);
registerCommand(cpCmd);
registerCommand(mvCmd);

interface TestResult {
  name: string;
  passed: boolean;
  message?: string;
}

const testResults: TestResult[] = [];

const assert = (condition: boolean, testName: string, message?: string) => {
  testResults.push({
    name: testName,
    passed: condition,
    message
  });
};

const runTests = () => {
  console.log('🧪 开始命令系统测试\n');

  // 测试1: 命令注册
  const cmd1 = getCommand('version');
  assert(cmd1 !== undefined, '命令注册: version命令已注册');

  const cmd2 = getCommand('help');
  assert(cmd2 !== undefined, '命令注册: help命令已注册');

  const cmd3 = getCommand('config');
  assert(cmd3 !== undefined, '命令注册: config命令已注册');

  const cmd4 = getCommand('theme');
  assert(cmd4 !== undefined, '命令注册: theme命令已注册');

  const cmd5 = getCommand('language');
  assert(cmd5 !== undefined, '命令注册: language命令已注册');

  const cmd6 = getCommand('clear');
  assert(cmd6 !== undefined, '命令注册: clear命令已注册');

  const cmd7 = getCommand('about');
  assert(cmd7 !== undefined, '命令注册: about命令已注册');

  const cmd8 = getCommand('session');
  assert(cmd8 !== undefined, '命令注册: session命令已注册');

  const cmd9 = getCommand('task');
  assert(cmd9 !== undefined, '命令注册: task命令已注册');

  const cmd10 = getCommand('agent');
  assert(cmd10 !== undefined, '命令注册: agent命令已注册');

  const cmd11 = getCommand('status');
  assert(cmd11 !== undefined, '命令注册: status命令已注册');

  const cmd12 = getCommand('history');
  assert(cmd12 !== undefined, '命令注册: history命令已注册');

  const cmd13 = getCommand('exit');
  assert(cmd13 !== undefined, '命令注册: exit命令已注册');

  const cmd14 = getCommand('echo');
  assert(cmd14 !== undefined, '命令注册: echo命令已注册');

  const cmd15 = getCommand('time');
  assert(cmd15 !== undefined, '命令注册: time命令已注册');

  const cmd16 = getCommand('whoami');
  assert(cmd16 !== undefined, '命令注册: whoami命令已注册');

  const cmd17 = getCommand('pwd');
  assert(cmd17 !== undefined, '命令注册: pwd命令已注册');

  const cmd18 = getCommand('ls');
  assert(cmd18 !== undefined, '命令注册: ls命令已注册');

  const cmd19 = getCommand('env');
  assert(cmd19 !== undefined, '命令注册: env命令已注册');

  const cmd20 = getCommand('uptime');
  assert(cmd20 !== undefined, '命令注册: uptime命令已注册');

  const cmd21 = getCommand('cat');
  assert(cmd21 !== undefined, '命令注册: cat命令已注册');

  const cmd22 = getCommand('which');
  assert(cmd22 !== undefined, '命令注册: which命令已注册');

  const cmd23 = getCommand('ps');
  assert(cmd23 !== undefined, '命令注册: ps命令已注册');

  const cmd24 = getCommand('grep');
  assert(cmd24 !== undefined, '命令注册: grep命令已注册');

  const cmd25 = getCommand('confirm');
  assert(cmd25 !== undefined, '命令注册: confirm命令已注册');

  const cmd26 = getCommand('select');
  assert(cmd26 !== undefined, '命令注册: select命令已注册');

  const cmd27 = getCommand('progress');
  assert(cmd27 !== undefined, '命令注册: progress命令已注册');

  const cmd28 = getCommand('mkdir');
  assert(cmd28 !== undefined, '命令注册: mkdir命令已注册');

  const cmd29 = getCommand('rm');
  assert(cmd29 !== undefined, '命令注册: rm命令已注册');

  const cmd30 = getCommand('cp');
  assert(cmd30 !== undefined, '命令注册: cp命令已注册');

  const cmd31 = getCommand('mv');
  assert(cmd31 !== undefined, '命令注册: mv命令已注册');

  const cmd32 = getCommand('cliresult');
  assert(cmd32 !== undefined, '命令注册: cliresult命令已注册');

  const cmd33 = getCommand('topics');
  assert(cmd33 !== undefined, '命令注册: topics命令已注册');

  const cmd34 = getCommand('temperature');
  assert(cmd34 !== undefined, '命令注册: temperature命令已注册');

  const cmd35 = getCommand('tokens');
  assert(cmd35 !== undefined, '命令注册: tokens命令已注册');

  const cmd36 = getCommand('model');
  assert(cmd36 !== undefined, '命令注册: model命令已注册');

  const cmd37 = getCommand('system');
  assert(cmd37 !== undefined, '命令注册: system命令已注册');

  const cmd38 = getCommand('skills');
  assert(cmd38 !== undefined, '命令注册: skills命令已注册');

  const cmd39 = getCommand('reviews');
  assert(cmd39 !== undefined, '命令注册: reviews命令已注册');

  const cmd40 = getCommand('tableselect');
  assert(cmd40 !== undefined, '命令注册: tableselect命令已注册');

  const cmd41 = getCommand('diff');
  assert(cmd41 !== undefined, '命令注册: diff命令已注册');

  const cmd42 = getCommand('find');
  assert(cmd42 !== undefined, '命令注册: find命令已注册');

  const cmd43 = getCommand('watch');
  assert(cmd43 !== undefined, '命令注册: watch命令已注册');

  const cmd44 = getCommand('format');
  assert(cmd44 !== undefined, '命令注册: format命令已注册');

  const cmd45 = getCommand('lint');
  assert(cmd45 !== undefined, '命令注册: lint命令已注册');

  const cmd46 = getCommand('build');
  assert(cmd46 !== undefined, '命令注册: build命令已注册');

  const cmd47 = getCommand('unknown');
  assert(cmd47 === undefined, '命令注册: 未知命令返回undefined');

  // 测试2: 可见命令
  const visible = getVisibleCommands();
  assert(visible.length === 46, `可见命令: 期望46个, 实际${visible.length}个`);

  // 测试3: 命令别名
  const alias1 = getCommand('v');
  assert(alias1 !== undefined && alias1.name === 'version', '命令别名: v别名指向version');

  const alias2 = getCommand('h');
  assert(alias2 !== undefined && alias2.name === 'help', '命令别名: h别名指向help');

  const alias3 = getCommand('t');
  assert(alias3 !== undefined && alias3.name === 'theme', '命令别名: t别名指向theme');

  const alias4 = getCommand('lang');
  assert(alias4 !== undefined && alias4.name === 'language', '命令别名: lang别名指向language');

  const alias5 = getCommand('c');
  assert(alias5 !== undefined && alias5.name === 'clear', '命令别名: c别名指向clear');

  const alias6 = getCommand('a');
  assert(alias6 !== undefined && alias6.name === 'about', '命令别名: a别名指向about');

  const alias7 = getCommand('s');
  assert(alias7 !== undefined && alias7.name === 'session', '命令别名: s别名指向session');

  const alias8 = getCommand('sess');
  assert(alias8 !== undefined && alias8.name === 'session', '命令别名: sess别名指向session');

  const alias9 = getCommand('tsk');
  assert(alias9 !== undefined && alias9.name === 'task', '命令别名: tsk别名指向task');

  const alias10 = getCommand('ag');
  assert(alias10 !== undefined && alias10.name === 'agent', '命令别名: ag别名指向agent');

  const alias11 = getCommand('st');
  assert(alias11 !== undefined && alias11.name === 'status', '命令别名: st别名指向status');

  const alias12 = getCommand('hist');
  assert(alias12 !== undefined && alias12.name === 'history', '命令别名: hist别名指向history');

  const alias13 = getCommand('quit');
  assert(alias13 !== undefined && alias13.name === 'exit', '命令别名: quit别名指向exit');

  const alias14 = getCommand('print');
  assert(alias14 !== undefined && alias14.name === 'echo', '命令别名: print别名指向echo');

  const alias15 = getCommand('date');
  assert(alias15 !== undefined && alias15.name === 'time', '命令别名: date别名指向time');

  const alias16 = getCommand('user');
  assert(alias16 !== undefined && alias16.name === 'whoami', '命令别名: user别名指向whoami');

  const alias17 = getCommand('cwd');
  assert(alias17 !== undefined && alias17.name === 'pwd', '命令别名: cwd别名指向pwd');

  const alias18 = getCommand('dir');
  assert(alias18 !== undefined && alias18.name === 'ls', '命令别名: dir别名指向ls');

  const alias19 = getCommand('environment');
  assert(alias19 !== undefined && alias19.name === 'env', '命令别名: environment别名指向env');

  const alias20 = getCommand('up');
  assert(alias20 !== undefined && alias20.name === 'uptime', '命令别名: up别名指向uptime');

  const alias21 = getCommand('type');
  assert(alias21 !== undefined && alias21.name === 'cat', '命令别名: type别名指向cat');

  const alias22 = getCommand('where');
  assert(alias22 !== undefined && alias22.name === 'which', '命令别名: where别名指向which');

  const alias23 = getCommand('processes');
  assert(alias23 !== undefined && alias23.name === 'ps', '命令别名: processes别名指向ps');

  const alias24 = getCommand('search');
  assert(alias24 !== undefined && alias24.name === 'grep', '命令别名: search别名指向grep');

  const alias25 = getCommand('ask');
  assert(alias25 !== undefined && alias25.name === 'confirm', '命令别名: ask别名指向confirm');

  const alias26 = getCommand('choose');
  assert(alias26 !== undefined && alias26.name === 'select', '命令别名: choose别名指向select');

  const alias27 = getCommand('loading');
  assert(alias27 !== undefined && alias27.name === 'progress', '命令别名: loading别名指向progress');

  const alias28 = getCommand('mkd');
  assert(alias28 !== undefined && alias28.name === 'mkdir', '命令别名: mkd别名指向mkdir');

  const alias29 = getCommand('del');
  assert(alias29 !== undefined && alias29.name === 'rm', '命令别名: del别名指向rm');

  const alias30 = getCommand('copy');
  assert(alias30 !== undefined && alias30.name === 'cp', '命令别名: copy别名指向cp');

  const alias31 = getCommand('move');
  assert(alias31 !== undefined && alias31.name === 'mv', '命令别名: move别名指向mv');

  // 测试4: 命令类型
  assert(cmd1?.type === 'text', '命令类型: version是text类型');
  assert(cmd2?.type === 'text', '命令类型: help是text类型');
  assert(cmd3?.type === 'text', '命令类型: config是text类型');
  assert(cmd4?.type === 'text', '命令类型: theme是text类型');
  assert(cmd5?.type === 'text', '命令类型: language是text类型');
  assert(cmd6?.type === 'text', '命令类型: clear是text类型');
  assert(cmd7?.type === 'text', '命令类型: about是text类型');
  assert(cmd8?.type === 'text', '命令类型: session是text类型');
  assert(cmd9?.type === 'text', '命令类型: task是text类型');
  assert(cmd10?.type === 'text', '命令类型: agent是text类型');
  assert(cmd11?.type === 'text', '命令类型: status是text类型');
  assert(cmd12?.type === 'text', '命令类型: history是text类型');
  assert(cmd13?.type === 'text', '命令类型: exit是text类型');
  assert(cmd14?.type === 'text', '命令类型: echo是text类型');
  assert(cmd15?.type === 'text', '命令类型: time是text类型');
  assert(cmd16?.type === 'text', '命令类型: whoami是text类型');
  assert(cmd17?.type === 'text', '命令类型: pwd是text类型');
  assert(cmd18?.type === 'text', '命令类型: ls是text类型');
  assert(cmd19?.type === 'text', '命令类型: env是text类型');
  assert(cmd20?.type === 'text', '命令类型: uptime是text类型');
  assert(cmd21?.type === 'text', '命令类型: cat是text类型');
  assert(cmd22?.type === 'text', '命令类型: which是text类型');
  assert(cmd23?.type === 'text', '命令类型: ps是text类型');
  assert(cmd24?.type === 'text', '命令类型: grep是text类型');
  assert(cmd25?.type === 'react', '命令类型: confirm是react类型');
  assert(cmd26?.type === 'react', '命令类型: select是react类型');
  assert(cmd27?.type === 'react', '命令类型: progress是react类型');
  assert(cmd28?.type === 'text', '命令类型: mkdir是text类型');
  assert(cmd29?.type === 'text', '命令类型: rm是text类型');
  assert(cmd30?.type === 'text', '命令类型: cp是text类型');
  assert(cmd31?.type === 'text', '命令类型: mv是text类型');

  // 测试5: 命令描述
  assert(cmd1?.description.length > 0, '命令描述: version有描述');
  assert(cmd2?.description.length > 0, '命令描述: help有描述');
  assert(cmd3?.description.length > 0, '命令描述: config有描述');
  assert(cmd4?.description.length > 0, '命令描述: theme有描述');
  assert(cmd5?.description.length > 0, '命令描述: language有描述');
  assert(cmd6?.description.length > 0, '命令描述: clear有描述');
  assert(cmd7?.description.length > 0, '命令描述: about有描述');
  assert(cmd8?.description.length > 0, '命令描述: session有描述');
  assert(cmd9?.description.length > 0, '命令描述: task有描述');
  assert(cmd10?.description.length > 0, '命令描述: agent有描述');
  assert(cmd11?.description.length > 0, '命令描述: status有描述');
  assert(cmd12?.description.length > 0, '命令描述: history有描述');
  assert(cmd13?.description.length > 0, '命令描述: exit有描述');
  assert(cmd14?.description.length > 0, '命令描述: echo有描述');
  assert(cmd15?.description.length > 0, '命令描述: time有描述');
  assert(cmd16?.description.length > 0, '命令描述: whoami有描述');
  assert(cmd17?.description.length > 0, '命令描述: pwd有描述');
  assert(cmd18?.description.length > 0, '命令描述: ls有描述');
  assert(cmd19?.description.length > 0, '命令描述: env有描述');
  assert(cmd20?.description.length > 0, '命令描述: uptime有描述');
  assert(cmd21?.description.length > 0, '命令描述: cat有描述');
  assert(cmd22?.description.length > 0, '命令描述: which有描述');
  assert(cmd23?.description.length > 0, '命令描述: ps有描述');
  assert(cmd24?.description.length > 0, '命令描述: grep有描述');
  assert(cmd25?.description.length > 0, '命令描述: confirm有描述');
  assert(cmd26?.description.length > 0, '命令描述: select有描述');
  assert(cmd27?.description.length > 0, '命令描述: progress有描述');
  assert(cmd28?.description.length > 0, '命令描述: mkdir有描述');
  assert(cmd29?.description.length > 0, '命令描述: rm有描述');
  assert(cmd30?.description.length > 0, '命令描述: cp有描述');
  assert(cmd31?.description.length > 0, '命令描述: mv有描述');

  // 显示结果
  const TestResultsView = () => {
    const passed = testResults.filter(r => r.passed).length;
    const total = testResults.length;

    return (
      <Box flexDirection="column" padding={1}>
        <Box borderStyle="single" padding={1} marginBottom={1}>
          <Text bold color={passed === total ? 'green' : 'yellow'}>
            📊 测试结果: {passed}/{total} 已通过
          </Text>
        </Box>

        {testResults.map((result, index) => (
          <Box key={index} flexDirection="row">
            <Text color={result.passed ? 'green' : 'red'}>
              {result.passed ? '✓' : '✗'}
            </Text>
            <Text>  {result.name}</Text>
            {result.message && (
              <Text color="gray"> - {result.message}</Text>
            )}
          </Box>
        ))}

        <Newline />
        <Box marginTop={1} borderTop={true} paddingTop={1}>
          <Text color={passed === total ? 'green' : 'yellow'}>
            {passed === total ? '✅ 所有测试通过!' : '⚠️ 有测试失败'}
          </Text>
        </Box>
      </Box>
    );
  };

  render(<TestResultsView />);
};

runTests();
