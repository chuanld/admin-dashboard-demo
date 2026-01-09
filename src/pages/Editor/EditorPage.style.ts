import styled from "styled-components";

export const EditorContainer = styled.div`
    height: calc(100vh - 64px);
    display: flex;
    flex-direction: column;
    background: var(--bg-primary);
`;

export const Toolbar = styled.div`
    background: var(--card-bg);
    padding: 16px 24px;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
`;

export const Select = styled.select`
    padding: 8px 12px;
    border: 1px solid var(--border);
    border-radius: 6px;
    font-size: 14px;
    background: var(--card-bg);
`;

export const Label = styled.label`
    font-size: 14px;
    color: var(--text-secondary);
    font-weight: 500;
`;

export const EditorWrapper = styled.div`
    flex: 1;
    display: flex;
    position: relative;
`;

export const StatusBar = styled.div`
    background: var(--bg-secondary);
    color: var(--text-secondary);
    padding: 8px 24px;
    font-size: 13px;
    display: flex;
    justify-content: space-between;
`;

