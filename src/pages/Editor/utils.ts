export type EditorMode = "javascript" | "json";

export const getEditorStorageKey = (mode: EditorMode) => {
  return `editor_${mode}`;
};

export const hasUnsavedChange = (code: string, debounceCode: string) => {
  return code !== debounceCode;
};

export const validateJSON = (
  jsonString: string,
): {
  valid: boolean;
  error: string | null;
} => {
  try {
    JSON.parse(jsonString);
    return { valid: true, error: null };
  } catch (err: any) {
    return { valid: false, error: err?.message };
  }
};

export const saveToStorage = (key: string, value: string ) => {
    localStorage.setItem(key,value)
}

export const getFromStorage = (key: string) => {
    return localStorage.getItem(key)
}

