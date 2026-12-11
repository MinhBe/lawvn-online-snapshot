import { button, h, icon } from "./dom.js";
import { guideRoleSwitcher } from "./guide-role.js";
function nativeMark(kind, color = "sand") { const ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg"); const folder = kind === "folder"; for (const [k, v] of Object.entries({ class: folder ? "folder folder--" + color : kind === "file" ? "i lesson__mark" : "i mod__chev", width: folder ? "20" : "15", height: folder ? "16" : "15", viewBox: folder ? "0 0 20 16" : "0 0 24 24", "aria-hidden": "true" }))
    svg.setAttribute(k, v); if (!folder)
    for (const [k, v] of Object.entries({ fill: "none", stroke: "currentColor", "stroke-width": kind === "file" ? "1.5" : "2.2", "stroke-linecap": "round", "stroke-linejoin": "round" }))
        svg.setAttribute(k, v); const paths = folder ? ["M1.2 3.2A2 2 0 0 1 3.2 1.2h4.1l2 2.2h7.5a2 2 0 0 1 2 2v8.4a2 2 0 0 1-2 2H3.2a2 2 0 0 1-2-2Z", "M1.2 6.2h17.6"] : kind === "file" ? ["M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z", "M14 2v5a1 1 0 0 0 1 1h5"] : ["m9 18 6-6-6-6"]; paths.forEach((d, i) => { const path = document.createElementNS(ns, "path"); path.setAttribute("d", d); if (folder && i === 1)
    path.setAttribute("class", "folder__lip"); svg.append(path); }); return svg; }
function identified(tag, cls, id) {
    const element = h(tag, cls);
    element.id = id;
    return element;
}
function iconButton(data, key, cls, id, label, action) {
    const control = button(cls, "", action);
    control.id = id;
    control.setAttribute("aria-label", label);
    control.append(icon(data.icons, key));
    return control;
}
const navIcons = {
    "Luồng thực thi": "learn", "Đặc tính": "lab", Learn: "learn", Practice: "practice", "Design Lab": "lab", Cheatsheets: "cheatsheets",
};
function sectionNav(cls, data, openSection) {
    const nav = h("nav", cls);
    nav.setAttribute("aria-label", "Chế độ xem");
    for (const label of data.nav) {
        const active = label === (data.lessons[0]?.id.startsWith("char-") ? "Đặc tính" : "Luồng thực thi");
        const item = button(active ? "nav__item btn-pop is-active" : "nav__item", "", () => openSection(label));
        item.dataset.nav = label;
        if (active)
            item.setAttribute("aria-current", "page");
        item.append(icon(data.icons, navIcons[label]), document.createTextNode(label));
        nav.append(item);
    }
    return nav;
}
export function LanguageMenu(_data, _actions, _signal, inDrawer = false) {
    const popup = identified("div", "lang__menu", inDrawer ? "lang-menu-2" : "lang-menu");
    popup.hidden = true;
    const toggle = identified("span", "lang__btn lang__fixed", inDrawer ? "lang-btn-2" : "lang-btn");
    toggle.setAttribute("aria-label", "Ngôn ngữ: Tiếng Việt");
    toggle.title = "Tiếng Việt";
    const ns = "http://www.w3.org/2000/svg", flag = document.createElementNS(ns, "svg");
    for (const [k, v] of Object.entries({ class: "flag-vn", width: "21", height: "14", viewBox: "0 0 30 20", "aria-hidden": "true" }))
        flag.setAttribute(k, v);
    const red = document.createElementNS(ns, "rect");
    red.setAttribute("width", "30");
    red.setAttribute("height", "20");
    red.setAttribute("fill", "#da251d");
    const star = document.createElementNS(ns, "polygon");
    star.setAttribute("fill", "#ffff00");
    const points = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 2.291796 : 6; return (15 + Math.cos(a) * r).toFixed(3) + "," + (10 + Math.sin(a) * r).toFixed(3); }).join(" ");
    star.setAttribute("points", points);
    flag.append(red, star);
    toggle.append(flag, h("span", "", "VIE"));
    return { toggle, popup, close: (_restoreFocus = false) => { } };
}
export function Topbar(data, actions, signal, toggleDrawer, openSection) {
    const element = h("header", "topbar");
    const menu = iconButton(data, "menu", "menu-btn", "menu-btn", "Mở danh mục", toggleDrawer);
    menu.dataset.tAria = "Mở danh mục";
    menu.setAttribute("aria-controls", "sidebar");
    menu.setAttribute("aria-expanded", "false");
    const brand = h("a", "brand");
    brand.href = "#/";
    brand.setAttribute("aria-label", "Hệ thống Agentic — Kiến trúc và vận hành");
    brand.append(icon(data.icons, "brand"), h("span", "brand__name", "Hệ thống Agentic"));
    brand.addEventListener("click", (event) => {
        if (!data.lessons.length || !ordinaryClick(event))
            return;
        event.preventDefault();
        openSection(data.lessons[0]?.id.startsWith("char-") ? "Đặc tính" : "Luồng thực thi");
    });
    const search = iconButton(data, "search", "search", "search-open", "Tìm kiếm", () => actions.openSearch());
    search.setAttribute("aria-keyshortcuts", "Control+K");
    search.setAttribute("aria-haspopup", "dialog");
    search.setAttribute("aria-controls", "sx-dialog");
    search.dataset.tAria = "Tìm kiếm";
    const searchHint = h("span", "search__hint", "Tìm chủ đề…");
    searchHint.dataset.t = "Tìm chủ đề…";
    search.append(searchHint, h("kbd", "", "Ctrl K"));
    const locale = h("div", "lang");
    const language = LanguageMenu(data, actions, signal);
    locale.append(language.toggle, language.popup);
    const theme = iconButton(data, "theme", "theme-btn", "theme-btn", "Chuyển sang nền tối", () => actions.setTheme());
    element.append(menu, brand, sectionNav("nav", data, openSection), search, locale, theme);
    return { element, menu, closeLanguage: language.close, setTheme(dark) {
            document.documentElement.dataset.theme = dark ? "dark" : "light";
            theme.setAttribute("aria-label", dark ? "Chuyển sang nền sáng" : "Chuyển sang nền tối");
            theme.title = dark ? "Nền sáng" : "Nền tối";
        } };
}
function ordinaryClick(event) {
    return !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}
export function Progress(data, total) {
    const element = identified("section", "card progress", "progress");
    const body = identified("div", "progress__body", "progress-body");
    const summary = h("span", "progress__count", `0 / ${total}`);
    const toggle = button("progress__head", "", () => {
        const open = body.hidden;
        body.hidden = !open;
        element.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", String(open));
    });
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", body.id);
    toggle.append(icon(data.icons, "progress"), h("span", "progress__title", "Tiến độ"), summary);
    body.hidden = true;
    const counts = data.modules.map((module) => {
        const row = h("div", "progress__row");
        const name = module.name.replace(/^\d+\.\s*/, "");
        const count = h("span", "progress__num", module.count);
        const bar = h("div", "progress__bar");
        const fill = h("span", "progress__fill");
        bar.setAttribute("aria-hidden", "true");
        bar.append(fill);
        row.append(h("span", "progress__name", name), count, bar);
        body.append(row);
        return { count, fill, total: module.lessons.length };
    });
    element.append(toggle, body);
    return { element, update(completed) {
            summary.textContent = `${completed.reduce((sum, value) => sum + value, 0)} / ${total}`;
            counts.forEach(({ count, fill, total }, index) => {
                const value = completed[index];
                count.textContent = `${value}/${total}`;
                fill.style.width = `${total ? 100 * value / total : 0}%`;
            });
        } };
}
export function Sidebar(data, actions, signal, closeDrawer, openSection) {
    const sidebar = identified("aside", "sidebar", "sidebar");
    const total = data.modules.reduce((sum, module) => sum + module.lessons.length, 0);
    const treeRoot = h("div", "tree-root");
    const nav = identified("nav", "course", "course");
    nav.setAttribute("aria-label", "Danh mục chủ đề");
    const close = button("drawer-close", "×", () => closeDrawer());
    close.id = "drawer-close";
    close.dataset.tAria = "Đóng danh mục";
    close.setAttribute("aria-label", "Đóng danh mục");
    const courseTitle = h("span", "", "Chủ đề");
    courseTitle.dataset.t = "Course";
    treeRoot.append(icon(data.icons, "learn"), courseTitle, close);
    const supported = new Set(data.lessons.map(({ id }) => id));
    const groups = data.modules.map((module, index) => {
        const section = h("section", "mod");
        const slug = module.name.replace(/^\d+\.\s*/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
        section.dataset.mod = slug === "data-storage" ? "data" : slug;
        const lessons = identified("ul", "mod__lessons", `mod-lessons-${index + 1}`);
        const header = button("mod__head", "", () => setOpen(lessons.hidden));
        header.setAttribute("aria-controls", lessons.id);
        const caret = nativeMark("chevron");
        header.append(caret, nativeMark("folder", ["sand", "violet", "green", "blue", "orange"][index % 5]), h("span", "mod__title", module.name));
        const links = module.lessons.map(({ id, title }) => {
            const item = h("li", "lesson");
            const link = h("a", "lesson-link");
            link.href = `#/${encodeURIComponent(id)}/1`;
            link.dataset.lesson = id;
            const mark = h("span", "lesson__markbox");
            mark.append(nativeMark("file"));
            link.append(mark, h("span", "lesson__title", title));
            if (supported.has(id)) {
                link.addEventListener("click", (event) => {
                    if (!ordinaryClick(event))
                        return;
                    event.preventDefault();
                    closeDrawer();
                    actions.navigate(id, 1);
                });
            }
            else {
                const unavailable = (event) => {
                    event.preventDefault();
                    closeDrawer();
                    actions.showUnavailable(title);
                };
                link.addEventListener("click", unavailable);
                link.addEventListener("auxclick", (event) => { if (event.button === 1)
                    unavailable(event); });
            }
            item.append(link);
            lessons.append(item);
            return { id, title, link };
        });
        function setOpen(open) {
            section.classList.toggle("is-open", open);
            header.setAttribute("aria-expanded", String(open));
            lessons.hidden = !open;
        }
        setOpen(index === 0);
        const body = h("div", "mod__body"), clip = h("div", "mod__clip");
        clip.append(lessons);
        body.append(clip);
        section.append(header, body);
        nav.append(section);
        return { links, setOpen };
    });
    const foot = h("div", "drawer-foot");
    const language = LanguageMenu(data, actions, signal, true);
    foot.append(language.toggle, language.popup);
    sidebar.append(sectionNav("drawer-nav", data, openSection), treeRoot, nav, foot, guideRoleSwitcher(signal));
    let activeGroup = -1;
    function setActive(id, completed) {
        // Keep the existing links, open groups, focus and scroll container across step renders.
        const scroll = nav.scrollTop;
        const sidebarScroll = sidebar.scrollTop;
        const nextGroup = groups.findIndex(({ links }) => links.some((link) => link.id === id));
        if (nextGroup >= 0 && nextGroup !== activeGroup)
            groups[nextGroup].setOpen(true);
        activeGroup = nextGroup;
        for (const { links } of groups)
            for (const { id: lessonId, link } of links) {
                const active = lessonId === id;
                link.parentElement?.classList.toggle("is-current", active);
                if (active)
                    link.setAttribute("aria-current", "page");
                else
                    link.removeAttribute("aria-current");
            }
        nav.scrollTop = scroll;
        sidebar.scrollTop = sidebarScroll;
    }
    return { sidebar, close, closeLanguage: language.close, setActive };
}
export function MainLessonLayout() {
    const sheet = h("main", "sheet");
    const head = identified("div", "lesson-head is-fresh", "head");
    const stage = h("section", "card stage");
    const hud = identified("div", "stage__hud is-fresh", "hud");
    const tools = h("div", "stage__tools");
    const canvas = identified("div", "stage__canvas", "canvas");
    const legend = identified("div", "stage__legend is-fresh", "legend");
    const timeline = identified("section", "card timeline is-fresh", "timeline");
    stage.append(hud, tools, canvas, legend);
    sheet.append(head, stage, timeline);
    const rail = h("aside", "rail");
    const guide = identified("section", "card guide", "guide");
    const goals = identified("section", "card goals is-fresh", "goals");
    rail.append(guide);
    return { sheet, rail, slots: { head, stage, hud, tools, canvas, legend, timeline, guide, goals } };
}
export function Toast() {
    const element = h("div", "toast");
    element.setAttribute("role", "status");
    element.setAttribute("aria-atomic", "true");
    let timer;
    function clear() {
        window.clearTimeout(timer);
        element.classList.remove("is-on", "is-show");
        element.textContent = "";
    }
    function show(message) {
        window.clearTimeout(timer);
        element.textContent = message;
        element.classList.add("is-on", "is-show");
        timer = window.setTimeout(clear, 2600);
    }
    return { element, show, clear };
}
const normalize = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
function richText(content) {
    return content.map((node) => typeof node === "string" ? node : richText(node.c)).join(" ");
}
export function indexCourse(data) {
    return data.lessons.map((lesson) => {
        const parent = {
            id: lesson.id, step: 1, title: lesson.title, context: lesson.crumb,
            keywords: normalize([lesson.id, lesson.title, lesson.crumb, lesson.summary,
                ...lesson.tags.map(({ label }) => label), ...lesson.goals.map(({ label }) => label)].join(" ")),
        };
        const steps = lesson.steps.map((step, index) => {
            const title = step.title || step.label;
            const heading = normalize(`${title} ${step.label} ${step.chapter}`);
            const body = normalize(`${richText(step.content)} ${step.metrics.map(({ label }) => label).join(" ")}`);
            const hit = {
                id: lesson.id, step: index + 1, title, context: `${lesson.title} · Bước ${index + 1}`,
                keywords: `${parent.keywords} ${heading} ${body}`,
            };
            return { heading, hit };
        });
        return { parent, steps };
    });
}
export function SearchDialog(data, navigate, setBackgroundInert) {
    const element = identified("div", "sx", "sx");
    element.hidden = true;
    const shade = h("div", "sx__backdrop");
    shade.setAttribute("aria-hidden", "true");
    const panel = identified("div", "sx__panel", "sx-dialog");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-label", "Tìm kiếm");
    const head = h("div", "sx__head");
    const input = identified("input", "sx__input", "sx-input");
    input.type = "text";
    input.autocomplete = "off";
    input.placeholder = "Tìm chủ đề…";
    input.setAttribute("aria-label", "Tìm chủ đề và khái niệm");
    input.setAttribute("role", "combobox");
    input.setAttribute("aria-autocomplete", "list");
    input.setAttribute("aria-expanded", "false");
    const clear = button("sx__clear", "Clear", () => {
        input.value = "";
        render();
        input.focus();
    });
    const closeButton = button("sx__esc", "esc", () => setOpen(false));
    closeButton.setAttribute("aria-label", "Đóng tìm kiếm");
    const list = identified("div", "sx__list", "sx-list");
    list.setAttribute("role", "listbox");
    list.setAttribute("aria-label", "Kết quả tìm kiếm");
    input.setAttribute("aria-controls", list.id);
    const empty = h("div", "sx__empty", "Không tìm thấy chủ đề phù hợp.");
    empty.setAttribute("role", "status");
    const foot = h("div", "sx__foot");
    foot.append(h("span", "", "↑↓ move"), h("span", "", "↵ open"));
    head.append(icon(data.icons, "search"), input, clear, closeButton);
    panel.append(head, list, empty, foot);
    element.append(shade, panel);
    const index = indexCourse(data);
    let previousFocus = null;
    let hits = [];
    let options = [];
    let selected = -1;
    function select(next, scroll = false) {
        selected = next;
        options.forEach((option, i) => {
            option.classList.toggle("is-active", i === next);
            option.setAttribute("aria-selected", String(i === next));
        });
        if (next < 0)
            input.removeAttribute("aria-activedescendant");
        else {
            input.setAttribute("aria-activedescendant", options[next].id);
            if (scroll)
                options[next].scrollIntoView({ block: "nearest" });
        }
    }
    function render() {
        const query = normalize(input.value);
        const terms = query ? query.split(" ") : [];
        const match = (keywords) => terms.every((term) => keywords.includes(term));
        const lessonHits = [];
        const headingHits = [];
        const conceptHits = [];
        for (const { parent, steps } of index) {
            const parentMatches = match(parent.keywords);
            if (parentMatches)
                lessonHits.push(parent);
            if (!terms.length)
                continue;
            for (const { heading, hit } of steps) {
                if (!match(hit.keywords))
                    continue;
                if (terms.some((term) => heading.includes(term)))
                    headingHits.push(hit);
                else if (!parentMatches)
                    conceptHits.push(hit);
            }
        }
        hits = [...lessonHits, ...headingHits, ...conceptHits];
        options = hits.map((hit, i) => {
            const row = identified("div", "sx__item", `sx-option-${i + 1}`);
            row.setAttribute("role", "option");
            row.append(h("span", "sx__title", hit.title), h("small", "sx__sub", hit.context));
            row.addEventListener("mousedown", (event) => event.preventDefault());
            row.addEventListener("click", () => choose(i));
            return row;
        });
        list.replaceChildren(...options);
        list.scrollTop = 0;
        empty.hidden = options.length > 0;
        list.hidden = options.length === 0;
        input.setAttribute("aria-expanded", String(!element.hidden && options.length > 0));
        select(options.length ? 0 : -1);
    }
    function choose(index) {
        const hit = hits[index];
        if (!hit)
            return;
        setOpen(false);
        navigate(hit.id, hit.step);
    }
    function setOpen(open) {
        if (open === !element.hidden)
            return;
        if (open)
            previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        element.classList.toggle("is-open", open);
        element.hidden = !open;
        setBackgroundInert(open);
        if (open) {
            input.value = "";
            render();
            input.focus();
        }
        else {
            input.setAttribute("aria-expanded", "false");
            input.removeAttribute("aria-activedescendant");
            if (previousFocus?.isConnected)
                previousFocus.focus({ preventScroll: true });
            previousFocus = null;
        }
    }
    input.addEventListener("input", render);
    element.addEventListener("click", (event) => {
        if (event.target === element || event.target === shade)
            setOpen(false);
    });
    element.addEventListener("keydown", (event) => {
        // Lesson shortcuts must not step or replay while typing in search.
        event.stopPropagation();
        if (event.isComposing || event.defaultPrevented)
            return;
        if (event.key === "Escape") {
            event.preventDefault();
            setOpen(false);
        }
        else if (searchShortcut(event)) {
            event.preventDefault();
            input.focus();
        }
        else if (event.key === "Tab") {
            event.preventDefault();
            const controls = [input, clear, closeButton];
            const current = controls.findIndex((control) => control === document.activeElement);
            controls[(current + controls.length + (event.shiftKey ? -1 : 1)) % controls.length].focus();
        }
        else if (event.target === input && (event.key === "ArrowDown" || event.key === "ArrowUp") && options.length) {
            event.preventDefault();
            select((selected + options.length + (event.key === "ArrowDown" ? 1 : -1)) % options.length, true);
        }
        else if (event.target === input && event.key === "Enter") {
            event.preventDefault();
            choose(selected);
        }
    });
    return { element, setOpen };
}
function searchShortcut(event) {
    return (event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === "k";
}
export function mountShell(root, data, actions) {
    const controller = new AbortController();
    const { signal } = controller;
    const frame = h("div", "window");
    const body = h("div", "body");
    const backdrop = identified("div", "drawer-backdrop", "drawer-backdrop");
    backdrop.setAttribute("aria-hidden", "true");
    backdrop.hidden = true;
    const { sheet, rail, slots } = MainLessonLayout();
    const toast = Toast();
    let drawerOpen = false;
    let compact = false;
    function openSection(label) {
        setDrawer(false);
        if (actions.openView) {
            actions.openView(label);
            return;
        }
        if (data.lessons[0])
            actions.navigate(data.lessons[0].id, 1);
    }
    const topbar = Topbar(data, actions, signal, () => setDrawer(!drawerOpen), openSection);
    const course = Sidebar(data, actions, signal, (restoreFocus) => setDrawer(false, restoreFocus), openSection);
    const search = SearchDialog(data, (id, step) => {
        setDrawer(false);
        actions.navigate(id, step);
    }, (open) => {
        topbar.element.inert = open;
        body.inert = open;
    });
    function setDrawer(open, restoreFocus = true) {
        if (open && !compact)
            return;
        const wasOpen = drawerOpen;
        drawerOpen = open;
        if (!open)
            course.closeLanguage();
        frame.classList.toggle("drawer-open", open);
        document.body.classList.toggle("drawer-open", open);
        document.documentElement.classList.toggle("is-drawer", open);
        course.sidebar.classList.toggle("is-open", open);
        backdrop.classList.toggle("is-open", open);
        backdrop.hidden = !open;
        course.sidebar.inert = compact && !open;
        sheet.inert = open;
        rail.inert = open;
        topbar.menu.setAttribute("aria-expanded", String(open));
        topbar.menu.setAttribute("aria-label", open ? "Đóng danh mục" : "Mở danh mục");
        if (open && !wasOpen) {
            topbar.closeLanguage();
            course.close.focus();
        }
        else if (!open && wasOpen && restoreFocus)
            topbar.menu.focus();
    }
    function updateViewport() {
        // The layout viewport can be expanded by stale desktop dimensions after resizing.
        const doc = document.documentElement, coarse = matchMedia('(pointer: coarse)').matches;
        const w = Math.min(doc.clientWidth || window.innerWidth, window.innerWidth, coarse && screen.width > 0 ? screen.width : Infinity);
        const height = Math.min(doc.clientHeight || window.innerHeight, window.innerHeight, coarse && screen.height > 0 ? screen.height : Infinity);
        const layout = w >= 1200 && height >= 560 ? "desktop" : w >= 960 && height >= 600 ? "tablet" : "stack";
        document.documentElement.dataset.layout = layout;
        const scale = layout === "desktop" ? Math.min(1, w / 1672, height / 920) : 1;
        frame.style.zoom = layout === "desktop" ? String(scale) : "";
        frame.style.width = layout === "desktop" ? (w / scale) + "px" : "";
        frame.style.height = layout === "desktop" ? (height / scale) + "px" : "";
        compact = layout !== "desktop";
        setDrawer(compact && drawerOpen, compact);
    }
    backdrop.addEventListener("click", () => setDrawer(false));
    window.addEventListener("resize", updateViewport, { signal });
    document.addEventListener("keydown", (event) => {
        if (event.defaultPrevented || event.isComposing)
            return;
        if (searchShortcut(event)) {
            event.preventDefault();
            if (!event.repeat)
                actions.openSearch();
        }
        else if (event.key === "Escape" && drawerOpen) {
            event.preventDefault();
            setDrawer(false);
        }
    }, { signal });
    body.append(course.sidebar, backdrop, sheet, rail);
    frame.append(topbar.element, body, toast.element, search.element);
    root.replaceChildren(frame);
    topbar.setTheme(document.documentElement.dataset.theme === "dark");
    updateViewport();
    // The app owns route/step state, persistence and population of these lesson slots.
    return {
        ...slots,
        sidebar: course.sidebar,
        setActive: course.setActive,
        setTheme: topbar.setTheme,
        showToast: toast.show,
        setSearch(open) {
            topbar.closeLanguage(open);
            course.closeLanguage(open);
            search.setOpen(open);
        },
        destroy() {
            controller.abort();
            search.setOpen(false);
            setDrawer(false, false);
            toast.clear();
            frame.remove();
        },
    };
}
