import { describe, expect, it } from "vitest";
import { nextScheme } from "./theme";

describe("nextScheme", () => {
    it("pins the opposite of the system scheme when following the system", () => {
        expect(nextScheme(null, false)).toBe("dark");
        expect(nextScheme(null, true)).toBe("light");
    });

    it("drops the override when toggling back to the system scheme", () => {
        expect(nextScheme("dark", false)).toBeNull();
        expect(nextScheme("light", true)).toBeNull();
    });

    it("keeps flipping an override that already matches the system", () => {
        // OS moved to dark after the visitor pinned dark: toggling shows light
        expect(nextScheme("dark", true)).toBe("light");
    });
});
