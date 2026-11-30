const KEY = "color-scheme";

/**
 * Next stored value for a two-state toggle: flip what is rendered now, and drop the override
 * when that lands on the system scheme so the site follows the OS again.
 * `stored` is "light", "dark" or null; returns the same shape.
 */
export function nextScheme(stored, systemDark) {
    const system = systemDark ? "dark" : "light";
    const target = (stored ?? system) === "dark" ? "light" : "dark";
    return target === system ? null : target;
}

const meta = () => document.querySelector('meta[name="color-scheme"]');
const apply = stored => { meta().content = stored ?? "light dark"; };

function read() {
    try { return localStorage.getItem(KEY); } catch { return null; }
}

export function toggleScheme() {
    // the <meta> is the live state; storage may be blocked and lag behind it
    const current = meta().content === "light dark" ? null : meta().content;
    const next = nextScheme(current, matchMedia("(prefers-color-scheme: dark)").matches);
    // storage can be blocked; the page still switches, it just won't be remembered
    try { next ? localStorage.setItem(KEY, next) : localStorage.removeItem(KEY); } catch { /* not persisted */ }
    apply(next);
}

/** Keeps this tab in step when another tab changes the theme. */
export function syncSchemeAcrossTabs() {
    const onStorage = e => { if (e.key === KEY || e.key === null) apply(read()); };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
}
