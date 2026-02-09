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
const localStoredConfig: AppConfig | null = localStorage.getItem('editor_json') ? JSON.parse(localStorage.getItem('editor_json')!) : localStorage.getItem('editor_javascript') ? JSON.parse(localStorage.getItem('editor_javascript')!) : null;

export const configStore = proxy<AppConfig>({
  ...(localStoredConfig ? localStoredConfig : defaultConfig),
});


export const applyConfigFromJSON = (jsonString: string) => {
  try {
    const parsed = JSON.parse(jsonString);

    Object.assign(configStore, parsed);
  } catch (err) {
    console.warn("❌ Invalid config JSON, not applied");
  }
};

//Sync valtio => JSONconfig
export const serializeConfigToJSON = (store: typeof configStore) => {
  return JSON.stringify(store, null, 2); 
};

//sync valtio => JS code
export const generateJSConfigCode = (config: typeof configStore) => {
  return `
// Auto-generated JS config from current app state
// You can edit or execute this to re-apply config

configStore.app.theme = "${config.app.theme}";
configStore.app.language = "${config.app.language}";
configStore.app.sidebarCollapsed = ${config.app.sidebarCollapsed};

configStore.editor.fontSize = ${config.editor.fontSize};
configStore.editor.debounceDelay = ${config.editor.debounceDelay};

configStore.features.realtimeChart = ${config.features.realtimeChart};
configStore.features.searchHighlight = ${config.features.searchHighlight};

// Add your custom logic below if needed
console.log("JS config re-applied from current state!");
`;
};