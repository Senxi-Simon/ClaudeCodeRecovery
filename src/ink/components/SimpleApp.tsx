#!/usr/bin/env bun

/**
 * 简化版App组件
 * 用于测试基础架构和终端渲染
 */

import React, { PureComponent, type ReactNode } from 'react';
import { TerminalSizeContext } from './TerminalSizeContext.js';
import { AppContext } from './AppContext.js';
import { StdinContext } from './StdinContext.js';
import { TerminalFocusProvider } from './TerminalFocusContext.js';
import { ClockProvider } from './ClockContext.js';
import { CursorDeclarationContext } from './CursorDeclarationContext.js';

interface Props {
  readonly children: ReactNode;
  readonly stdin: NodeJS.ReadStream;
  readonly stdout: NodeJS.WriteStream;
  readonly stderr: NodeJS.WriteStream;
  readonly exitOnCtrlC: boolean;
  readonly onExit: (error?: Error) => void;
  readonly terminalColumns: number;
  readonly terminalRows: number;
}

interface State {
  readonly error?: Error;
}

// 简化的App组件 - 保留核心功能
export default class SimpleApp extends PureComponent<Props, State> {
  static displayName = 'SimpleApp';

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  override state = {
    error: undefined
  };

  override render() {
    return (
      <TerminalSizeContext.Provider
        value={{
          columns: this.props.terminalColumns,
          rows: this.props.terminalRows
        }}
      >
        <AppContext.Provider value={{
          exit: this.handleExit
        }}>
          <StdinContext.Provider value={{
            stdin: this.props.stdin,
            setRawMode: this.handleSetRawMode,
            isRawModeSupported: this.isRawModeSupported(),
            internal_exitOnCtrlC: this.props.exitOnCtrlC
          }}>
            <TerminalFocusProvider>
              <ClockProvider>
                <CursorDeclarationContext.Provider value={(() => {})}>
                  {this.state.error ? (
                    <div style={{ color: 'red' }}>
                      错误: {this.state.error.message}
                    </div>
                  ) : (
                    this.props.children
                  )}
                </CursorDeclarationContext.Provider>
              </ClockProvider>
            </TerminalFocusProvider>
          </StdinContext.Provider>
        </AppContext.Provider>
      </TerminalSizeContext.Provider>
    );
  }

  isRawModeSupported(): boolean {
    return this.props.stdin.isTTY;
  }

  handleSetRawMode = (isEnabled: boolean): void => {
    if (!this.isRawModeSupported()) {
      return;
    }

    if (isEnabled) {
      this.props.stdin.setRawMode(true);
    } else {
      this.props.stdin.setRawMode(false);
    }
  };

  handleExit = (error?: Error): void => {
    if (this.isRawModeSupported()) {
      this.handleSetRawMode(false);
    }
    this.props.onExit(error);
  };
}
