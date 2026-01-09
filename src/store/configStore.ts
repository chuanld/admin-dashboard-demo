// src/store/configStore.ts

import { proxy } from 'valtio';

export interface AppConfig {
  app: {
    theme: 'dark' | 'light';
    language: 'vi' | 'en';
    sidebarCollapsed: boolean;
    baseFontSize: number;
  };
  editor: {
    debounceDelay: number;
    defaultMode: 'javascript' | 'json';
    fontSize: number;
  };
  features: {
    realtimeChart: boolean;
    searchHighlight: boolean;
  };
}

const defaultConfig: AppConfig = {
  app: {
    theme: 'dark',
    language: 'vi',
    sidebarCollapsed: false,
    baseFontSize: 14,
  },
  editor: {
    debounceDelay: 2000,
    defaultMode: 'json',
    fontSize: 15,
  },
  features: {
    realtimeChart: true,
    searchHighlight: true,
  },
};
const localStoredConfig: AppConfig | null = localStorage.getItem('editor_json') ? JSON.parse(localStorage.getItem('editor_json')!) : null;

export const configStore = proxy<AppConfig>({
  ...(localStoredConfig ? localStoredConfig : defaultConfig),
});


export const applyConfigFromJSON = (jsonString: string) => {
  try {
    const parsed = JSON.parse(jsonString);

    Object.assign(configStore, parsed);
    console.log("✅ Config applied successfully from editor!");
  } catch (err) {
    console.warn("❌ Invalid config JSON, not applied");
  }
};