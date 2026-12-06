import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { legacyTarget, readBrowserRoute } from './utils/routes';

const legacy = legacyTarget(window.location.hash);
if (legacy) window.history.replaceState(null, '', legacy);
const initialRoute = readBrowserRoute();
const root = document.getElementById('root')!;
const app = <StrictMode><App initialRoute={initialRoute} /></StrictMode>;
const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
if (!legacy && !window.location.search && root.dataset.route === pathname) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
