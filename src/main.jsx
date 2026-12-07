import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import CanonicalUrl from "./CanonicalUrl";


const root = document.getElementById("root");
const isPrerenderedHome = root.dataset.prerendered === "home" && location.pathname === "/";
const renderApp = (Home) => (
  <React.StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
          <CanonicalUrl />
      <App PrerenderedHome={Home} />
    </BrowserRouter>
  </React.StrictMode>
);

if (isPrerenderedHome) {
  import("./Pages/HomePages/Homepage").then(({ default: Home }) => {
    ReactDOM.hydrateRoot(root, renderApp(Home));
  });
} else {
  ReactDOM.createRoot(root).render(renderApp());
}
