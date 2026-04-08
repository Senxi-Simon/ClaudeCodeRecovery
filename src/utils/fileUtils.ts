/**
 * 文件操作工具
 */

import { promises as fs } from 'fs';
import path from 'path';

export async function readFile(filePath: string): Promise<string> {
  return fs.readFile(filePath, 'utf-8');
}

export async function writeFile(filePath: string, content: string): Promise<void> {
  await fs.writeFile(filePath, content, 'utf-8');
}

export async function fileExists(filePath: string): Promise<boolean> {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

export async function isDirectory(filePath: string): Promise<boolean> {
  try {
    const stat = await fs.stat(filePath);
    return stat.isDirectory();
  } catch {
    return false;
  }
}

export async function isFile(filePath: string): Promise<boolean> {
  try {
    const stat = await fs.stat(filePath);
    return stat.isFile();
  } catch {
    return false;
  }
}

export function getFileExtension(filePath: string): string {
  return path.extname(filePath).toLowerCase();
}

export function getFileName(filePath: string): string {
  return path.basename(filePath);
}

export function getDirName(filePath: string): string {
  return path.dirname(filePath);
}

export async function readDir(dirPath: string): Promise<string[]> {
  return fs.readdir(dirPath);
}

export async function createDir(dirPath: string): Promise<void> {
  await fs.mkdir(dirPath, { recursive: true });
}

export async function removeFile(filePath: string): Promise<void> {
  await fs.unlink(filePath);
}

export async function copyFile(src: string, dest: string): Promise<void> {
  await fs.copyFile(src, dest);
}

export async function moveFile(src: string, dest: string): Promise<void> {
  await fs.rename(src, dest);
}

export async function getFileSize(filePath: string): Promise<number> {
  const stat = await fs.stat(filePath);
  return stat.size;
}

export async function getModifiedTime(filePath: string): Promise<Date> {
  const stat = await fs.stat(filePath);
  return stat.mtime;
}
