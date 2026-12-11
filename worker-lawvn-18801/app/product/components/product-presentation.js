"use strict";
/** Type-checked V5.5 feature primitives. Legacy renderers delegate to this public seam. */
var LawVNProduct;
(function (LawVNProduct) {
    function applyTheme(theme, store, root, meta) {
        const scheme = theme === 'dark' ? 'dark' : 'light';
        root.dataset.theme = scheme;
        try {
            store.setItem('lawvn-theme', scheme);
        }
        catch { }
        if (meta)
            meta.content = scheme === 'dark' ? '#202020' : '#ffffff';
        return scheme;
    }
    LawVNProduct.applyTheme = applyTheme;
    function restorePreferences(store, roles) {
        try {
            const input = JSON.parse(store.getItem('lawvn-preferences') || 'null');
            if (!input || typeof input !== 'object')
                return null;
            const v = input;
            const old = typeof v.role === 'string' ? v.role : '';
            const role = ['anonymous', 'guest', 'guest_vip', 'user'].includes(old) ? 'customer' : old;
            if (!roles.includes(role))
                return null;
            return { role, locale: v.locale === 'en' || v.locale === 'zh' ? v.locale : 'vi', features: Array.isArray(v.features) ? v.features.filter((x) => typeof x === 'string') : [] };
        }
        catch {
            return null;
        }
    }
    LawVNProduct.restorePreferences = restorePreferences;
    function fitComposer(e, max = 165) { e.style.height = '34px'; e.style.height = Math.min(e.scrollHeight, max) + 'px'; }
    LawVNProduct.fitComposer = fitComposer;
    function calendarDays(from, to) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(from) || !/^\d{4}-\d{2}-\d{2}$/.test(to))
            return null;
        const a = Date.parse(from + 'T00:00:00Z'), b = Date.parse(to + 'T00:00:00Z');
        if (!Number.isFinite(a) || !Number.isFinite(b) || new Date(a).toISOString().slice(0, 10) !== from || new Date(b).toISOString().slice(0, 10) !== to)
            return null;
        return Math.round((b - a) / 86400000);
    }
    LawVNProduct.calendarDays = calendarDays;
    function appendAttachments(target, files, makeURL, limit = 8) {
        let added = 0;
        let truncated = false;
        for (const file of files) {
            if (target.length >= limit) {
                truncated = true;
                break;
            }
            const url = /^(audio|image|video)\//.test(file.type) ? makeURL(file) : null;
            target.push({ file, url });
            added++;
        }
        return { added, truncated };
    }
    LawVNProduct.appendAttachments = appendAttachments;
    function releaseAttachments(files, revoke) { for (const a of files)
        if (a.url)
            revoke(a.url); }
    LawVNProduct.releaseAttachments = releaseAttachments;
})(LawVNProduct || (LawVNProduct = {}));
