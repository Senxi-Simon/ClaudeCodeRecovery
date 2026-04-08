/**
 * 认证服务
 * 管理用户认证状态和API密钥
 */

import { createStore } from '../state/store.js';
import { configService } from './configService.js';

export interface AuthState {
  isAuthenticated: boolean;
  apiKey?: string;
  token?: string;
  expiresAt?: number;
  user?: {
    id: string;
    name: string;
    email?: string;
  };
}

const initialState: AuthState = {
  isAuthenticated: false,
  apiKey: undefined,
  token: undefined,
  expiresAt: undefined,
  user: undefined,
};

// 从持久化配置恢复状态
function loadInitialState(): AuthState {
  const apiKey = configService.get('apiKey');
  if (apiKey) {
    return {
      isAuthenticated: true,
      apiKey,
      token: undefined,
      expiresAt: undefined,
      user: undefined,
    };
  }
  return initialState;
}

class AuthService {
  private store = createStore<AuthState>(loadInitialState());

  getState(): AuthState {
    return this.store.getState();
  }

  isAuthenticated(): boolean {
    const state = this.store.getState();
    if (!state.isAuthenticated || !state.apiKey) {
      return false;
    }
    // 检查token是否过期
    if (state.expiresAt && Date.now() > state.expiresAt) {
      this.logout();
      return false;
    }
    return true;
  }

  login(apiKey: string, token?: string, expiresAt?: number): void {
    // 同时持久化到配置
    configService.set('apiKey', apiKey);

    this.store.setState({
      isAuthenticated: true,
      apiKey,
      token,
      expiresAt,
      user: undefined,
    });
  }

  logout(): void {
    // 清除持久化配置
    configService.set('apiKey', undefined);

    this.store.setState(initialState);
  }

  setUser(user: AuthState['user']): void {
    this.store.setState(prev => ({
      ...prev,
      user,
    }));
  }

  subscribe(listener: () => void): () => void {
    return this.store.subscribe(listener);
  }

  // 获取API密钥
  getApiKey(): string | undefined {
    return this.store.getState().apiKey;
  }

  // 验证API密钥格式
  validateApiKey(apiKey: string): boolean {
    // Anthropic API密钥格式: sk-ant-...
    return apiKey.startsWith('sk-ant-');
  }
}

export const authService = new AuthService();
export default authService;
