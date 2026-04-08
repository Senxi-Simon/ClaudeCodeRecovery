# Claude Code 命令系统架构

## 📋 命令系统概述

**命令总数**: 70+ 内置命令  
**架构类型**: 模块化命令系统  
**入口文件**: `src/commands.ts`

---

## 📁 命令分类

### 核心命令
- `help` - 帮助命令
- `version` - 版本查询
- `config` - 配置管理
- `theme` - 主题设置
- `keybindings` - 快捷键设置

### 会话管理
- `session` - 会话管理
- `resume` - 恢复会话
- `history` - 历史记录
- `memory` - 记忆管理

### 开发工具
- `commit` - Git提交
- `diff` - 代码差异
- `review` - 代码审查
- `doctor` - 诊断工具
- `init` - 项目初始化

### AI功能
- `plan` - 计划制定
- `fast` - 快速模式
- `skills` - 技能系统
- `tasks` - 任务管理
- `plugins` - 插件系统

### 高级特性
- `mcp` - Model Context Protocol
- `agents` - Agent系统
- `ultraplan` - 超级计划
- `thinkback` - 回忆功能

---

## 🏗️ 架构设计

### 命令系统文件结构
```
src/
├── commands/              # 70+个命令目录
│   ├── help/
│   ├── version/
│   ├── config/
│   └── ... (70+目录)
├── commands.ts           # 命令导入与注册 (25KB)
└── cli/
    └── handlers/         # 命令处理器
```

### 命令注册流程
1. **动态导入**: 使用 `import()` 动态加载命令
2. **特征标记**: 使用 `feature()` 进行编译时条件导入
3. **懒加载**: 大型命令（如insights.ts 113KB）使用懒加载
4. **注册管理**: 统一在 `commands.ts` 中管理所有命令

---

## 🎯 关键技术特性

### 1. 编译时特征标记
```typescript
import { feature } from 'bun:bundle'

const proactive =
  feature('PROACTIVE') || feature('KAIROS')
    ? require('./commands/proactive.js').default
    : null
```

### 2. 死代码消除 (DCE)
- 使用 Bun 的 `feature()` 进行编译时判断
- 未使用的命令完全从构建中移除
- 大幅减小最终打包体积

### 3. 快速路径优化
```typescript
// Fast-path for --version: zero module loading needed
if (args.length === 1 && (args[0] === '--version' || args[0] === '-v')) {
  console.log(`${MACRO.VERSION} (Claude Code)`);
  return;
}
```

### 4. 懒加载策略
```typescript
// 大型模块使用动态import
const usageReport: Command = {
  type: 'prompt',
  name: 'insights',
  async getPromptForCommand(args, context) {
    const real = (await import('./commands/insights.js')).default
    return real.getPromptForCommand(args, context)
  }
}
```

---

## 📊 命令规模统计

| 分类 | 命令数 | 说明 |
|------|--------|------|
| 核心功能 | 10+ | 帮助、配置、版本等 |
| 开发工具 | 15+ | Git、代码分析等 |
| AI功能 | 20+ | Agent、技能、计划等 |
| 高级特性 | 10+ | MCP、桥接等 |
| 实验功能 | 10+ | 测试中的新功能 |

---

## 🔧 开发策略

### 还原优先级
1. **Phase 1**: 核心命令 (help, version, config)
2. **Phase 2**: 基础命令 (init, commit, diff)
3. **Phase 3**: AI功能 (skills, plan, tasks)
4. **Phase 4**: 高级特性 (mcp, agents, plugins)

### 测试策略
1. 单元测试 - 每个命令单独测试
2. 集成测试 - 命令组合测试
3. E2E测试 - 完整流程测试
