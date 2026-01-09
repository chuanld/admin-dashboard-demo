import { useEffect } from "react";
import { initAuth } from "../features/auth/auth.init"
import { AppRoutes } from "./routes"
import AppConfigProvider from "../providers/AppConfigProvider";


const App = () => {

    useEffect(() => {
        initAuth();
      }, []);
  return (
      <AppConfigProvider>
        <AppRoutes/>
      </AppConfigProvider>
  )
}

export default App