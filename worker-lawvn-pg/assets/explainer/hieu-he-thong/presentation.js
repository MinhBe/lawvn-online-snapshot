function box(svg, els, padding = 38) {
    const inv = svg.getScreenCTM()?.inverse();
    if (!inv)
        return;
    let l = Infinity, r = -Infinity, t = Infinity, b = -Infinity;
    for (const el of els) {
        if (el.style.display === "none")
            continue;
        try {
            const bb = el.getBBox(), m = el.getScreenCTM();
            if (!m)
                continue;
            for (const x of [bb.x, bb.x + bb.width])
                for (const y of [bb.y, bb.y + bb.height]) {
                    const p = new DOMPoint(x, y).matrixTransform(inv.multiply(m));
                    if (Number.isFinite(p.x) && Number.isFinite(p.y)) {
                        l = Math.min(l, p.x);
                        r = Math.max(r, p.x);
                        t = Math.min(t, p.y);
                        b = Math.max(b, p.y);
                    }
                }
        }
        catch { }
    }
    if (![l, r, t, b].every(Number.isFinite))
        return;
    const w = Math.max(200, r - l + padding * 2), h = Math.max(180, b - t + padding * 2);
    return { x: (l + r - w) / 2, y: (t + b - h) / 2, width: w, height: h };
}
export function createPresentation(shell, scene, go, topicLink, total) {
    let svg, topic = "", step = 0, meta, selected = "", playing = false, motionPaused = false, timer = 0, settleTimer = 0, epoch = 0, lastSemantic;
    let groups = new Map(), links = new Map(), animations = [];
    const ac = new AbortController(), signal = ac.signal, reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const clearTimer = () => { if (timer)
        window.clearTimeout(timer); timer = 0; };
    const find = (id) => groups.get(id) ?? [];
    function cancelMotion() { epoch++; window.clearTimeout(settleTimer); for (const a of animations)
        a.cancel(); animations = []; if (svg) {
        for (const p of svg.querySelectorAll("[data-final-marker]")) {
            p.setAttribute("marker-end", p.dataset.finalMarker ?? "");
            delete p.dataset.finalMarker;
        }
        for (const e of svg.querySelectorAll("[data-spot-for]"))
            e.style.display = "none";
    } }
    function bind(svgEl) {
        groups = new Map();
        links = new Map();
        for (const el of svgEl.querySelectorAll(".layer-ents > [data-id], .layer-over > [data-id]")) {
            const id = el.dataset.id;
            const a = groups.get(id) ?? [];
            a.push(el);
            groups.set(id, a);
            if (el.closest(".layer-ents")) {
                el.setAttribute("role", "img");
            }
        }
        for (const el of svgEl.querySelectorAll(".layer-links > [data-link-id], .layer-over > [data-for-link]")) {
            const id = el.dataset.linkId ?? el.dataset.forLink;
            const a = links.get(id) ?? [];
            a.push(el);
            links.set(id, a);
        }
    }
    function markVisible(el, on) { el.style.display = on ? "" : "none"; el.setAttribute("aria-hidden", on ? "false" : "true"); if (el.getAttribute("role") === "button")
        el.setAttribute("tabindex", on ? "0" : "-1"); }
    function syncPlayback() { scene.setPaused?.(motionPaused || reduced.matches); for (const a of animations)
        if (motionPaused && a.playState === "running")
            a.pause();
        else if (!motionPaused && a.playState === "paused")
            a.play(); }
    function halt() { clearTimer(); playing = false; motionPaused = true; syncPlayback(); }
    function schedule() { clearTimer(); if (!playing || !meta)
        return; if (meta.gate || step >= total()) {
        playing = false;
        return;
    } timer = window.setTimeout(() => { timer = 0; if (playing)
        go(step); }, 2350); }
    function playPause() { if (!meta)
        return; if (playing) {
        halt();
        return;
    } motionPaused = false; playing = true; syncPlayback(); if (step >= total()) {
        replay();
        return;
    } schedule(); }
    function replay() { clearTimer(); cancelMotion(); playing = true; motionPaused = false; if (step === 1 && lastSemantic && svg) {
        for (const e of find(meta?.root ?? ""))
            entrance(e, 0);
        scene.replay();
        syncPlayback();
        schedule();
    }
    else
        go(0); }
    function run(el, frames, duration, delay, easing = "cubic-bezier(.2,.72,.2,1)") { if (reduced.matches)
        return; const a = el.animate(frames, { duration, delay, easing, fill: "both" }); animations.push(a); a.finished.then(() => a.cancel()).catch(() => { }); return a; }
    function entrance(el, delay) {
        if (reduced.matches)
            return;
        const id = el.dataset.id ?? "", type = meta?.nodes.find(n => n.id === id)?.source.type ?? "block", lift = type === "device" ? 40 : type === "crowd" ? 26 : type === "ghost" || type === "zone" ? 0 : 120;
        if (el.closest(".layer-over")) {
            run(el, [{ opacity: 0 }, { opacity: 1 }], 420, delay + 400);
            return;
        }
        const parts = Array.from(el.children).filter((p) => p instanceof SVGGraphicsElement);
        if (parts.length) {
            for (const p of parts) {
                const shadow = p.getAttribute("fill") === "#6b5236" || p.classList.contains("shadow");
                if (shadow)
                    run(p, [{ opacity: 0 }, { opacity: 1 }], 680, delay);
                else
                    run(p, [{ translate: "0px " + (-lift) + "px", opacity: 0 }, { translate: "0px 0px", opacity: 1 }], 680, delay, "cubic-bezier(.18,.8,.25,1)");
            }
        }
        else
            run(el, [{ opacity: 0 }, { opacity: 1 }], 680, delay);
    }
    function drawLink(el, delay) { if (reduced.matches)
        return; if (el instanceof SVGPathElement) {
        const len = el.getTotalLength();
        if (len <= 0)
            return;
        const marker = el.getAttribute("marker-end");
        if (marker !== null) {
            el.dataset.finalMarker = marker;
            el.removeAttribute("marker-end");
        }
        const id = epoch;
        const a = run(el, [{ strokeDasharray: len + " " + len, strokeDashoffset: String(len) }, { strokeDasharray: len + " " + len, strokeDashoffset: "0" }], 560, delay);
        a?.finished.then(() => { if (id === epoch && marker !== null) {
            el.setAttribute("marker-end", marker);
            delete el.dataset.finalMarker;
        } }).catch(() => { });
    }
    else
        run(el, [{ opacity: 0 }, { opacity: 1 }], 300, delay + 400); }
    function tight(el) { if (!svg || el.style.display === "none")
        return; try {
        const b = el.getBBox(), m = svg.getScreenCTM()?.inverse().multiply(el.getScreenCTM());
        if (!m || !b.width || !b.height)
            return;
        const ps = [new DOMPoint(b.x, b.y), new DOMPoint(b.x + b.width, b.y), new DOMPoint(b.x, b.y + b.height), new DOMPoint(b.x + b.width, b.y + b.height)].map(p => p.matrixTransform(m)), xs = ps.map(p => p.x), ys = ps.map(p => p.y);
        return { x: Math.min(...xs), y: Math.min(...ys), width: Math.max(...xs) - Math.min(...xs), height: Math.max(...ys) - Math.min(...ys) };
    }
    catch {
        return;
    } }
    function placeLinkLabels(present) { const occupied = present.map(tight).filter((b) => !!b); const hits = (a, b) => a.x < b.x + b.width + 5 && a.x + a.width + 5 > b.x && a.y < b.y + b.height + 5 && a.y + a.height + 5 > b.y; for (const els of links.values()) {
        const path = els.find(e => e instanceof SVGPathElement);
        if (!path || path.style.display === "none")
            continue;
        for (const label of els.filter(e => e.hasAttribute("data-for-link"))) {
            if (label.style.display === "none")
                continue;
            if (label.dataset.sourceTransform === undefined)
                label.dataset.sourceTransform = label.getAttribute("transform") ?? "";
            label.setAttribute("transform", label.dataset.sourceTransform);
            const b = tight(label), len = path.getTotalLength();
            if (!b || len <= 0)
                continue;
            let best;
            for (const t of [.5, .33, .67, .22, .78]) {
                const a = path.getPointAtLength(len * t), q = path.getPointAtLength(Math.min(len, len * t + 2)), dx = q.x - a.x, dy = q.y - a.y, n = Math.hypot(dx, dy) || 1;
                for (const off of [-16, 16, -27, 27, -39, 39]) {
                    const rect = { x: a.x - dy / n * off - b.width / 2, y: a.y + dx / n * off - b.height / 2, width: b.width, height: b.height };
                    if (!occupied.some(o => hits(rect, o))) {
                        best = rect;
                        break;
                    }
                }
                if (best)
                    break;
            }
            if (best) {
                label.setAttribute("transform", "translate(" + (best.x - b.x) + " " + (best.y - b.y) + ") " + label.dataset.sourceTransform);
                occupied.push(best);
            }
            else
                markVisible(label, false);
        }
    } }
    function apply(vector, semantic) {
        const s = semantic, m = s.presentation;
        if (!m || !m.topic || !Array.isArray(m.visible))
            throw Error("Invalid presentation state");
        const same = topic === m.topic && !!svg?.isConnected, prev = step, old = new Set(same ? meta?.visible ?? [] : []), oldEdges = new Set(same ? meta?.edges.map(e => e.id) ?? [] : []);
        clearTimer();
        cancelMotion();
        if (!same) {
            topic = m.topic;
            selected = "";
            playing = false;
            motionPaused = false;
            scene.set(vector, { entities: {}, links: {}, flows: [] });
            svg = shell.canvas.querySelector("svg.stage-svg") ?? undefined;
            if (!svg)
                throw Error("No original vector mounted");
            bind(svg);
        }
        meta = m;
        step = m.step;
        lastSemantic = s;
        const visible = new Set(m.visible), edgeIds = new Set(m.edges.map(e => e.id));
        if (m.mode === "characteristics" && !visible.has(m.root))
            throw Error("Root missing");
        for (const [id, els] of groups) {
            const on = visible.has(id);
            for (const el of els) {
                markVisible(el, on);
                if (on) {
                    const n = m.nodes.find(n => n.id === id);
                    if (el.getAttribute("role") === "img")
                        el.setAttribute("aria-label", n?.label ?? id);
                    for (const state of el.querySelectorAll("[data-state-for]")) {
                        const val = m.states[id] ?? "Illustration";
                        state.style.display = val === "Illustration" ? "none" : "";
                        const t = state.querySelector("text");
                        if (t)
                            t.textContent = m.displayStates?.[id] ?? val;
                    }
                }
            }
        }
        const active = m.activeGroup ?? m.added.at(-1) ?? m.root;
        for (const [id, els] of links) {
            const e = m.edges.find(e => e.id === id), on = edgeIds.has(id) && !!e && visible.has(e.from) && visible.has(e.to);
            for (const el of els)
                markVisible(el, on && (!el.hasAttribute("data-for-link") || e.from === active || e.to === active));
        }
        for (const z of svg.querySelectorAll("[data-zone-members]")) {
            const members = (z.dataset.zoneMembers ?? "").split(" ");
            markVisible(z, members.filter(id => visible.has(id)).length >= 2);
        }
        const present = [...groups.entries()].filter(([id]) => visible.has(id)).flatMap(([, els]) => els);
        placeLinkLabels(present);
        const full = box(svg, [...present, ...[...links.values()].flat().filter(e => e.hasAttribute("data-for-link"))], 35);
        let focus = full;
        if (full && shell.canvas.clientWidth < 600 && Math.min(shell.canvas.clientWidth / full.width, shell.canvas.clientHeight / full.height) < .7) {
            const near = m.edges.filter(e => e.from === active || e.to === active).map(e => e.from === active ? e.to : e.from);
            const ids = [...new Set([active, ...near.slice(0, 1), ...(m.mode === "characteristics" ? [m.root] : [])])];
            focus = box(svg, ids.flatMap(find), 30) ?? full;
        }
        if (focus)
            scene.frameVisible?.(focus, same && m.step !== prev, full);
        scene.updateTraffic?.({ ...s, flows: [] });
        motionPaused = false;
        const newNodes = m.visible.filter(id => !old.has(id)), newLinks = m.edges.filter(e => !oldEdges.has(e.id));
        let delay = 0;
        if (!reduced.matches && (!same || m.step > prev)) {
            newNodes.forEach((id, i) => find(id).forEach(el => entrance(el, i * 130)));
            delay = newNodes.length ? 550 + (newNodes.length - 1) * 130 : 0;
            for (const e of newLinks)
                for (const el of links.get(e.id) ?? [])
                    if (el.style.display !== "none")
                        drawLink(el, delay);
            delay += newLinks.length ? 590 : 150;
        }
        const token = epoch, settle = () => { if (token !== epoch || !svg)
            return; scene.updateTraffic?.(s); syncPlayback(); const spot = Array.from(svg.querySelectorAll("[data-spot-for]")).find(e => e.dataset.spotFor === active); if (spot && !reduced.matches) {
            spot.style.display = "";
            window.setTimeout(() => { if (token === epoch)
                spot.style.display = "none"; }, 1550);
        } };
        if (delay)
            settleTimer = window.setTimeout(settle, delay);
        else
            settle();
        svg.dataset.presentationTopic = topic;
        svg.dataset.presentationStep = String(step);
        svg.dataset.presentationMode = m.mode;
        svg.dataset.rootId = m.root;
        svg.dataset.activeGroup = active;
        syncPlayback();
        schedule();
    }
    function destroy() { clearTimer(); cancelMotion(); ac.abort(); meta = undefined; svg = undefined; lastSemantic = undefined; }
    return { apply, playPause, replay, halt, destroy };
}
