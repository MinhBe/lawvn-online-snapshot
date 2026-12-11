import { createPresentation } from "./presentation.js";
import { mountShell } from "./shell.js";
import { createScene } from "./scene.js";
import { renderLesson } from "./lesson-ui.js";
import { createSceneProvider, fetchCatalog } from "./pack-runtime.js";
const storagePrefix = "lawvn:interactive-vector:v1:";
const storageKey = (key) => storagePrefix + (key === "theme" ? "" : (location.hash.includes("#/char-") || new URLSearchParams(location.search).get("view") === "characteristics" ? "characteristics:" : "execution:")) + key;
function readStorage(key) {
    try {
        return window.localStorage.getItem(storageKey(key));
    }
    catch {
        return null;
    }
}
function writeStorage(key, value) {
    try {
        window.localStorage.setItem(storageKey(key), value);
    }
    catch {
        // The course still works with blocked storage or a full quota.
    }
}
function clampIndex(index, lesson) {
    return Number.isNaN(index) ? 0 : Math.min(lesson.steps.length - 1, Math.max(0, Math.trunc(index)));
}
function hashFor({ lesson, index }) {
    return `#/${encodeURIComponent(lesson.id)}/${index + 1}`;
}
function parseHash(hash) {
    const match = /^#\/([^/]+)(?:\/([^/]*))?\/?$/.exec(hash);
    if (!match)
        return undefined;
    const [, id, step = ""] = match;
    try {
        return { id: decodeURIComponent(id), index: /^-?\d+$/.test(step) ? Number(step) - 1 : 0 };
    }
    catch {
        return undefined;
    }
}
function playableLesson(lesson) {
    const last = lesson.steps.at(-1);
    if (!last || (!last.nextDisabled && last.nextLabel))
        return lesson;
    return {
        ...lesson,
        steps: [...lesson.steps.slice(0, -1), { ...last, nextDisabled: false, nextLabel: last.nextLabel || "Kết thúc" }],
    };
}
function orderedLessons(data) {
    const remaining = new Map(data.lessons.filter((lesson) => lesson.steps.length > 0)
        .map((lesson) => [lesson.id, lesson]));
    const ordered = [];
    for (const module of data.modules) {
        for (const { id } of module.lessons) {
            const lesson = remaining.get(id);
            if (!lesson)
                continue;
            ordered.push(lesson);
            remaining.delete(id);
        }
    }
    // Authored lessons need not have a corresponding sidebar entry.
    return [...ordered, ...remaining.values()].map(playableLesson);
}
function message(text, role) {
    const node = document.createElement("p");
    node.setAttribute("role", role);
    node.textContent = text;
    return node;
}
function retryButton(label, retry) {
    const node = document.createElement("button");
    node.type = "button";
    node.textContent = label;
    node.addEventListener("click", retry, { once: true });
    return node;
}
export function mountCourse(root, data, provider) {
    const lessons = orderedLessons(data);
    if (lessons.length === 0)
        throw new Error("No playable lessons in course data");
    const byId = new Map(lessons.map((lesson) => [lesson.id, lesson]));
    const titles = new Map(data.modules.flatMap((module) => module.lessons.map(({ id, title }) => [id, title])));
    const completed = new Set();
    try {
        const saved = JSON.parse(readStorage("completed") ?? "[]");
        if (Array.isArray(saved)) {
            for (const id of saved)
                if (typeof id === "string" && byId.has(id))
                    completed.add(id);
        }
    }
    catch {
        // Ignore broken or obsolete progress records.
    }
    const start = { lesson: lessons[0], index: 0 };
    const saved = parseHash(readStorage("position") ?? "");
    const savedLesson = saved && byId.get(saved.id);
    let current = saved && savedLesson ? { lesson: savedLesson, index: clampIndex(saved.index, savedLesson) } : start;
    let hasRendered = false;
    let dark = readStorage("theme") === "dark";
    let destroyed = false;
    let scene;
    let sceneRequest = 0;
    let presentation;
    const shell = mountShell(root, { ...data, lessons }, {
        navigate,
        setTheme() {
            if (destroyed)
                return;
            dark = !dark;
            shell.setTheme(dark);
            writeStorage("theme", dark ? "dark" : "light");
        },
        openSearch() {
            if (!destroyed)
                shell.setSearch(true);
        },
        showUnavailable,
        openView(label) { const mode = label === "Đặc tính" ? "characteristics" : "execution", prefix = mode === "characteristics" ? "char-" : "flow-"; if (current.lesson.id.startsWith(prefix)) {
            navigate(lessons[0].id);
            return;
        } const r = new URLSearchParams(location.search).get("role"); location.assign("/hieu-he-thong/?view=" + mode + (r ? "&role=" + encodeURIComponent(r) : "") + "#/" + (mode === "characteristics" ? "char-agentic-core" : "flow-work-lifecycle") + "/1"); },
    });
    const brand = root.querySelector(".brand__name");
    if (brand)
        brand.textContent = "Hệ thống Agentic";
    const stepActions = {
        step: (index) => visit({ lesson: current.lesson, index }),
        back: () => visit({ lesson: current.lesson, index: current.index - 1 }),
        next() {
            if (destroyed || !hasRendered)
                return;
            const { lesson, index } = current;
            if (index < lesson.steps.length - 1) {
                if (!lesson.steps[index].nextDisabled)
                    visit({ lesson, index: index + 1 });
                return;
            }
            if (!completed.has(lesson.id)) {
                completed.add(lesson.id);
                writeStorage("completed", JSON.stringify([...completed]));
            }
            const nextLesson = lessons[lessons.indexOf(lesson) + 1];
            if (nextLesson) {
                visit({ lesson: nextLesson, index: 0 });
            }
            else {
                shell.setActive(lesson.id, completed);
                shell.showToast("Đã đến chủ đề cuối.");
            }
        },
    };
    function showUnavailable(label) {
        if (!destroyed)
            shell.showToast("Chủ đề này chưa khả dụng.");
    }
    function navigate(id, step = 1) {
        if (destroyed)
            return;
        const lesson = byId.get(id);
        if (!lesson) {
            showUnavailable(titles.get(id) ?? id);
            return;
        }
        shell.setSearch(false);
        visit({ lesson, index: step - 1 });
    }
    function clearScene() {
        const previous = scene;
        presentation?.destroy();
        presentation = undefined;
        scene = undefined;
        try {
            previous?.destroy();
        }
        finally {
            shell.canvas.replaceChildren();
            shell.tools.replaceChildren();
        }
    }
    function setScene(vector, position, semantic) {
        if (!scene) {
            shell.canvas.replaceChildren();
            scene = createScene(shell.canvas, shell.tools, shell.stage, data.icons, { replay: () => presentation?.replay(), playPause: () => presentation?.playPause() });
            presentation = createPresentation(shell, scene, i => visit({ lesson: current.lesson, index: i }), id => navigate(id), () => current.lesson.steps.length);
        }
        if (!semantic || !presentation)
            throw new Error("Missing presentation contract");
        presentation.apply(vector, semantic);
        shell.canvas.dataset.lesson = position.lesson.id;
        shell.canvas.dataset.step = String(position.index + 1);
        shell.canvas.removeAttribute("aria-busy");
    }
    async function loadScene({ lesson, index }) {
        const request = ++sceneRequest;
        if (scene && shell.canvas.dataset.lesson !== lesson.id)
            clearScene();
        delete shell.canvas.dataset.lesson;
        delete shell.canvas.dataset.step;
        shell.canvas.setAttribute("aria-busy", "true");
        const isCurrent = () => !destroyed && request === sceneRequest;
        try {
            const eager = lesson.steps[index].scene;
            if (eager) {
                setScene(eager, { lesson, index });
                return;
            }
            if (!provider)
                throw new Error("No scene provider for this step");
            if (!scene)
                shell.canvas.replaceChildren(message("Đang tải sơ đồ…", "status"));
            const payload = await provider(lesson.id, index);
            if (!isCurrent())
                return;
            const vector = payload.vector;
            setScene(vector, { lesson, index }, payload.semantic);
        }
        catch (error) {
            if (!isCurrent())
                return;
            console.error('Scene rendering failed', lesson.id, index + 1, error);
            clearScene();
            shell.canvas.removeAttribute("aria-busy");
            shell.canvas.append(message("Không tải được sơ đồ.", "alert"), retryButton("Thử lại", () => {
                if (isCurrent())
                    void loadScene({ lesson, index });
            }));
        }
    }
    function render(position) {
        if (hasRendered && position.lesson === current.lesson && position.index === current.index)
            return;
        current = position;
        const { lesson, index } = position;
        document.title = lesson.title + " · Hệ thống Agentic";
        shell.setActive(lesson.id, completed);
        renderLesson(shell, lesson, index, stepActions, data.icons);
        hasRendered = true;
        writeStorage("position", hashFor(position));
        void loadScene(position);
    }
    function visit({ lesson, index }) {
        if (destroyed)
            return;
        const position = { lesson, index: clampIndex(index, lesson) };
        const hash = hashFor(position);
        if (window.location.hash !== hash)
            window.history.pushState(null, "", hash);
        // pushState does not fire hashchange; browser traversal and edited hashes do.
        render(position);
    }
    function syncHash() {
        const hash = window.location.hash;
        const route = parseHash(hash);
        const lesson = route && byId.get(route.id);
        if (hash && (!route || !lesson)) {
            render(current);
            showUnavailable((route && (titles.get(route.id) ?? route.id)) || "Đường dẫn này");
            return;
        }
        const position = route && lesson ? { lesson, index: clampIndex(route.index, lesson) } : current;
        const canonical = hashFor(position);
        if (hash !== canonical)
            window.history.replaceState(window.history.state, "", canonical);
        render(position);
    }
    function onHashChange() {
        shell.setSearch(false);
        const route = parseHash(location.hash);
        const mode = route?.id.startsWith("char-") ? "characteristics" : route?.id.startsWith("flow-") ? "execution" : undefined;
        if (mode && data.lessons[0] && data.lessons[0].id.startsWith(mode === "characteristics" ? "flow-" : "char-")) {
            const url = new URL(location.href);
            url.searchParams.set("view", mode);
            location.replace(url.href);
            return;
        }
        syncHash();
    }
    function onKeyDown(event) {
        if (event.defaultPrevented || event.isComposing)
            return;
        if (event.key === "Escape") {
            shell.setSearch(false);
            return;
        }
        const target = event.target;
        if (target instanceof Element && ((target instanceof HTMLElement && target.isContentEditable) ||
            target.closest("input, textarea, select, [role='textbox'], [role='combobox']")))
            return;
        const key = event.key.toLowerCase();
        if (event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey && key === "k") {
            event.preventDefault();
            if (!event.repeat)
                shell.setSearch(true);
            return;
        }
        if (event.ctrlKey || event.metaKey || event.altKey || (event.shiftKey && key !== "r"))
            return;
        switch (key) {
            case "arrowleft":
                stepActions.back();
                break;
            case "arrowright":
                if (!event.repeat || current.index < current.lesson.steps.length - 1)
                    stepActions.next();
                break;
            case "r":
                if (!event.repeat)
                    presentation?.replay();
                break;
            case " ":
                // Preserve native Space activation while a control has focus.
                if (target instanceof Element && target.closest("button, [role='button'], summary"))
                    return;
                if (!event.repeat)
                    presentation?.playPause();
                break;
            case "0":
                scene?.fit();
                break;
            default: return;
        }
        event.preventDefault();
    }
    function destroy() {
        if (destroyed)
            return;
        destroyed = true;
        window.removeEventListener("hashchange", onHashChange);
        document.removeEventListener("keydown", onKeyDown);
        try {
            clearScene();
        }
        finally {
            shell.destroy();
        }
    }
    try {
        shell.setTheme(dark);
        syncHash();
        window.addEventListener("hashchange", onHashChange);
        document.addEventListener("keydown", onKeyDown);
    }
    catch (error) {
        destroy();
        throw error;
    }
    return destroy;
}
async function boot(root) {
    const request = new AbortController();
    let unmount;
    function onPageHide(event) {
        if (event.persisted)
            return;
        window.removeEventListener("pagehide", onPageHide);
        request.abort();
        unmount?.();
    }
    window.addEventListener("pagehide", onPageHide);
    root.replaceChildren(message("Đang tải chủ đề…", "status"));
    try {
        const catalog = await fetchCatalog(request.signal);
        if (request.signal.aborted)
            return;
        const provider = createSceneProvider(catalog, request.signal);
        const route = parseHash(location.hash), mode = route?.id.startsWith("char-") ? "characteristics" : route?.id.startsWith("flow-") ? "execution" : new URLSearchParams(location.search).get("view") === "characteristics" ? "characteristics" : "execution";
        const prefix = mode === "characteristics" ? "char-" : "flow-";
        const url = new URL(location.href);
        if (url.searchParams.get("view") !== mode) {
            url.searchParams.set("view", mode);
            history.replaceState(history.state, "", url.href);
        }
        const course = { ...catalog.course, lessons: catalog.course.lessons.filter(l => l.id.startsWith(prefix)), modules: catalog.course.modules.map(m => ({ ...m, name: m.name.replace(/^(execution|characteristics) · /, ""), lessons: m.lessons.filter(l => l.id.startsWith(prefix)) })).filter(m => m.lessons.length) };
        root.replaceChildren();
        unmount = mountCourse(root, course, provider);
    }
    catch {
        window.removeEventListener("pagehide", onPageHide);
        if (request.signal.aborted)
            return;
        root.replaceChildren(message("Không tải được chủ đề. Kiểm tra máy chủ cục bộ.", "alert"), retryButton("Thử lại", () => { void boot(root); }));
    }
}
export function bootDocument() {
    const root = document.getElementById("app") ?? document.getElementById("root");
    if (root)
        void boot(root);
}
