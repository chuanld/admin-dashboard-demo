import { 
    validateJSON, 
    getEditorStorageKey, 
    hasUnsavedChange,
    getFromStorage,
    saveToStorage 
} from "../utils";

describe("editorUtils", () => {
  describe("getEditorStorageKey", () => {
    it("Tests return correct key for JS mode", () => {
      expect(getEditorStorageKey("javascript")).toBe("editor_javascript");
      expect(getEditorStorageKey("json")).toBe("editor_json");
    });
  });

  describe("validateJSON", () => {
    it("Tests return invalid when Json string wrong format", () => {
      const invalidJson = '{"name":"Chuan","age":"28"}';
      const result = validateJSON(invalidJson);

      expect(result.valid).toBeTruthy();
      expect(result.error).toBe(null);
    });

    it("Tests return valid when Json string correct", () => {
      const validJson = '{"name: ldchuan1"}';
      const result = validateJSON(validJson);

      expect(result.valid).toBe(false);
      expect(result.error).toBeTruthy();
    });
  });

  describe("hasUnsavedChange", () => {
    it("return true when saveCode !== currrentCode", () => {
      const saveCode = `{
            "app": {
                "theme": "light",
                "language": "en",
                "sidebarCollapsed": false,
                "baseFontSize": 14
            },
        }`;

        const currrCode = `{1
            "app": {
                "theme": "dark",
                "language": "en",
                "sidebarCollapsed": false,
                "baseFontSize": 14
            },
        }`;

        expect(hasUnsavedChange(saveCode,currrCode)).toBe(true)
    });
  });


  describe('getFromStorage',()=>{
    it('Tests call localStorage with correct key and value',()=>{
        const getItemSpy = jest.spyOn(Storage.prototype, 'getItem');

        getFromStorage('keyTest');
        expect(getItemSpy).toHaveBeenCalledWith('keyTest');

        getItemSpy.mockRestore()
    })
  })

  describe('saveToStorage',()=>{
    it('Tests call localStorage with correct key and value',()=>{
        const setItemSpy = jest.spyOn(Storage.prototype, 'setItem')

        saveToStorage('key-test', 'value-test');
        expect(setItemSpy).toHaveBeenCalledWith('key-test', 'value-test')

        setItemSpy.mockRestore()
    })
  })
});
