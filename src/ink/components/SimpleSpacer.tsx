#!/usr/bin/env bun

/**
 * 简化版Spacer组件
 * 用于填充可用空间
 */

import React from 'react';
import Box from './Box.js';

export default function SimpleSpacer() {
  return <Box flexGrow={1} />;
}
