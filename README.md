# Claude Code Recovery

## 项目概述

Claude Code Recovery 是一个旨在还原 Claude Code 2.1.88 CLI 程序的项目。通过源代码分析和重实现，我们创建了一个功能完整的终端应用程序。

## 项目信息

- **项目名称**: ClaudeCodeRecovery
- **目标**: 还原 Claude Code 2.1.88 CLI 程序
- **版本**: 2.1.88
- **语言**: TypeScript
- **架构**: React + Ink + Bun
- **状态**: ✅ 核心架构还原 99%

## 快速开始

### 交互模式（推荐）

交互模式可以连续输入命令，类似真实终端：

```bash
# 进入项目目录
cd ClaudeCodeRecovery

# 安装依赖
bun install

# 运行交互模式
bun run src/entrypoints/interactive-cli.tsx
```

交互模式示例：
```
> /help           # 查看所有命令
> /docker ps      # 查看Docker容器
> /db status      # 查看数据库状态
> /exit           # 退出
```

### 单命令模式

直接执行单个命令并退出：

```bash
# 查看版本
bun run src/entrypoints/cli.tsx //version

# 查看帮助
bun run src/entrypoints/cli.tsx //help

# 运行其他命令
bun run src/entrypoints/cli.tsx //docker ps
bun run src/entrypoints/cli.tsx //db status
bun run src/entrypoints/cli.tsx //git status
```

### 构建发布版本

```bash
bun run build
bun run dist/cli.js //help
```

## 已实现命令 (81个)

### 基础命令 (10个)
| 命令 | 别名 | 功能 |
|------|------|------|
| version | v, ver | 版本信息 |
| help | h, ? | 帮助信息 |
| config | c, cfg | 配置管理 |
| theme | t | 主题设置 |
| language | lang, l | 语言设置 |
| clear | c, cls | 清除终端 |
| about | a, info | 关于信息 |
| session | s, sess | 会话管理 |
| task | tsk, tasks | 任务管理 |
| agent | ag, agents | 智能体管理 |

### 系统命令 (11个)
| 命令 | 别名 | 功能 |
|------|------|------|
| status | st, stat | 系统状态 |
| history | hist | 命令历史 |
| exit | quit, q, bye | 退出程序 |
| echo | print, p | 回显文本 |
| time | date, now | 当前时间 |
| whoami | user, who | 用户信息 |
| pwd | cwd, dir | 当前目录 |
| ls | dir, list | 目录列表 |
| env | environment, vars | 环境变量 |
| uptime | up, runtime | 运行时间 |
| ps | processes, top | 进程列表 |

### 文件命令 (7个)
| 命令 | 别名 | 功能 |
|------|------|------|
| cat | type, read | 文件内容 |
| which | where, path | 命令位置 |
| grep | search, find | 文本搜索 |
| mkdir | mkd, md | 创建目录 |
| rm | del, delete, remove | 删除文件 |
| cp | copy | 复制文件 |
| mv | move, rename | 移动/重命名 |

### AI相关命令 (8个)
| 命令 | 别名 | 功能 |
|------|------|------|
| temperature | temp, creativity | AI创造性设置 |
| tokens | token, usage, cost | Token统计 |
| cliresult | result, last | 命令结果 |
| topics | topic | 帮助主题 |
| model | models, ai | AI模型切换 |
| system | sys, info | 系统信息 |
| skills | skill, plugins | 技能列表 |
| reviews | review, code-review | 代码审查 |

### 开发命令 (12个)
| 命令 | 别名 | 功能 |
|------|------|------|
| diff | compare, df | 文件差异 |
| find | search, locate | 文件搜索 |
| watch | monitor, watcher | 文件监控 |
| format | fmt, prettier | 代码格式化 |
| lint | linter, eslint | 代码检查 |
| build | compile, prod | 项目构建 |
| test | tests, t | 运行测试 |
| commit | ci, git-commit | Git提交 |
| logs | log, tail | 查看日志 |
| update | upgrade, upd | 检查更新 |
| deploy | publish, release | 部署应用 |
| migrate | migration, db-migrate | 数据库迁移 |

### Git命令 (2个)
| 命令 | 别名 | 功能 |
|------|------|------|
| git | g | Git命令 |
| branch | br, b | 分支管理 |

### 数据库与容器 (2个)
| 命令 | 别名 | 功能 |
|------|------|------|
| db | database, sql | 数据库管理 |
| docker | d, docker-compose | Docker容器管理 |

### 网络相关命令 (3个)
| 命令 | 别名 | 功能 |
|------|------|------|
| ping | ping6 | 网络延迟测试 |
| curl | http, wget, fetch | HTTP请求 |
| network | net, connections | 网络连接 |

### React交互命令 (5个)
| 命令 | 别名 | 功能 |
|------|------|------|
| confirm | ask, yesno | 确认对话框 |
| select | choose, pick | 选择列表 |
| progress | progressbar, loading | 进度条 |
| tableselect | table, tselect | 表格选择 |
| checkbox | checklist, multiselect | 多选列表 |

## 技术栈

- **React**: UI组件库
- **Ink**: 终端UI框架
- **Bun**: JavaScript运行时
- **TypeScript**: 类型安全

## 安装与运行

### 前置要求

- [Bun](https://bun.sh) - JavaScript运行时

### 安装步骤

```bash
# 克隆仓库
git clone https://github.com/Senxi-Simon/ClaudeCodeRecovery.git

# 进入目录
cd ClaudeCodeRecovery

# 安装依赖
bun install
```

### 运行方式

```bash
# 交互模式（推荐）- 可以连续输入命令
bun run src/entrypoints/interactive-cli.tsx

# 单命令模式 - 执行后自动退出
bun run src/entrypoints/cli.tsx //help

# 构建后运行
bun run build
bun run dist/cli.js //help
```

## API 配置

### 获取 API Key

1. 访问 [Anthropic Console](https://console.anthropic.com/)
2. 登录或注册账号
3. 进入 **API Keys** 页面
4. 点击 **Create Key** 创建新密钥
5. 复制生成的 Key（以 `sk-ant-` 开头）

### 配置方式

**方式一：创建 .env 文件（推荐）**

```bash
# 进入项目目录
cd ClaudeCodeRecovery

# 复制配置模板
copy .env.example .env

# 编辑 .env 文件
```

编辑 `.env` 文件：
```
ANTHROPIC_API_KEY=sk-ant-api03-你的Key粘贴这里
```

**方式二：设置环境变量**

```bash
# Windows PowerShell
$env:ANTHROPIC_API_KEY="sk-ant-api03-xxxxx"

# Linux/Mac (Git Bash)
export ANTHROPIC_API_KEY="sk-ant-api03-xxxxx"
```

### 可选配置项

`.env` 文件中可以配置以下选项：

| 配置项 | 说明 | 默认值 |
|--------|------|--------|
| `ANTHROPIC_API_KEY` | Anthropic API 密钥（必需） | - |
| `DEFAULT_MODEL` | 默认AI模型 | claude-sonnet-4-6 |
| `LANGUAGE` | 界面语言 | zh-CN |
| `THEME` | 主题颜色 | dark |

### 模型选择

可用模型：
- `claude-opus-4-6` - 最智能，速度较慢
- `claude-sonnet-4-6` - 平衡之选（默认）
- `claude-haiku-4-5` - 响应最快

切换命令：`/model claude-opus-4-6`

### ⚠️ 注意事项

- API Key 就像密码，请勿泄露给他人
- `.env` 文件已被 `.gitignore` 忽略，不会提交到 GitHub
- 免费账号有额度限制，详见 [Anthropic 定价](https://www.anthropic.com/pricing)

## 测试

```bash
# 运行单元测试 (Vitest)
bun test

# 运行命令系统测试
bun run src/simple-commands/test-suite.tsx

# 运行集成测试
bun run src/simple-commands/integration-test.ts
```

## 项目结构

```
src/
├── entrypoints/       # CLI入口点
│   ├── cli.tsx       # 主CLI入口
│   └── interactive-cli.tsx  # 交互式CLI
├── simple-commands/   # 简化命令实现
│   ├── commands.ts    # 命令管理器
│   ├── execute-command.ts  # 命令执行器
│   └── *-command.ts  # 各命令实现 (81个)
├── services/          # 服务层
│   ├── configService.ts   # 配置管理
│   ├── authService.ts     # 认证服务
│   ├── gitService.ts      # Git服务
│   └── mcpService.ts      # MCP协议服务
├── utils/             # 工具层
│   ├── fileUtils.ts       # 文件操作
│   └── stringUtils.ts     # 字符串处理
└── ink/               # Ink组件
    └── components/    # UI组件
        ├── Simple*.tsx     # 简化组件
        └── Advanced*.tsx   # 高级组件
```

## 项目进度

| 阶段 | 状态 | 完成度 |
|------|--------|--------|
| 项目规划 | ✅ 已完成 | 100% |
| 项目建立 | ✅ 已完成 | 100% |
| 核心架构还原 | ✅ 已完成 | 99% |
| 测试体系 | ✅ 已完成 | 90% |

### 核心架构还原进度

- 命令系统: 81个 (99%)
- 服务层: configService, authService, gitService, mcpService (100%)
- 工具层: fileUtils, stringUtils (100%)
- Ink组件: Simple* + Advanced* 组件库 (85%)
- React命令: 5个交互组件 (90%)
- 测试覆盖: 187个测试 (46 Vitest + 141命令测试)

## 文档

- [项目规划](docs/plans/项目规划.md)
- [可行性分析报告](docs/plans/可行性分析报告.md)
- [源代码分析](docs/SOURCE_CODE_ANALYSIS.md)
- [组件文档](docs/COMPONENTS.md)
- [每日工作记录](docs/)

## 许可证

MIT License - 详见 [LICENSE.md](LICENSE.md)
