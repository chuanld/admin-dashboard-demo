// src/providers/AppConfigProvider.tsx

import {  useEffect, type ReactNode } from "react";
import { useSnapshot } from "valtio";
import { configStore } from "../store/configStore";

interface AppConfigProviderProps {
  children: ReactNode;
}

const AppConfigProvider = ({ children }: AppConfigProviderProps) => {
  const snap = useSnapshot(configStore);

  useEffect(() => {
    // 1. apply theme
    document.documentElement.setAttribute("data-theme", snap.app.theme);

    // 2. apply landuage
    document.documentElement.setAttribute("lang", snap.app.language);

    // 3. apply font size
    document.documentElement.style.fontSize = `${snap.app.baseFontSize}px`;
  }, [
    snap.app.theme,
    snap.app.language,
    snap.app.baseFontSize,
    // thêm các field khác khi cần
  ]);

  return <>{children}</>;
};

export default AppConfigProvider;