#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');

const cliPath = path.resolve(projectRoot, '../../ClaudeCodeRecovery', 'E:', 'ClaudeCodeRecovery', 'temp_extract', 'package', 'cli.js');
const mapPath = path.resolve('E:', 'ClaudeCodeRecovery', 'temp_extract', 'package', 'cli.js.map');

console.log('Reading source map...');
const mapData = JSON.parse(fs.readFileSync(mapPath, 'utf8'));

console.log(`\nSource map info:`);
console.log(`- Version: ${mapData.version}`);
console.log(`- Sources: ${mapData.sources.length} files`);
console.log(`- File: ${mapData.file}`);

if (mapData.sourcesContent) {
  console.log(`- Sources content: ${mapData.sourcesContent.length} files`);
}

console.log('\nFirst 50 sources:');
mapData.sources.slice(0, 50).forEach((source, i) => {
  console.log(`  ${i + 1}. ${source}`);
});

console.log('\nCreating output directory...');
const outputDir = path.resolve(projectRoot, 'data', 'extracted-sources');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

console.log(`Output directory: ${outputDir}`);

if (mapData.sourcesContent) {
  console.log('\nExtracting source files...');
  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < mapData.sources.length; i++) {
    const sourcePath = mapData.sources[i];
    const sourceContent = mapData.sourcesContent[i];

    if (sourceContent) {
      try {
        let cleanedPath = sourcePath;
        if (cleanedPath.startsWith('webpack:///')) {
          cleanedPath = cleanedPath.substring('webpack:///'.length);
        }
        if (cleanedPath.startsWith('../')) {
          cleanedPath = cleanedPath.substring(3);
        }

        const filePath = path.resolve(outputDir, cleanedPath);
        const dirPath = path.dirname(filePath);

        if (!fs.existsSync(dirPath)) {
          fs.mkdirSync(dirPath, { recursive: true });
        }

        fs.writeFileSync(filePath, sourceContent);
        successCount++;

        if (successCount % 100 === 0) {
          console.log(`Extracted ${successCount} files...`);
        }
      } catch (e) {
        console.error(`Failed to extract ${sourcePath}: ${e.message}`);
        failCount++;
      }
    }
  }

  console.log(`\nExtraction complete:`);
  console.log(`- Success: ${successCount} files`);
  console.log(`- Failed: ${failCount} files`);
  console.log(`- Output: ${outputDir}`);

  console.log('\nDirectory structure preview:');
  printDirectory(outputDir, 0);
} else {
  console.log('No sourcesContent found in map file');
}

function printDirectory(dir, depth) {
  const indent = '  '.repeat(depth);
  try {
    const files = fs.readdirSync(dir);

    for (const file of files.slice(0, 20)) {
      const fullPath = path.join(dir, file);
      const stat = fs.statSync(fullPath);
      if (stat.isDirectory()) {
        console.log(`${indent}${file}/`);
        if (depth < 2) {
          printDirectory(fullPath, depth + 1);
        }
      } else {
        console.log(`${indent}${file}`);
      }
    }

    if (files.length > 20) {
      console.log(`${indent}... and ${files.length - 20} more`);
    }
  } catch (e) {
    console.log(`${indent}[Error reading ${e.message}]`);
  }
}
