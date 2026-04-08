/**
 * 语音命令
 * /voice [on|off|tts|speech|status] [options]
 */

import type { TextCommand } from './types.js';

interface VoiceSettings {
  enabled: boolean;
  ttsEnabled: boolean;
  speechEnabled: boolean;
  voice: string;
  rate: number;
  pitch: number;
  volume: number;
}

const voiceSettings: VoiceSettings = {
  enabled: false,
  ttsEnabled: false,
  speechEnabled: false,
  voice: 'default',
  rate: 1.0,
  pitch: 1.0,
  volume: 0.8,
};

const availableVoices = [
  { id: 'default', name: '默认声音', lang: 'zh-CN' },
  { id: 'female-zh', name: '女声', lang: 'zh-CN' },
  { id: 'male-zh', name: '男声', lang: 'zh-CN' },
  { id: 'en-female', name: '英文女声', lang: 'en-US' },
  { id: 'en-male', name: '英文男声', lang: 'en-US' },
];

const voiceCommand: TextCommand = {
  name: 'voice',
  description: '语音设置',
  aliases: ['tts', 'speech', 'audio'],
  type: 'text',
  execute: async (args: string) => {
    const parts = args.trim().split(/\s+/);
    const action = parts[0]?.toLowerCase() || 'status';

    switch (action) {
      case 'on': {
        voiceSettings.enabled = true;
        return `✅ 语音功能已启用

使用 /voice status 查看当前设置
使用 /voice off 禁用语音`;
      }

      case 'off': {
        voiceSettings.enabled = false;
        voiceSettings.ttsEnabled = false;
        voiceSettings.speechEnabled = false;
        return '✅ 语音功能已禁用';
      }

      case 'status': {
        const lines: string[] = [];
        lines.push('🎤 语音设置:');
        lines.push('');
        lines.push(`总开关: ${voiceSettings.enabled ? '🟢 启用' : '⚪ 禁用'}`);
        lines.push(`TTS (语音合成): ${voiceSettings.ttsEnabled ? '🟢 启用' : '⚪ 禁用'}`);
        lines.push(`语音识别: ${voiceSettings.speechEnabled ? '🟢 启用' : '⚪ 禁用'}`);
        lines.push('');
        lines.push('详细设置:');
        lines.push(`  声音: ${voiceSettings.voice}`);
        lines.push(`  语速: ${voiceSettings.rate}x`);
        lines.push(`  音调: ${voiceSettings.pitch}`);
        lines.push(`  音量: ${Math.round(voiceSettings.volume * 100)}%`);

        return lines.join('\n');
      }

      case 'list': {
        const lines: string[] = [];
        lines.push('🎵 可用声音:');
        lines.push('');

        for (const voice of availableVoices) {
          const marker = voice.id === voiceSettings.voice ? '► ' : '  ';
          lines.push(`  ${marker}${voice.name} (${voice.lang})`);
        }

        return lines.join('\n');
      }

      case 'set': {
        const voiceId = parts[1];

        if (!voiceId) {
          return `❌ 请指定声音ID: /voice set <voice-id>

使用 /voice list 查看可用声音`;
        }

        const voice = availableVoices.find(v => v.id === voiceId);

        if (!voice) {
          return `❌ 未知声音: ${voiceId}

使用 /voice list 查看可用声音`;
        }

        voiceSettings.voice = voiceId;

        return `✅ 声音已设置为: ${voice.name}`;
      }

      case 'rate': {
        const rate = parseFloat(parts[1]);

        if (isNaN(rate) || rate < 0.5 || rate > 2.0) {
          return `❌ 语速无效 (有效范围: 0.5 - 2.0)

示例: /voice rate 1.5`;
        }

        voiceSettings.rate = rate;

        return `✅ 语速已设置为: ${rate}x`;
      }

      case 'tts': {
        voiceSettings.ttsEnabled = !voiceSettings.ttsEnabled;

        return voiceSettings.ttsEnabled
          ? `✅ TTS (语音合成) 已启用\n   AI 响应将以语音朗读`
          : '✅ TTS (语音合成) 已禁用';
      }

      case 'speech': {
        voiceSettings.speechEnabled = !voiceSettings.speechEnabled;

        return voiceSettings.speechEnabled
          ? `✅ 语音识别 已启用\n   可以使用语音输入命令`
          : '✅ 语音识别 已禁用';
      }

      case 'demo': {
        if (!voiceSettings.enabled) {
          return '⚠️  语音功能未启用\n   使用 /voice on 启用';
        }

        const lines: string[] = [];
        lines.push('🔊 语音演示:');
        lines.push('');
        lines.push(`声音: ${voiceSettings.voice}`);
        lines.push(`语速: ${voiceSettings.rate}x`);
        lines.push(`音量: ${Math.round(voiceSettings.volume * 100)}%`);
        lines.push('');
        lines.push('💡 提示: 实际语音输出需要系统支持');

        return lines.join('\n');
      }

      default: {
        return `📖 voice 用法:
  /voice status     - 显示当前设置
  /voice on         - 启用语音功能
  /voice off        - 禁用语音功能
  /voice list       - 列出可用声音
  /voice set <id>   - 设置声音
  /voice rate <n>   - 设置语速 (0.5-2.0)
  /voice tts        - 切换 TTS
  /voice speech     - 切换语音识别
  /voice demo       - 演示语音设置

别名: /tts, /speech, /audio`;
      }
    }
  },
};

export default voiceCommand;
