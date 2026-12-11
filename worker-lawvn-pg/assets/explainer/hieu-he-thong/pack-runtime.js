const LESSON_PREFIX = "/hieu-he-thong/api/lessons/";
const MAX_LESSONS = 1024;
const MAX_STEPS = 1024; // per lesson
const MAX_POOL_NODES = 100_000;
const MAX_DEPTH = 128;
const MAX_EXPANDED_ENTRIES = 50_000; // elements, attributes and text children in one scene
const MAX_EXPANDED_TEXT = 4_000_000; // UTF-16 code units in one scene
const CACHE_SIZE = 6;
function check(condition, message) {
    if (!condition)
        throw new Error(message);
}
function record(value) {
    if (value === null || typeof value !== "object" || Array.isArray(value))
        return false;
    const prototype = Object.getPrototypeOf(value);
    return prototype === Object.prototype || prototype === null;
}
function slug(value) {
    return typeof value === "string" && value.length <= 128 &&
        /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) && !/[^a-z0-9-]/.test(value);
}
function indexIn(value, length) {
    return typeof value === "number" && Number.isSafeInteger(value) && value >= 0 && value < length;
}
function spend(budget, entries, text, message) {
    budget.entries -= entries;
    budget.text -= text;
    check(budget.entries >= 0 && budget.text >= 0, message);
}
function validateSemantic(value, budget) {
    check(record(value) && record(value.entities) && record(value.links) && Array.isArray(value.flows), "Invalid semantic scene");
    for (const section of [value.entities, value.links]) {
        for (const key in section) {
            if (Object.hasOwn(section, key))
                check(record(section[key]), "Invalid semantic entry");
        }
    }
    for (const flow of value.flows)
        check(record(flow), "Invalid semantic flow");
    // Semantic fields are extensible, but must remain bounded JSON data.
    function visit(item, depth) {
        check(depth <= MAX_DEPTH, "Semantic depth limit exceeded");
        const error = "Semantic size limit exceeded";
        spend(budget, 1, typeof item === "string" ? item.length : 0, error);
        if (item === null || typeof item === "string" || typeof item === "boolean")
            return;
        if (typeof item === "number") {
            check(Number.isFinite(item), "Invalid semantic number");
        }
        else if (Array.isArray(item)) {
            check(item.length <= budget.entries, error);
            for (const child of item)
                visit(child, depth + 1);
        }
        else {
            check(record(item), "Invalid semantic data");
            for (const key in item) {
                if (!Object.hasOwn(item, key))
                    continue;
                spend(budget, 0, key.length, error);
                visit(item[key], depth + 1);
            }
        }
    }
    visit(value, 1);
}
function validatePack(value, expectedId, expectedSteps) {
    check(record(value) && value.version === 1 && slug(value.id) &&
        (expectedId === undefined || value.id === expectedId), "Invalid lesson pack version or id");
    const { nodes, roots, semantic } = value;
    check(Array.isArray(nodes) && nodes.length > 0 && nodes.length <= MAX_POOL_NODES, "Invalid node pool size");
    check(Array.isArray(roots) && roots.length > 0 && roots.length <= MAX_STEPS &&
        (expectedSteps === undefined || roots.length === expectedSteps), "Invalid lesson root count");
    check(Array.isArray(semantic) && semantic.length === roots.length, "Invalid lesson semantic count");
    for (const root of roots)
        check(indexIn(root, nodes.length), "Invalid scene root reference");
    const stored = { entries: 600_000, text: 20_000_000 };
    const size = new Float64Array(nodes.length);
    const text = new Float64Array(nodes.length);
    const height = new Uint16Array(nodes.length);
    const state = new Uint8Array(nodes.length);
    for (let i = 0; i < nodes.length; i++) {
        const node = nodes[i];
        check(record(node) && typeof node.t === "string" && node.t.length <= 128 &&
            /^[A-Za-z][A-Za-z0-9_.:-]*$/.test(node.t) && (node.s === 0 || node.s === 1) &&
            record(node.a) && Array.isArray(node.c), "Invalid packed node");
        const error = "Packed node pool size limit exceeded";
        spend(stored, 1 + node.c.length, node.t.length, error);
        let entries = 1;
        let chars = node.t.length;
        for (const key in node.a) {
            if (!Object.hasOwn(node.a, key))
                continue;
            const attr = node.a[key];
            check(typeof attr === "string", "Invalid packed attribute value");
            spend(stored, 1, key.length + attr.length, error);
            entries++;
            chars += key.length + attr.length;
        }
        for (const child of node.c) {
            if (typeof child === "string") {
                spend(stored, 0, child.length, error);
                entries++;
                chars += child.length;
            }
            else {
                check(indexIn(child, nodes.length), "Invalid packed child reference");
            }
        }
        size[i] = entries;
        text[i] = chars;
    }
    const pool = nodes;
    // Inspect the entire graph without expanding it. Memoize each subtree's height and
    // expanded cost; repeated edges still pay the full cost on every occurrence.
    function measure(i, depth) {
        check(state[i] !== 1, "Cycle in lesson pack");
        check(depth <= MAX_DEPTH, "Scene depth limit exceeded");
        if (state[i] === 2) {
            check(depth + height[i] - 1 <= MAX_DEPTH, "Scene depth limit exceeded");
            return;
        }
        state[i] = 1;
        let levels = 1;
        let entries = size[i];
        let chars = text[i];
        for (const child of pool[i].c) {
            if (typeof child === "string")
                continue;
            measure(child, depth + 1);
            levels = Math.max(levels, height[child] + 1);
            entries += size[child];
            chars += text[child];
            check(entries <= MAX_EXPANDED_ENTRIES && chars <= MAX_EXPANDED_TEXT, "Scene expansion limit exceeded");
        }
        check(entries <= MAX_EXPANDED_ENTRIES && chars <= MAX_EXPANDED_TEXT, "Scene expansion limit exceeded");
        size[i] = entries;
        text[i] = chars;
        height[i] = levels;
        state[i] = 2;
    }
    for (let i = 0; i < pool.length; i++)
        measure(i, 1);
    const semanticBudget = { entries: 500_000, text: 16_000_000 };
    for (const scene of semantic)
        validateSemantic(scene, semanticBudget);
    return value;
}
function expand(pack, index) {
    function nodeAt(i) {
        const node = pack.nodes[i];
        return {
            tag: node.t, svg: node.s === 1, a: { ...node.a },
            c: node.c.map(child => typeof child === "string" ? child : nodeAt(child)),
        };
    }
    // Return a fresh tree and semantic scene; callers cannot mutate the cached pack.
    return { vector: nodeAt(pack.roots[index]), semantic: structuredClone(pack.semantic[index]) };
}
export function unpackScene(pack, index) {
    const validated = validatePack(pack);
    check(indexIn(index, validated.roots.length), "Invalid lesson step index");
    return expand(validated, index);
}
function lessonRoutes(value) {
    check(record(value) && value.version === 1 && record(value.course) && record(value.packs), "Invalid course catalog");
    const { lessons } = value.course;
    const packs = value.packs;
    check(Array.isArray(lessons) && lessons.length > 0 && lessons.length <= MAX_LESSONS, "Invalid catalog lesson count");
    const routes = new Map();
    for (const lesson of lessons) {
        check(record(lesson) && slug(lesson.id) && !routes.has(lesson.id) && Array.isArray(lesson.steps) &&
            lesson.steps.length > 0 && lesson.steps.length <= MAX_STEPS, "Invalid or duplicate catalog lesson");
        routes.set(lesson.id, {
            path: Object.hasOwn(packs, lesson.id) ? packs[lesson.id] : undefined,
            steps: lesson.steps.length,
        });
    }
    return routes;
}
async function localJson(path, signal) {
    const response = await fetch(path, { mode: "same-origin", redirect: "error", ...(signal ? { signal } : {}) });
    check(response.ok && !response.redirected, `Unable to load ${path} (HTTP ${response.status})`);
    return response.json();
}
export async function fetchCatalog(signal) {
    const value = await localJson("/hieu-he-thong/api/course", signal);
    const routes = lessonRoutes(value);
    const catalog = value;
    check(Array.isArray(catalog.course.modules) && record(catalog.course.icons) && Array.isArray(catalog.course.nav), "Invalid course metadata");
    check(Object.keys(catalog.packs).length === routes.size, "Invalid catalog pack count");
    let steps = 0;
    for (const [id, route] of routes) {
        check(route.path === LESSON_PREFIX + id, "Invalid catalog pack path");
        steps += route.steps;
    }
    for (const lesson of catalog.course.lessons) {
        for (const step of lesson.steps) {
            check(record(step) && typeof step.title === "string" && !Object.hasOwn(step, "scene"), "Invalid catalog step metadata");
        }
    }
    const stats = catalog.stats;
    check(record(stats) && stats.lessons === routes.size && stats.steps === steps, "Invalid catalog counts");
    for (const key of ["entities", "links", "rawBytes", "packedBytes"]) {
        const count = stats[key];
        check(typeof count === "number" && Number.isSafeInteger(count) && count >= 0, "Invalid catalog statistic");
    }
    return catalog;
}
export function createSceneProvider(catalog, signal) {
    const routes = lessonRoutes(catalog);
    // Cache successful, validated packs by lesson for this catalog's lifetime. A newly
    // fetched catalog gets a new provider/cache. Never cache a rejection.
    const cache = new Map();
    const inFlight = new Map();
    return async (id, index) => {
        const route = routes.get(id);
        check(route && slug(id) && route.path === LESSON_PREFIX + id, "Unknown lesson or invalid pack path");
        check(indexIn(index, route.steps), "Invalid lesson step index");
        const hit = cache.get(id);
        if (hit) {
            cache.delete(id);
            cache.set(id, hit);
            return expand(hit, index);
        }
        let pending = inFlight.get(id);
        if (!pending) {
            pending = localJson(route.path, signal)
                .then(value => validatePack(value, id, route.steps))
                .then(pack => {
                cache.set(id, pack);
                if (cache.size > CACHE_SIZE) {
                    const oldest = cache.keys().next();
                    if (!oldest.done)
                        cache.delete(oldest.value);
                }
                return pack;
            })
                .finally(() => { inFlight.delete(id); });
            inFlight.set(id, pending);
        }
        return expand(await pending, index);
    };
}
