import { useEffect, useSyncExternalStore } from "react";
import en from "./en";
import ptBR from "./pt-BR";

export const DICTS = { en, "pt-BR": ptBR };
const KEY = "lang";

/** First supported language in the visitor's list wins; a saved choice beats them all. */
export function detectLang(stored, preferred = []) {
    if (stored in DICTS) return stored;
    for (const l of preferred) {
        const tag = l.toLowerCase();
        if (tag.startsWith("pt")) return "pt-BR";
        if (tag.startsWith("en")) return "en";
    }
    return "en";
}

function readStored() {
    try { return localStorage.getItem(KEY); } catch { return null; }
}

let lang = typeof navigator === "undefined" ? "en" : detectLang(readStored(), navigator.languages ?? [navigator.language]);
const listeners = new Set();

export function setLang(next) {
    if (!(next in DICTS) || next === lang) return;
    lang = next;
    // blocked storage only means the choice isn't remembered next visit
    try { localStorage.setItem(KEY, next); } catch { /* not persisted */ }
    listeners.forEach(l => l());
}

const subscribe = l => { listeners.add(l); return () => listeners.delete(l); };

/** Current language and its dictionary; re-renders when the language changes. */
export function useLang() {
    const current = useSyncExternalStore(subscribe, () => lang);
    return { lang: current, t: DICTS[current] };
}

/** Keeps <html lang>, <title> and the description in the current language. */
export function usePageMeta(pick) {
    const { lang: current, t } = useLang();
    const { title, description } = pick(t);
    useEffect(() => {
        document.documentElement.lang = current;
        document.title = title;
        document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    }, [current, title, description]);
}
