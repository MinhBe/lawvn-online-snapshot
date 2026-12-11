export function h(tag, cls = "", text) { const el = document.createElement(tag); if (cls)
    el.className = cls; if (text !== undefined)
    el.textContent = text; return el; }
export const svgNS = "http://www.w3.org/2000/svg";
const htmlTags = new Set("details summary div span p b strong i em code pre ul ol li kbd br h2 h3 h4 small sup sub a figure figcaption table thead tbody tr td th".split(" "));
const svgTags = new Set("svg g defs linearGradient radialGradient stop pattern mask clipPath filter feGaussianBlur feOffset feMerge feMergeNode feDropShadow rect path circle ellipse line polyline polygon text tspan use marker title desc symbol animate animateMotion mpath animateTransform".split(" "));
export function renderRich(n) {
    if (typeof n === "string")
        return document.createTextNode(n);
    if (n.svg ? !svgTags.has(n.tag) : !htmlTags.has(n.tag.toLowerCase()))
        return document.createDocumentFragment();
    const e = n.svg ? document.createElementNS(svgNS, n.tag) : document.createElement(n.tag.toLowerCase());
    for (const [k, v] of Object.entries(n.a)) {
        if (/^on/i.test(k) || k === "src" || k === "srcdoc" || k === "xmlns" || k === "contenteditable")
            continue;
        if (k === "href" || k === "xlink:href") {
            if (n.svg && !v.startsWith("#"))
                continue;
            if (!n.svg && !v.startsWith("#/"))
                continue;
        }
        if (k === "style" && /(url\(\s*["']?(?!#)|expression\(|@import)/i.test(v))
            continue;
        if (/url\(\s*["']?(https?:|\/\/|data:|javascript:)/i.test(v))
            continue;
        try {
            e.setAttribute(k, v);
        }
        catch { }
    }
    for (const c of n.c)
        e.appendChild(renderRich(c));
    return e;
}
export function icon(icons, key) { return icons[key] ? renderRich(icons[key]) : document.createTextNode(""); }
export function button(cls, label, action) { const b = h("button", cls, label); b.type = "button"; b.addEventListener("click", action); return b; }
export function clean(el) { el.replaceChildren(); }
