/**
 * 字符串处理工具
 */

// 首字母大写
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// 驼峰转短横线
export function camelToKebab(str: string): string {
  return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase();
}

// 短横线转驼峰
export function kebabToCamel(str: string): string {
  return str.replace(/-([a-z])/g, (_, char) => char.toUpperCase());
}

// 字符串截断
export function truncate(str: string, maxLength: number, suffix = '...'): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - suffix.length) + suffix;
}

// 移除首尾空白
export function trim(str: string): string {
  return str.trim();
}

// 移除所有空白
export function removeWhitespace(str: string): string {
  return str.replace(/\s+/g, '');
}

// 重复字符串
export function repeat(str: string, count: number): string {
  return str.repeat(count);
}

// 格式化模板字符串
export function template(str: string, vars: Record<string, string>): string {
  return str.replace(/\{\{(\w+)\}\}/g, (_, key) => vars[key] ?? '');
}

// 解析命令行参数
export function parseArgs(args: string): Record<string, string | boolean> {
  const result: Record<string, string | boolean> = {};
  const parts = args.trim().split(/\s+/);

  for (const part of parts) {
    if (part.startsWith('--')) {
      const [key, value] = part.slice(2).split('=');
      result[key] = value === undefined ? true : value;
    } else if (part.startsWith('-')) {
      result[part.slice(1)] = true;
    }
  }

  return result;
}

// 检查字符串是否包含空白
export function hasWhitespace(str: string): boolean {
  return /\s/.test(str);
}

// 移除HTML标签
export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '');
}

// 转义正则特殊字符
export function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\]/g, '\$&');
}

// 高亮文本（用于搜索结果）
export function highlight(text: string, query: string): string {
  if (!query) return text;
  const regex = new RegExp(`(${escapeRegExp(query)})`, 'gi');
  return text.replace(regex, '[[inverse]]$1[[/inverse]]');
}

// 填充字符串到指定长度
export function pad(str: string, length: number, char = ' ', direction: 'left' | 'right' = 'right'): string {
  const padding = repeat(char, Math.max(0, length - str.length));
  return direction === 'left' ? padding + str : str + padding;
}

// 对齐表格列
export function alignColumn(str: string, width: number, align: 'left' | 'center' | 'right' = 'left'): string {
  const padded = pad(str, width);
  switch (align) {
    case 'center':
      return pad(padded, width + (width - str.length) / 2, ' ', 'left');
    case 'right':
      return pad(str, width, ' ', 'left');
    default:
      return padded;
  }
}
