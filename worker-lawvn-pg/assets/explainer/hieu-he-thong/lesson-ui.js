import { button, h, icon, renderRich } from "./dom.js";
export function LessonHeader(target, lesson) {
    const crumb = h("div", "crumb");
    const slash = lesson.crumb.indexOf("/");
    if (slash === -1) {
        crumb.textContent = lesson.crumb;
    }
    else {
        crumb.append(lesson.crumb.slice(0, slash), h("span", "", "/"), lesson.crumb.slice(slash + 1));
    }
    const tags = h("div", "tags");
    for (const tag of lesson.tags) {
        const item = h("span", tag.className);
        if (tag.icon)
            item.append(renderRich(tag.icon));
        item.append(tag.label);
        tags.append(item);
    }
    const row = h("div", "lesson-head__row");
    row.append(h("h1", "title", lesson.title));
    const summary = h("p", "subtitle", lesson.summary);
    summary.title = lesson.summary;
    target.classList.add("is-fresh");
    target.replaceChildren(crumb, row, summary);
}
export function MetricHUD(target, metrics) {
    const chips = metrics.map((metric) => {
        const chip = h("div", "chip");
        chip.dataset.k = metric.key;
        chip.dataset.level = metric.level;
        // Sizing declarations come from the local, generated course data.
        if (metric.style !== undefined)
            chip.style.cssText = metric.style;
        const label = h("span", "chip__label");
        if (metric.icon)
            label.append(renderRich(metric.icon));
        label.append(metric.label);
        chip.append(label, h("span", "chip__value", metric.value));
        return chip;
    });
    target.classList.add("is-fresh");
    target.replaceChildren(...chips);
}
export function Legend(target, entries) {
    const items = entries.map(({ label, className }) => {
        const item = h("span");
        item.append(h("i", className), label);
        return item;
    });
    target.classList.add("is-fresh");
    target.replaceChildren(...items);
}
function stepCount(index, total) {
    return `${index + 1} / ${total}`;
}
export function Timeline(target, steps, index, onStep, mode) {
    const head = h("div", "timeline__head");
    head.append(h("span", "eyebrow", mode));
    const track = h("div", "timeline__track");
    track.style.setProperty("--n", String(steps.length));
    const rail = h("div", "timeline__rail");
    const fill = h("span");
    fill.id = "tl-fill";
    fill.style.width = `${steps.length > 1 ? (index / (steps.length - 1)) * 100 : 0}%`;
    rail.append(fill);
    const list = h("ol", "timeline__steps");
    steps.forEach((step, i) => {
        const current = i === index;
        const item = h("li", current ? "is-current" : "");
        const control = button("", "", () => onStep(i));
        control.dataset.step = String(i);
        control.title = step.title;
        if (current)
            control.setAttribute("aria-current", "step");
        const dot = h("span", `timeline__dot ${step.dotClass}`, String(i + 1));
        control.append(dot, h("span", "timeline__label", step.title));
        item.append(control);
        list.append(item);
    });
    track.append(rail, list);
    target.replaceChildren(head, track);
}
export function StepGuide(target, step, index, total, { back: onBack, next: onNext }, icons, mode) {
    const meta = h("div", "guide__meta");
    meta.append(h("span", "eyebrow", mode));
    const content = h("div", "guide__content is-in");
    content.style.setProperty("--slide", "0px");
    content.append(h("h2", "guide__title", step.title), ...step.content.map(renderRich));
    const nav = h("div", "guide__nav");
    const back = button("btn-ghost", "Trước", onBack);
    back.id = "back";
    back.disabled = index === 0;
    back.prepend(icon(icons, "back"));
    // The same action advances a step or completes the lesson; the app decides which.
    const next = button("btn-pop btn-next", "", onNext);
    next.id = "next";
    next.title = "";
    next.disabled = step.nextDisabled;
    next.append(h("span", "btn-next__label", step.nextLabel), icon(icons, "next"));
    nav.append(back, next);
    target.replaceChildren(meta, content, nav);
}
export function Goals(target, goals, icons, index) {
    const list = h("ul");
    for (const goal of goals) {
        const item = h("li", goal.done ? "is-done" : "");
        const check = h("span", "check" + ((goal.done || (goal.step !== undefined && index >= goal.step)) ? " is-on" : ""));
        check.append(goal.icon ? renderRich(goal.icon) : icon(icons, "goal"));
        item.append(check, goal.label);
        list.append(item);
    }
    target.classList.add("is-fresh");
    target.replaceChildren(h("div", "eyebrow", "You’ll learn"), list);
}
export function renderLesson(shell, lesson, index, actions, icons) {
    const step = lesson.steps[index];
    if (!step)
        return;
    const active = shell.guide.ownerDocument.activeElement;
    const timelineStep = active && shell.timeline.contains(active) ? active.getAttribute("data-step") : null;
    const guideControl = active && shell.guide.contains(active) ? active.id : null;
    LessonHeader(shell.head, lesson);
    MetricHUD(shell.hud, step.metrics);
    Legend(shell.legend, lesson.legend);
    const mode = lesson.id.startsWith("char-") ? "Đặc tính" : "Luồng thực thi";
    Timeline(shell.timeline, lesson.steps, index, (i) => actions.step(i), mode);
    StepGuide(shell.guide, step, index, lesson.steps.length, actions, icons, mode);
    const timelineList = shell.timeline.querySelector(".timeline__steps");
    if (timelineList) {
        shell.timeline.classList.toggle("is-tight", timelineList.clientWidth > 0 && timelineList.clientWidth / lesson.steps.length < 70);
        const track = shell.timeline.querySelector(".timeline__track"), active = timelineList.querySelector("li.is-current");
        if (track && active && track.scrollWidth > track.clientWidth)
            track.scrollLeft = active.offsetLeft + active.offsetWidth / 2 - track.clientWidth / 2;
    }
    // Keep keyboard focus in the rebuilt navigation without stealing it from the shell.
    if (timelineStep !== null) {
        Array.from(shell.timeline.querySelectorAll("button[data-step]"))
            .find((control) => control.dataset.step === timelineStep)?.focus({ preventScroll: true });
    }
    else if (guideControl === "back" || guideControl === "next") {
        const nav = shell.guide.querySelector(".guide__nav");
        const control = nav?.querySelector(`#${guideControl}:enabled`)
            ?? nav?.querySelector("button:enabled");
        control?.focus({ preventScroll: true });
    }
}
