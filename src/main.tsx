import "./index.css";
import App from "./App.tsx";
import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import store from "./redux/store/index.store.ts";
import { Provider } from "react-redux";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>
);
