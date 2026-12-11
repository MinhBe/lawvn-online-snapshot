import { h, icon, renderRich, svgNS } from "./dom.js";
import { planTraffic, TRAFFIC_COLORS } from "./traffic.js";
function viewBox(svg) {
    const { x, y, width, height } = svg.viewBox.baseVal;
    if (width > 0 && height > 0 && [x, y, width, height].every(Number.isFinite)) {
        return { x, y, width, height };
    }
}
function restoreSolidStroke(path, length) {
    if (!path.classList.contains("link--solid") || path.classList.contains("link--off"))
        return;
    // The captures retain draw-in tweens as two full-length intervals and an offset.
    const pair = path.style.strokeDasharray.trim().split(/[,\s]+/).map(parseFloat);
    const offset = parseFloat(path.style.strokeDashoffset);
    if (pair.length === 2 && pair.every(value => Math.abs(value - length) < 0.5) &&
        offset > 0 && offset <= length + 0.5) {
        path.style.removeProperty("stroke-dasharray");
        path.style.removeProperty("stroke-dashoffset");
    }
}
function pointOn(route, progress) {
    return route.path.getPointAtLength(route.length * progress).matrixTransform(route.toLayer);
}
function travelTime(route) {
    return Math.min(1800, Math.max(650, route.length * 6));
}
function isVisible(path) {
    // Keep hidden paths out of the particle loop, including group-level hiding.
    for (let node = path; node && !(node instanceof SVGSVGElement); node = node.parentElement) {
        const style = getComputedStyle(node);
        if (style.opacity === "0" || style.visibility === "hidden" || style.visibility === "collapse" ||
            style.display === "none")
            return false;
    }
    return true;
}
function findPacketRoute(routes, origin) {
    let nearest;
    let distance = 18; // Captured artwork must be near its route in layer units.
    for (const route of routes) {
        const segments = Math.max(1, Math.ceil(route.length / 8));
        for (let i = 0; i <= segments; i++) {
            const point = pointOn(route, i / segments);
            const candidate = Math.hypot(point.x - origin.x, point.y - origin.y);
            if (candidate < distance) {
                nearest = route;
                distance = candidate;
            }
        }
    }
    return nearest?.active ? nearest : undefined;
}
function capturedPackets(layer, fromScreen, routes) {
    return Array.from(layer.children).flatMap((node, index) => {
        if (!(node instanceof SVGGraphicsElement))
            return [];
        const screen = node.getScreenCTM();
        const bounds = node.getBBox();
        const origin = screen && new DOMPoint(bounds.x + bounds.width / 2, bounds.y + bounds.height / 2)
            .matrixTransform(fromScreen.multiply(screen));
        const route = origin && findPacketRoute(routes, origin);
        if (!origin || !route) {
            node.style.display = "none";
            return [];
        }
        const kind = `${node.getAttribute("class") ?? ""} ${node.dataset.type ?? ""} ${node.dataset.kind ?? ""}`;
        const outbound = /\b(request|req)\b/i.test(kind);
        const returning = /\b(response|res|reply|return)\b/i.test(kind);
        const reverse = returning || (!outbound && route.path.matches('[marker-start]:not([marker-start=""])') &&
            !route.path.matches('[marker-end]:not([marker-end=""])'));
        const glyph = document.createElementNS(svgNS, "g");
        node.before(glyph);
        glyph.append(node);
        const duration = travelTime(route);
        return [{ glyph, route, origin, reverse, delay: index * 120, duration, period: duration + 380 }];
    });
}
function fallbackPacket(layer, route, reverse, delay, duration, period) {
    // No packet artwork was present in the sampled frames. Shape as well as color
    // distinguishes outbound requests from returning responses.
    const glyph = document.createElementNS(svgNS, "g");
    glyph.setAttribute("class", `packet packet--${reverse ? "response" : "request"}`);
    const shape = document.createElementNS(svgNS, reverse ? "rect" : "circle");
    const attributes = reverse
        ? { x: "-3", y: "-3", width: "6", height: "6", rx: "1", fill: "#e89b38" }
        : { r: "3.5", fill: "#4ca5ee" };
    for (const [key, value] of Object.entries(attributes))
        shape.setAttribute(key, value);
    glyph.append(shape);
    layer.append(glyph);
    return { glyph, route, reverse, delay, duration, period, origin: new DOMPoint() };
}
function makePackets(svg) {
    const layer = svg.querySelector(".layer-packets");
    const fromScreen = layer?.getScreenCTM()?.inverse();
    const routes = [];
    for (const path of Array.from(svg.querySelectorAll(".layer-links path.link[d]"))) {
        const length = path.getTotalLength();
        if (!Number.isFinite(length) || length <= 0)
            continue;
        restoreSolidStroke(path, length);
        const screen = path.getScreenCTM();
        if (screen && fromScreen) {
            routes.push({ path, length, toLayer: fromScreen.multiply(screen),
                active: !path.classList.contains("link--off") && isVisible(path) });
        }
    }
    if (!layer || !fromScreen)
        return [];
    layer.setAttribute("aria-hidden", "true");
    if (layer.childElementCount)
        return capturedPackets(layer, fromScreen, routes);
    return routes.filter(route => route.active).flatMap((route, index) => {
        const start = Boolean(route.path.getAttribute("marker-start"));
        const end = Boolean(route.path.getAttribute("marker-end"));
        const duration = travelTime(route);
        const delay = index * 140;
        if (start !== end)
            return [fallbackPacket(layer, route, start, delay, duration, duration + 380)];
        const period = duration * 2 + 500;
        return [fallbackPacket(layer, route, false, delay, duration, period),
            fallbackPacket(layer, route, true, delay + duration + 120, duration, period)];
    });
}
function semanticPackets(svg, semantic) {
    const layer = svg.querySelector(".layer-packets"), fromScreen = layer?.getScreenCTM()?.inverse();
    if (!layer || !fromScreen)
        return [];
    layer.replaceChildren();
    layer.setAttribute("aria-hidden", "true");
    const routes = new Map();
    for (const path of svg.querySelectorAll(".layer-links path[data-link-id]")) {
        const id = path.getAttribute("data-link-id");
        if (!id)
            continue;
        let length = 0;
        try {
            length = path.getTotalLength();
        }
        catch {
            continue;
        }
        const screen = path.getScreenCTM();
        if (!screen || !Number.isFinite(length) || length <= 0)
            continue;
        restoreSolidStroke(path, length);
        routes.set(id, { path, length, toLayer: fromScreen.multiply(screen), active: !path.classList.contains("link--off") && isVisible(path) });
    }
    const out = [];
    for (const track of planTraffic(semantic).tracks) {
        const legs = track.legs.flatMap(x => { const route = routes.get(x.linkId); return route && route.active ? [{ route, reverse: x.reverse, duration: Math.max(80, travelTime(route) / track.speed) }] : []; });
        if (!legs.length)
            continue;
        if (track.holdMs > 0) {
            const end = legs[legs.length - 1];
            legs.push({ ...end, duration: track.holdMs, hold: true });
        }
        if (track.bounce) {
            const reverse = legs.filter(x => !x.hold).slice().reverse().map(x => ({ ...x, reverse: !x.reverse }));
            legs.push(...reverse);
        }
        const duration = legs.reduce((n, x) => n + x.duration, 0), interval = 1000 / Math.max(.025, track.rate), count = Math.max(1, Math.min(24, Math.ceil(duration / interval)));
        const period = Math.max(interval * count, duration + 10);
        for (let j = 0; j < count && out.length < 512; j++) {
            const glyph = document.createElementNS(svgNS, "g");
            glyph.setAttribute("class", "packet packet--" + track.kind);
            glyph.dataset.kind = track.kind;
            const shape = document.createElementNS(svgNS, track.kind === "write" || track.kind === "heavy" || track.kind === "msg" ? "rect" : "circle");
            const color = TRAFFIC_COLORS[track.kind] ?? TRAFFIC_COLORS.req;
            const attributes = shape.tagName === "rect" ? { x: "-3.5", y: "-3.5", width: "7", height: "7", rx: "1", fill: color } : { r: track.kind === "heavy" ? "4.5" : "3.5", fill: color };
            for (const [key, value] of Object.entries(attributes))
                shape.setAttribute(key, value);
            glyph.append(shape);
            layer.append(glyph);
            out.push({ glyph, route: legs[0].route, origin: new DOMPoint(), reverse: legs[0].reverse, delay: track.phase * interval + j * interval, duration, period, legs });
        }
    }
    return out;
}
export function createScene(host, tools, stage, icons, hooks) {
    const listeners = new AbortController();
    const { signal } = listeners;
    const doc = stage.ownerDocument;
    let svg;
    let base;
    let zoom = 1;
    let panX = 0;
    let panY = 0;
    let drag;
    let packets = [];
    let packetsReady = false;
    let semanticSource;
    let paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let elapsed = 0;
    let previousTime;
    let frame;
    let requestingFullscreen = false;
    let targetBase, manual = false, cameraFrame = 0, pauseLabel;
    const touches = new Map();
    let pinch;
    function tool(id, classes, title, action, text) {
        const button = h("button", classes);
        button.type = "button";
        button.id = id;
        button.title = title;
        button.append(icon(icons, id));
        if (text)
            button.append(h("span", "", text));
        button.addEventListener("click", action, { signal });
        return button;
    }
    const fitButton = tool("fit", "tool tool--fit", "Back to the whole diagram (0)", fit, "Fit");
    const replayButton = tool("replay", "tool", "Phát lại chủ đề (R)", () => hooks ? hooks.replay() : replay(), "Phát lại");
    const pauseButton = tool("pause", "tool", "Play/Pause (Space)", () => hooks ? hooks.playPause() : togglePause());
    const expandButton = tool("expand", "tool tool--expand", "Full screen", toggleFullscreen);
    const minus = tool("zoom-out", "tool", "Thu nhỏ", () => zoomBy(1 / 1.25), "−"), plus = tool("zoom-in", "tool", "Phóng to", () => zoomBy(1.25), "+");
    minus.setAttribute("aria-label", "Thu nhỏ");
    plus.setAttribute("aria-label", "Phóng to");
    tools.replaceChildren();
    tools.hidden = true;
    function applyCamera() {
        const fitted = !manual && zoom === 1 && panX === 0 && panY === 0;
        if (fitted && doc.activeElement === fitButton)
            replayButton.focus({ preventScroll: true });
        fitButton.hidden = fitted;
        fitButton.style.display = fitted ? "none" : "";
        if (!svg || !base)
            return;
        const w = svg.clientWidth || host.clientWidth;
        const h = svg.clientHeight || host.clientHeight;
        const aspect = w > 0 && h > 0 ? w / h : base.width / base.height;
        const width = Math.max(base.width, base.height * aspect) / zoom;
        const height = Math.max(base.height, base.width / aspect) / zoom;
        const x = base.x + base.width / 2 + panX - width / 2;
        const y = base.y + base.height / 2 + panY - height / 2;
        const value = `${x} ${y} ${width} ${height}`;
        if (svg.getAttribute("viewBox") !== value)
            svg.setAttribute("viewBox", value);
        const fade = svg.querySelector("#grid-fade"), cx = x + width / 2, cy = y + height / 2;
        if (fade) {
            fade.setAttribute("cx", String(cx));
            fade.setAttribute("cy", String(cy));
            fade.setAttribute("r", String(Math.max(width * .56, height * .56 / .6)));
            fade.setAttribute("gradientTransform", "translate(" + cx + " " + cy + ") scale(1 .6) translate(" + (-cx) + " " + (-cy) + ")");
        }
    }
    function cancelCamera() { if (cameraFrame)
        cancelAnimationFrame(cameraFrame); cameraFrame = 0; }
    function frameVisible(next, animate, overview) {
        if (![next.x, next.y, next.width, next.height].every(Number.isFinite) || next.width <= 0 || next.height <= 0)
            return;
        targetBase = { ...(overview ?? next) };
        manual = false;
        zoom = 1;
        panX = panY = 0;
        cancelCamera();
        if (!base || !animate || matchMedia("(prefers-reduced-motion: reduce)").matches) {
            base = { ...next };
            applyCamera();
            return;
        }
        const from = { ...base }, start = performance.now();
        const tick = (now) => { const t = Math.min(1, (now - start) / 820), e = 1 - Math.pow(1 - t, 3); base = { x: from.x + (next.x - from.x) * e, y: from.y + (next.y - from.y) * e, width: from.width + (next.width - from.width) * e, height: from.height + (next.height - from.height) * e }; applyCamera(); cameraFrame = t < 1 ? requestAnimationFrame(tick) : 0; };
        cameraFrame = requestAnimationFrame(tick);
    }
    function zoomBy(factor) { if (!base)
        return; cancelCamera(); manual = true; zoom = Math.max(.5, Math.min(4, zoom * factor)); applyCamera(); }
    function focusEntity(b) { if (!base)
        return; cancelCamera(); manual = true; zoom = Math.max(1, Math.min(4, Math.min(base.width / b.width, base.height / b.height))); panX = b.x + b.width / 2 - (base.x + base.width / 2); panY = b.y + b.height / 2 - (base.y + base.height / 2); applyCamera(); }
    function fit() {
        endDrag();
        cancelCamera();
        manual = false;
        if (targetBase)
            base = { ...targetBase };
        zoom = 1;
        panX = panY = 0;
        applyCamera();
    }
    function inverseCamera() {
        return svg?.getScreenCTM()?.inverse();
    }
    function wheel(event) {
        if (!base || event.deltaY === 0 || event.ctrlKey || event.metaKey)
            return;
        const inverse = inverseCamera();
        if (!inverse)
            return;
        const anchor = new DOMPoint(event.clientX, event.clientY).matrixTransform(inverse);
        if (!Number.isFinite(anchor.x) || !Number.isFinite(anchor.y))
            return;
        event.preventDefault();
        cancelCamera();
        manual = true;
        const units = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? host.clientHeight || 500 : 1;
        const next = Math.max(0.5, Math.min(4, zoom * Math.exp(-event.deltaY * units * 0.0015)));
        if (next === zoom)
            return;
        const ratio = zoom / next;
        panX += (anchor.x - (base.x + base.width / 2 + panX)) * (1 - ratio);
        panY += (anchor.y - (base.y + base.height / 2 + panY)) * (1 - ratio);
        zoom = next;
        applyCamera();
    }
    function startDrag(event) {
        if (!svg || !base || drag || !event.isPrimary || event.button !== 0 ||
            !(event.target instanceof Node) || !svg.contains(event.target))
            return;
        host.setPointerCapture(event.pointerId);
        drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
        svg.style.cursor = "grabbing";
    }
    function moveDrag(event) {
        if (drag?.id !== event.pointerId)
            return;
        const inverse = inverseCamera();
        if (!inverse)
            return;
        const delta = new DOMPoint(event.clientX - drag.x, event.clientY - drag.y, 0, 0).matrixTransform(inverse);
        if (!Number.isFinite(delta.x) || !Number.isFinite(delta.y))
            return;
        cancelCamera();
        manual = true;
        panX -= delta.x;
        panY -= delta.y;
        drag.x = event.clientX;
        drag.y = event.clientY;
        applyCamera();
    }
    function endDrag(event) {
        if (!drag || (event && event.pointerId !== drag.id))
            return;
        const { id } = drag;
        drag = undefined;
        if (host.hasPointerCapture(id))
            host.releasePointerCapture(id);
        if (svg)
            svg.style.cursor = "grab";
    }
    function paintPackets(reset = false) {
        for (const { glyph, route, origin, reverse, delay, duration, period, legs } of packets) {
            const local = elapsed >= delay ? (elapsed - delay) % period : -1;
            const visible = local >= 0 && local <= duration;
            glyph.style.display = visible ? "" : "none";
            if (!visible && !reset)
                continue;
            const progress = visible ? local / duration : 0;
            let point = pointOn(route, reverse ? 1 - progress : progress);
            if (legs?.length) {
                let t = Math.max(0, local);
                for (const leg of legs) {
                    if (t <= leg.duration || leg === legs[legs.length - 1]) {
                        const p = leg.hold ? 1 : Math.max(0, Math.min(1, t / Math.max(1, leg.duration)));
                        point = pointOn(leg.route, leg.reverse ? 1 - p : p);
                        break;
                    }
                    t -= leg.duration;
                }
            }
            glyph.setAttribute("transform", `translate(${point.x - origin.x} ${point.y - origin.y})`);
        }
    }
    function tick(now) {
        frame = undefined;
        if (previousTime !== undefined)
            elapsed += now - previousTime;
        previousTime = now;
        paintPackets();
        startTraffic();
    }
    function stopTraffic() {
        if (frame !== undefined)
            cancelAnimationFrame(frame);
        frame = previousTime = undefined;
    }
    function startTraffic() {
        if (!signal.aborted && !paused && packets.length && frame === undefined)
            frame = requestAnimationFrame(tick);
    }
    function replay() {
        stopTraffic();
        elapsed = 0;
        svg?.setCurrentTime(0);
        paintPackets(true);
        startTraffic();
    }
    function updatePauseButton() {
        const label = pauseLabel ?? (paused ? "Resume" : "Pause");
        // Use the captured pause icon; the alternate action uses a simple play glyph.
        const play = paused ? document.createElementNS(svgNS, "svg") : undefined;
        if (play) {
            play.setAttribute("class", "i");
            play.setAttribute("width", "15");
            play.setAttribute("height", "15");
            play.setAttribute("viewBox", "0 0 24 24");
            play.setAttribute("aria-hidden", "true");
            const triangle = document.createElementNS(svgNS, "path");
            triangle.setAttribute("d", "M8 5v14l11-7z");
            triangle.setAttribute("fill", "currentColor");
            play.append(triangle);
        }
        pauseButton.replaceChildren(play ?? icon(icons, "pause"), h("span", "", label));
        pauseButton.title = `${label} traffic (Space)`;
    }
    function togglePause() { setPaused(!paused); }
    function setPaused(value, label) {
        if (signal.aborted)
            return;
        paused = value;
        pauseLabel = label;
        if (paused) {
            stopTraffic();
            svg?.pauseAnimations();
        }
        else {
            svg?.unpauseAnimations();
            startTraffic();
        }
        updatePauseButton();
    }
    function updateFullscreenButton() {
        const full = doc.fullscreenElement === stage;
        expandButton.title = full ? "Exit full screen" : "Full screen";
        expandButton.setAttribute("aria-label", full ? "Exit full screen" : "Show the diagram full screen");
        expandButton.disabled = !full && (!doc.fullscreenEnabled || !stage.requestFullscreen);
    }
    async function changeFullscreen() {
        if (signal.aborted || requestingFullscreen || expandButton.disabled)
            return;
        requestingFullscreen = true;
        try {
            if (doc.fullscreenElement === stage)
                await doc.exitFullscreen();
            else
                await stage.requestFullscreen();
            if (signal.aborted && doc.fullscreenElement === stage)
                await doc.exitFullscreen();
        }
        catch {
            if (!signal.aborted) {
                expandButton.title = "Full screen unavailable";
                expandButton.setAttribute("aria-label", "Full screen unavailable");
            }
        }
        finally {
            requestingFullscreen = false;
        }
    }
    function toggleFullscreen() {
        void changeFullscreen();
    }
    function prepareTraffic() {
        // Geometry matrices are only useful once the SVG has a rendered viewport.
        if (packetsReady || !svg?.isConnected || !(svg.clientWidth || host.clientWidth) ||
            !(svg.clientHeight || host.clientHeight))
            return;
        packets = semanticSource ? semanticPackets(svg, semanticSource) : makePackets(svg);
        packetsReady = true;
        replay();
    }
    function set(scene, semantic) {
        semanticSource = semantic;
        if (signal.aborted)
            return;
        endDrag();
        stopTraffic();
        if (svg)
            size.unobserve(svg);
        packets = [];
        packetsReady = false;
        elapsed = 0;
        const node = renderRich(scene);
        svg = node instanceof SVGSVGElement ? node : undefined;
        host.replaceChildren(...(svg ? [svg] : []));
        base = svg && viewBox(svg);
        targetBase = base ? { ...base } : undefined;
        manual = false;
        fit();
        if (svg) {
            svg.style.touchAction = "none";
            svg.style.userSelect = "none";
            svg.style.cursor = "grab";
            if (paused)
                svg.pauseAnimations();
            size.observe(svg);
            prepareTraffic();
        }
    }
    function updateTraffic(semantic) { semanticSource = semantic; stopTraffic(); packets = []; packetsReady = false; prepareTraffic(); }
    function startPointer(e) { if (e.pointerType !== "touch") {
        startDrag(e);
        return;
    } if (!svg || !base)
        return; touches.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (touches.size === 1) {
        startDrag(e);
        return;
    } if (touches.size === 2) {
        endDrag();
        host.setPointerCapture(e.pointerId);
        const [a, b] = [...touches.values()], mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, inv = inverseCamera();
        if (!inv)
            return;
        cancelCamera();
        manual = true;
        pinch = { distance: Math.max(1, Math.hypot(b.x - a.x, b.y - a.y)), zoom, anchor: new DOMPoint(mid.x, mid.y).matrixTransform(inv), mid };
    } }
    function movePointer(e) { if (e.pointerType !== "touch") {
        moveDrag(e);
        return;
    } if (!touches.has(e.pointerId))
        return; touches.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (pinch && touches.size === 2 && base) {
        const [a, b] = [...touches.values()], mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
        zoom = Math.max(.5, Math.min(4, pinch.zoom * Math.hypot(a.x - b.x, a.y - b.y) / pinch.distance));
        applyCamera();
        const inv = inverseCamera();
        if (inv) {
            const cur = new DOMPoint(mid.x, mid.y).matrixTransform(inv);
            panX += pinch.anchor.x - cur.x;
            panY += pinch.anchor.y - cur.y;
            applyCamera();
        }
        return;
    } moveDrag(e); }
    function endPointer(e) { if (e.pointerType === "touch") {
        touches.delete(e.pointerId);
        pinch = undefined;
    } endDrag(e); }
    const size = new ResizeObserver(() => {
        applyCamera();
        prepareTraffic();
    });
    size.observe(host);
    host.addEventListener("wheel", wheel, { signal, passive: false });
    host.addEventListener("pointerdown", startPointer, { signal });
    host.addEventListener("pointermove", movePointer, { signal });
    let tapAt = 0, tapX = 0, tapY = 0, tapStart;
    host.addEventListener("pointerdown", e => { if (e.pointerType === "touch" && e.isPrimary)
        tapStart = { x: e.clientX, y: e.clientY };
    else
        tapStart = undefined; }, { signal });
    host.addEventListener("pointerup", e => { if (e.pointerType === "touch" && e.isPrimary && tapStart && Math.hypot(e.clientX - tapStart.x, e.clientY - tapStart.y) < 9) {
        const now = performance.now();
        if (now - tapAt < 320 && Math.hypot(e.clientX - tapX, e.clientY - tapY) < 28) {
            fit();
            tapAt = 0;
        }
        else {
            tapAt = now;
            tapX = e.clientX;
            tapY = e.clientY;
        }
    } tapStart = undefined; endPointer(e); }, { signal });
    host.addEventListener("dblclick", () => fit(), { signal });
    host.addEventListener("pointercancel", endPointer, { signal });
    host.addEventListener("lostpointercapture", endDrag, { signal });
    doc.addEventListener("fullscreenchange", updateFullscreenButton, { signal });
    applyCamera();
    updatePauseButton();
    updateFullscreenButton();
    function destroy() {
        if (signal.aborted)
            return;
        listeners.abort();
        cancelCamera();
        touches.clear();
        size.disconnect();
        endDrag();
        stopTraffic();
        packets = [];
        svg?.remove();
        svg = base = undefined;
        for (const button of [fitButton, minus, plus, replayButton, pauseButton, expandButton])
            button.remove();
        if (!requestingFullscreen && doc.fullscreenElement === stage)
            void doc.exitFullscreen().catch(() => { });
    }
    return { set, replay, fit, togglePause, toggleFullscreen, destroy, frameVisible, focusEntity, setPaused, updateTraffic };
}
