import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "../src/App.jsx";
import Home from "../src/Pages/HomePages/Homepage.jsx";

export function renderHomepage() {
  return renderToString(
    <StaticRouter location="/">
      <App PrerenderedHome={Home} />
    </StaticRouter>
  );
}
