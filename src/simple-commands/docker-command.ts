/**
 * Docker 容器命令
 * /docker [ps|images|logs|pull|run] [options]
 */

import type { TextCommand } from './types.js';

interface Container {
  id: string;
  name: string;
  image: string;
  status: 'running' | 'stopped' | 'paused' | 'exited';
  ports: string;
  created: string;
}

interface Image {
  id: string;
  repository: string;
  tag: string;
  size: string;
  created: string;
}

const containers: Container[] = [
  {
    id: 'abc123def456',
    name: 'web-server',
    image: 'nginx:latest',
    status: 'running',
    ports: '80:8080, 443:8443',
    created: '2 days ago',
  },
  {
    id: 'def456ghi789',
    name: 'api-server',
    image: 'node:18-alpine',
    status: 'running',
    ports: '3000:3000',
    created: '1 week ago',
  },
];

const images: Image[] = [
  { id: 'sha256:abc123', repository: 'nginx', tag: 'latest', size: '142MB', created: '3 days ago' },
  { id: 'sha256:def456', repository: 'node', tag: '18-alpine', size: '178MB', created: '1 week ago' },
  { id: 'sha256:ghi789', repository: 'postgres', tag: '15', size: '379MB', created: '2 weeks ago' },
];

const dockerCommand: TextCommand = {
  name: 'docker',
  description: 'Docker容器管理',
  aliases: ['d', 'docker-compose', 'dcker'],
  type: 'text',
  execute: async (args: string) => {
    const parts = args.trim().split(/\s+/);
    const action = parts[0]?.toLowerCase() || 'ps';
    const target = parts.slice(1).join(' ');

    switch (action) {
      case 'ps': {
        const lines: string[] = [];
        lines.push('🐳 Docker 容器:');
        lines.push('');

        if (containers.length === 0) {
          lines.push('  没有运行中的容器');
          return lines.join('\n');
        }

        lines.push('┌──────────────┬────────────────┬─────────┬───────────────┬──────────────┐');
        lines.push('│ ID          │ NAME          │ STATUS │ IMAGE        │ PORTS        │');
        lines.push('├──────────────┼────────────────┼─────────┼───────────────┼──────────────┤');

        for (const c of containers) {
          const statusColor = c.status === 'running' ? '🟢' :
                            c.status === 'paused' ? '🟡' : '⚪';
          lines.push(`│ ${c.id.slice(0, 12).padEnd(12)} │ ${c.name.padEnd(14)} │ ${statusColor}${c.status.padEnd(6)} │ ${c.image.padEnd(13)} │ ${c.ports.slice(0, 13).padEnd(13)} │`);
        }

        lines.push('└──────────────┴────────────────┴─────────┴───────────────┴──────────────┘');

        return lines.join('\n');
      }

      case 'images': {
        const lines: string[] = [];
        lines.push('📦 Docker 镜像:');
        lines.push('');

        lines.push('┌──────────────┬──────────────────┬────────┬────────┐');
        lines.push('│ REPOSITORY  │ TAG             │ SIZE   │ ID     │');
        lines.push('├──────────────┼──────────────────┼────────┼────────┤');

        for (const img of images) {
          lines.push(`│ ${img.repository.padEnd(12)} │ ${img.tag.padEnd(16)} │ ${img.size.padEnd(6)} │ ${img.id.slice(0, 12)} │`);
        }

        lines.push('└──────────────┴──────────────────┴────────┴────────┘');

        return lines.join('\n');
      }

      case 'logs': {
        if (!target) {
          return '❌ 请指定容器名称或ID: /docker logs <container>';
        }

        const lines: string[] = [];
        lines.push(`📜 容器 ${target} 的日志:`);
        lines.push('');
        lines.push('2026-04-07 10:30:15 [INFO] Server started on port 3000');
        lines.push('2026-04-07 10:30:16 [INFO] Accepting connections');
        lines.push('2026-04-07 10:31:00 [INFO] GET /api/users 200 12ms');
        lines.push('2026-04-07 10:31:05 [WARN] Slow query detected: 150ms');
        lines.push('2026-04-07 10:32:00 [INFO] GET /api/products 200 8ms');
        lines.push('');
        lines.push('💡 实际日志需要Docker守护进程支持');

        return lines.join('\n');
      }

      case 'pull': {
        if (!target) {
          return '❌ 请指定镜像名称: /docker pull <image>';
        }

        const lines: string[] = [];
        lines.push(`📥 拉取镜像: ${target}`);
        lines.push('');
        lines.push('latest: Pulling from library/node');
        lines.push('a72c86c2a2a6: Pull complete');
        lines.push('b8d2130d4c9e: Pull complete');
        lines.push('Digest: sha256:abc123def456...');
        lines.push('Status: Downloaded newer image for node:18-alpine');
        lines.push('');
        lines.push(`✅ 镜像 ${target} 拉取完成`);

        return lines.join('\n');
      }

      case 'run': {
        if (!target) {
          return `❌ 请指定镜像名称: /docker run <image> [options]

选项:
  -d, --detach    - 后台运行
  -p, --port      - 端口映射
  -n, --name     - 容器名称
  -e, --env      - 环境变量`;
        }

        const lines: string[] = [];
        lines.push(`🚀 启动容器: ${target}`);
        lines.push('');
        lines.push('🔧 模拟操作:');
        lines.push(`  - 拉取镜像 ${target}`);
        lines.push('  - 创建容器');
        lines.push('  - 启动容器');
        lines.push('  - 容器已启动');
        lines.push('');
        lines.push(`✅ 容器 ${target} 已启动 (模拟)`);

        return lines.join('\n');
      }

      case 'stop': {
        if (!target) {
          return '❌ 请指定容器名称或ID: /docker stop <container>';
        }

        const container = containers.find(c => c.name === target || c.id.startsWith(target));

        if (!container) {
          return `❌ 容器 ${target} 不存在`;
        }

        container.status = 'exited';

        return `✅ 容器 ${target} 已停止`;
      }

      case 'rm': {
        if (!target) {
          return '❌ 请指定要删除的容器: /docker rm <container>';
        }

        const index = containers.findIndex(c => c.name === target || c.id.startsWith(target));

        if (index === -1) {
          return `❌ 容器 ${target} 不存在`;
        }

        containers.splice(index, 1);

        return `✅ 容器 ${target} 已删除`;
      }

      case 'exec': {
        if (!target) {
          return `❌ 请指定容器和命令: /docker exec <container> <command>

示例:
  /docker exec web-server ls -la
  /docker exec api-server node --version`;
        }

        const [container, ...cmdParts] = target.split(' ');
        const cmd = cmdParts.join(' ');

        const lines: string[] = [];
        lines.push(`⚡ 在容器 ${container} 中执行: ${cmd}`);
        lines.push('');
        lines.push('bin   dev  home  lib64  opt   root  sbin  sys   usr  var');
        lines.push('');

        return lines.join('\n');
      }

      default: {
        return `📖 docker 用法:
  /docker ps           - 列出容器
  /docker images       - 列出镜像
  /docker logs <id>    - 查看日志
  /docker pull <image> - 拉取镜像
  /docker run <image>  - 运行容器
  /docker stop <id>    - 停止容器
  /docker rm <id>      - 删除容器
  /docker exec <c> <cmd> - 在容器中执行命令

别名: /d, /docker-compose`;
      }
    }
  },
};

export default dockerCommand;
