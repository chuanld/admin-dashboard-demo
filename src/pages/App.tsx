import { useEffect } from "react";
import { initAuth } from "../features/auth/auth.init"
import { AppRoutes } from "./routes"
import AppConfigProvider from "../providers/AppConfigProvider";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import QueryProvider from "../providers/QueryClientProvider";


const App = () => {

  useEffect(() => {
    initAuth();
  }, []);
  return (
    <QueryProvider>
      <AppConfigProvider>
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored" // hoặc "light", "dark"
        />
        <AppRoutes />
      </AppConfigProvider>
    </QueryProvider>
  )
}

export default App