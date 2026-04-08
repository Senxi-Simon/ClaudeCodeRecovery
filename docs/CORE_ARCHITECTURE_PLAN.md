# Claude Code 2.1.88 核心架构还原计划

## 概述

本计划详细描述 Claude Code 2.1.88 核心架构的还原步骤，分阶段实施。

## 阶段划分

### 阶段一：项目建立 (已完成 ✅)
- 项目结构创建
- 源代码提取与分析
- 开发环境配置
- 基础测试与构建

### 阶段二：核心架构还原 (进行中 🔄)
1. **基础架构层** - Ink 框架与应用入口
2. **状态管理层** - React Context + Hooks
3. **核心功能层** - 工具与命令系统
4. **API 通信层** - 桥接层与 API 接口

### 阶段三：命令系统
### 阶段四：高级功能
### 阶段五：测试与优化

---

## 阶段二：核心架构还原

### 2.1 基础架构层 (优先级: 高)

#### 目标
- 还原 Ink 终端 UI 框架
- 创建简化的应用入口
- 实现基础的终端渲染

#### 子任务清单
- [x] Ink 框架核心分析
- [ ] 终端渲染引擎还原
- [ ] 基础组件库实现
- [ ] 简化的 App.tsx 入口
- [ ] 测试基础渲染

#### 关键文件
```
src/ink/
├── Ansi.tsx
├── ink.tsx
├── bidi.ts
├── clearTerminal.ts
├── colorize.ts
├── dom.ts
├── events/
├── focus.ts
├── frame.ts
├── get-max-width.ts
├── hit-test.ts
├── hooks/
├── instances.ts
├── layout/
├── line-width-cache.ts
├── log-update.ts
└── ...
```

#### 实现顺序
1. 先实现核心的 Ink 渲染逻辑
2. 实现基础布局系统
3. 实现基础组件 (Box, Text, etc.)
4. 创建简化的 App.tsx 测试渲染

---

### 2.2 状态管理层 (优先级: 高)

#### 目标
- 还原 React Context 系统
- 实现全局状态管理
- 实现状态持久化

#### 子任务清单
- [ ] 状态结构设计
- [ ] Context Provider 实现
- [ ] 核心状态 Hook
- [ ] 状态持久化 (conf/lowdb)

#### 关键文件
```
src/state/
src/context/
├── context.ts
├── fpsMetrics.tsx
├── mailbox.tsx
├── modalContext.tsx
├── notifications.tsx
├── overlayContext.tsx
├── promptOverlayContext.tsx
├── QueuedMessageContext.tsx
├── stats.tsx
└── voice.tsx
```

---

### 2.3 核心功能层 (优先级: 中)

#### 目标
- 还原工具系统
- 还原命令系统基础
- 实现基础交互

#### 子任务清单
- [ ] 工具系统架构
- [ ] 命令系统基础
- [ ] 基础交互实现

#### 关键文件
```
src/tools/
src/commands/
├── commands.ts
├── advisor.ts
├── brief.ts
├── commit.ts
├── commit-push-pr.ts
├── init.ts
├── install.tsx
└── ...
```

---

### 2.4 API 通信层 (优先级: 中)

#### 目标
- 还原桥接层
- 实现 API 通信
- 实现认证系统

#### 子任务清单
- [ ] 桥接层架构还原
- [ ] API 客户端实现
- [ ] 认证系统实现
- [ ] 消息队列管理

#### 关键文件
```
src/bridge/
├── bridgeApi.ts
├── bridgeConfig.ts
├── bridgeDebug.ts
├── bridgeEnabled.ts
├── bridgeMain.ts
├── bridgeMessaging.ts
├── bridgePermissionCallbacks.ts
├── bridgePointer.ts
├── bridgeStatusUtil.ts
├── bridgeUI.ts
├── capacityWake.ts
├── codeSessionApi.ts
├── createSession.ts
├── debugUtils.ts
├── envLessBridgeConfig.ts
├── flushGate.ts
├── inboundAttachments.ts
├── inboundMessages.ts
├── initReplBridge.ts
├── jwtUtils.ts
└── ...
```

---

## 实现策略

### 2.1 渐进式实现
1. 先创建最小可行产品 (MVP)
2. 逐步增加功能
3. 每个阶段都有可运行的测试

### 2.2 测试驱动开发
1. 每个功能都有对应的测试
2. 集成测试覆盖核心流程
3. 性能测试在后期进行

### 2.3 向后兼容
1. 保持与原始代码的 API 兼容
2. 逐步替换 Bun 特定代码为标准 Node.js
3. 保留完整的 TypeScript 类型系统

---

## 风险与应对

### 2.1 技术风险
| 风险 | 影响 | 概率 | 应对措施 |
|------|------|------|----------|
| 依赖不兼容 | 高 | 中 | 使用兼容版本，或替换为替代库 |
| Bun 特定代码 | 高 | 高 | 逐步重写为标准 Node.js |
| 架构复杂度过高 | 中 | 中 | 分阶段实现，先做 MVP |

### 2.2 进度风险
- 严格的任务管理
- 每日进度检查
- 预留缓冲时间

---

## 交付物

### 阶段二交付物
1. 可运行的简化版 CLI
2. 基础终端 UI 框架
3. 核心状态管理系统
4. 完整的测试套件
5. 开发文档

---

## 下一步

先从 **2.1 基础架构层** 开始，实现 Ink 终端渲染框架的核心部分。
