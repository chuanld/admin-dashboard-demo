import { memo, useCallback, useEffect, useRef, useState } from 'react'
import { useDebounce } from '../../hooks/useDebounce';
import { EditorContainer, EditorWrapper, Label, Select, StatusBar, Toolbar } from './EditorPage.style';
import AceEditor from "react-ace";

import "ace-builds/src-noconflict/mode-javascript";
import "ace-builds/src-noconflict/mode-json";
import "ace-builds/src-noconflict/theme-monokai";
import "ace-builds/src-noconflict/theme-github";
import "ace-builds/src-noconflict/ext-language_tools";
import { applyConfigFromJSON, configStore, generateJSConfigCode, serializeConfigToJSON } from '../../store/configStore';
import { useSnapshot } from 'valtio';
import { toast } from 'react-toastify';
import { getEditorStorageKey, getFromStorage, hasUnsavedChange, saveToStorage, validateJSON } from './utils';

const defaultJSCode = `
// Example: Update app configconfigStore.app.theme = "light";
configStore.app.sidebarCollapsed = true;

configStore.editor.fontSize = 18;
configStore.editor.debounceDelay = 1000;

configStore.features.realtimeChart = false;

console.log("Config applied from JS!");
`;

const defaultJSONCode = `{
  "app": {
    "theme": "dark", 
    "language": "vi",
    "sidebarCollapsed": false
  },
  "editor": {
    "debounceDelay": 2000,
    "defaultMode": "json",
    "fontSize": 15
  },
  "features": {
    "realtimeChart": true,
    "searchHighlight": true
  }
}`;

const EditorPage = memo(() => {
  const [mode, setMode] = useState<"javascript" | "json">("javascript");
  const [theme, setTheme] = useState<"monokai" | "github">("monokai");
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const snap = useSnapshot(configStore)
  const [code, setCode] = useState<string>("");
  const [lastExecuteJs, setLastExecuteJs] = useState<string>("");

  const prevModeRef = useRef<string>("");

  const storageKey = getEditorStorageKey(mode)


  useEffect(() => {
    const savedCode = getFromStorage(storageKey);

    if (savedCode !== null) {
      if (mode === 'json') {
        const generatedJSON = serializeConfigToJSON(configStore);
        if (savedCode !== generatedJSON) {
          setCode(generatedJSON)
          // handleSyncConfigSwitch()
          return
        }
        setCode(savedCode);
      } else if (mode === 'javascript') {
        const generatedJS = generateJSConfigCode(snap);
        if (savedCode !== generatedJS) {
          setCode(generatedJS);
          // handleSyncConfigSwitch()
          return
        }
        setCode(savedCode);
      }
    
    } else {
      if (mode === "javascript") {
        const generatedJS = generateJSConfigCode(snap) || null;
        setCode(generatedJS || defaultJSCode);
      } else if (mode === "json") {
        const jsonString = serializeConfigToJSON(configStore);
        if (jsonString !== code)
        setCode(jsonString || defaultJSONCode);

      }
    }

    // prevModeRef.current = mode;
  }, [mode]);


  // const handleSyncConfigSwitch = () => {
  //   if (mode === "json") {
  //     const jsonString = serializeConfigToJSON(configStore);
  //     localStorage.setItem("editor_javascript", jsonString);
  //   }
  //   else if (mode === "javascript") {
  //     const jsCode = generateJSConfigCode(snap);
  //     localStorage.setItem('editor_json', jsCode);
  //   }
  // }


  const debouncedCode = useDebounce(code, snap.editor.debounceDelay || 2000);


  const [jsonError, setJsonError] = useState<string | null>(null);
  const {valid, error} = validateJSON(debouncedCode)

  useEffect(() => {
    if (mode === "json") {
      setJsonError(valid ? null : error)
    } else {
      setJsonError(null);
    }
  }, [debouncedCode, mode]);


  useEffect(() => {
    if (mode === "json" && jsonError) return;


    setIsTyping(false);


    console.log(`💾 Auto-saved [${mode}]`);
  }, [debouncedCode, mode, jsonError]);


  const hasUnsavedChanges = hasUnsavedChange(code, debouncedCode)


  const handleSave = () => {
    if (mode === "json" && jsonError) {
      alert("Không thể lưu: JSON có lỗi cú pháp!");
      return;
    }
    if (mode === "json") {
      try {
        saveToStorage(storageKey, debouncedCode);
        JSON.parse(debouncedCode);
        applyConfigFromJSON(debouncedCode);

        //Sync to JS storage
        const generatedJS = generateJSConfigCode(snap);
        saveToStorage("editor_javascript", generatedJS);
      } catch {
        alert("Không thể lưu: JSON có lỗi cú pháp!");
        return;
      }
    }
    saveToStorage(storageKey, code);
    alert(`Đã lưu thủ công thành công cho mode ${mode.toUpperCase()}!`);
  };

  const handleChange = useCallback((newCode: string) => {
    setCode(newCode);
    setIsTyping(true);
  }, []);


  //Handle Execute JS Config
  const handleExecuteJS = () => {
    if (mode !== "javascript") return;

    try {
      const userFunction = new Function('configStore', code);


      userFunction(configStore);
      setLastExecuteJs(code);

      alert("JS Config executed successfully! App updated.");


      saveToStorage(storageKey, code);

      //sync to JSON storage
      const jsonString = serializeConfigToJSON(configStore);
      saveToStorage("editor_json", jsonString);

    } catch (err: any) {
      alert(`JS Error: ${err.message}`);
      console.error("JS Execute Error:", err);
    }
  };

  useEffect(() => {
    const prevMode = prevModeRef.current;
    if (prevMode !== mode) {
      
     
      if (prevModeRef.current === "javascript" && mode !== "javascript") {
        if (
          code !== lastExecuteJs &&
          code.trim() !== defaultJSCode.trim()
        ) {
          toast.info(
            "Code JavaScript của bạn chưa được Execute!\n" +
            "Thay đổi sẽ không áp dụng vào app khi chuyển mode.",
          );
        }
      }

      // Cập nhật prevMode sau khi xử lý
      prevModeRef.current = mode;
    }
  }, [mode, code]);



  return (
    <EditorContainer>
      <Toolbar>
        <div>
          <Label>Mode:</Label>
          <Select value={mode} onChange={(e) => setMode(e.target.value as any)}>
            <option value="javascript">JavaScript</option>
            <option value="json">JSON</option>
          </Select>
        </div>

        <div>
          <Label>Theme:</Label>
          <Select value={theme} onChange={(e) => setTheme(e.target.value as any)}>
            <option value="monokai">Monokai (Dark)</option>
            <option value="github">GitHub (Light)</option>
          </Select>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: "#64748b", fontSize: snap.app.baseFontSize }}>
          <span>Debounce: 2000ms</span>
          {hasUnsavedChanges && <span style={{ color: '#f59e0b' }}>● Có thay đổi chưa lưu</span>}

          {mode === "json" && (
            <button
              onClick={handleSave}
              disabled={isTyping || (mode === "json" && !!jsonError)}
              style={{
                marginLeft: '16px',
                padding: `8px 16px`,
                fontSize: snap.app.baseFontSize,
                cursor: isTyping || (mode === "json" && !!jsonError) ? 'not-allowed' : 'pointer',
                background: isTyping || (mode === "json" && !!jsonError) ? '#9ca3af' : '#10b981',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                opacity: isTyping || (mode === "json" && !!jsonError) ? 0.6 : 1,
                transition: 'all 0.2s ease',
              }}
            >
              Lưu thủ công
            </button>
          )}

          {mode === "javascript" && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button
                onClick={handleExecuteJS}
                style={{
                  padding: '8px 16px',
                  background: '#8b5cf6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontWeight: '500',
                }}
              >
                Execute JS Config
              </button>
              <span style={{ fontSize: '13px', color: '#64748b' }}>
                Chạy code để thay đổi config app
              </span>
            </div>
          )}
        </div>
      </Toolbar>

      <EditorWrapper>
        <AceEditor
          mode={mode}
          theme={theme}
          value={code}
          onChange={handleChange}
          name="editor_code_area"
          editorProps={{ $blockScrolling: true }}
          width="100%"
          height="250px"
          setOptions={{
            enableBasicAutocompletion: true,
            enableLiveAutocompletion: true,
            enableSnippets: true,
            showLineNumbers: true,
            fontSize: snap.editor.fontSize || 14,
            tabSize: 2,
            wrapEnabled: true,
            showPrintMargin: false,
            useWorker: false,
          }}
        />
      </EditorWrapper>

      {jsonError && (
        <div style={{
          padding: '16px',
          background: '#fee2e2',
          color: '#991b1b',
          border: '1px solid #fecaca',
          borderRadius: '8px',
          margin: '16px 24px',
          fontSize: snap.app.baseFontSize
        }}>
          <strong>JSON Error:</strong> {jsonError}
        </div>
      )}

      <div style={{ padding: '24px', background: '#fff5f5', borderTop: '1px solid #fecaca' }}>
        <h3 style={{ margin: '0 0 12px 0', color: '#991b1b' }}>
          Nội dung sau debounce (dùng để save/API):
          {hasUnsavedChanges && <span style={{ color: '#f59e0b', marginLeft: '8px' }}>● Đang chờ lưu...</span>}
        </h3>
        <pre style={{ background: '#fee2e2', padding: '16px', borderRadius: '8px', overflow: 'auto', fontSize: '13px' }}>
          {debouncedCode}
        </pre>
      </div>

      <StatusBar>
        <span>Mode: {mode.toUpperCase()}</span>
        <span>Theme: {theme}</span>
        <span>Lines: {code.split('\n').length} • Chars: {code.length}</span>
        {hasUnsavedChanges && <span style={{ color: '#f59e0b' }}>● Unsaved changes</span>}
      </StatusBar>
    </EditorContainer>
  )
});

EditorPage.displayName = "EditorPage";

export default EditorPage;