import { bootDocument } from "./app.js";
if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bootDocument, { once: true });
    }
    else {
        bootDocument();
    }
}
