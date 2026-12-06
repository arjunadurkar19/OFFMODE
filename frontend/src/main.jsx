import React from "react";
import { createRoot } from "react-dom/client";
const pages = import.meta.glob("./*.jsx");
const name = location.pathname.split("/").pop().replace(".html", "") || "index";
const load = pages["./" + name + ".jsx"] || pages["./index.jsx"];
load().then(({ default: Page }) =>
  createRoot(document.getElementById("root")).render(<Page />),
);
