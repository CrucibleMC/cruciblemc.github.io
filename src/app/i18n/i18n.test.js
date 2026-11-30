import { expect, test } from "vitest";
import { detectLang, DICTS } from "./i18n";

test("a saved choice wins over the browser languages", () => {
    expect(detectLang("en", ["pt-BR"])).toBe("en");
    expect(detectLang("pt-BR", ["en-US"])).toBe("pt-BR");
});

test("any Portuguese maps to pt-BR, in the visitor's order", () => {
    expect(detectLang(null, ["pt-PT"])).toBe("pt-BR");
    expect(detectLang(null, ["pt-BR", "en"])).toBe("pt-BR");
    expect(detectLang(null, ["fr", "en-GB", "pt-BR"])).toBe("en");
});

test("unknown or missing languages fall back to English", () => {
    expect(detectLang("de", ["de", "fr"])).toBe("en");
    expect(detectLang(null, [])).toBe("en");
});

// functions and arrays are leaves: only their presence and type have to match
const shape = v => v && typeof v === "object" && !Array.isArray(v)
    ? Object.fromEntries(Object.keys(v).sort().map(k => [k, shape(v[k])]))
    : Array.isArray(v) ? `array:${v.length}` : typeof v;

test("pt-BR has exactly the same keys as en", () => {
    expect(shape(DICTS["pt-BR"])).toEqual(shape(DICTS.en));
});
