import { expect, test } from "vitest";
import { pickDownloads } from "./releases";

const rel = (tag, branch, published_at, assets = [], prerelease = branch !== "master") =>
    ({ id: tag, tag_name: tag, target_commitish: branch, prerelease, published_at, html_url: tag, assets });

test("picks the newest pre-release by publish date and the newest full release, ignoring reflux", () => {
    const { staging, release } = pickDownloads([
        rel("staging-old", "staging", "2026-09-01T20:09:41Z"),
        rel("staging-new", "staging", "2026-09-01T20:19:46Z", [
            { name: "java9args.txt" },
            { name: "Crucible-1.7.10-staging-new-server.jar" },
        ]),
        rel("reflux-v1", "reflux", "2026-12-01T00:00:00Z"),
        rel("v5.4", "master", "2022-09-23T00:00:00Z"),
        rel("staging-on-master", "master", "2023-05-03T00:00:00Z", [], true),
    ]);
    expect(staging.version).toBe("staging-new");
    expect(staging.jarName).toBe("Crucible-1.7.10-staging-new-server.jar");
    expect(staging.url).toBe("staging-new");
    expect(release.version).toBe("v5.4");
});

test("a page with no release of a channel leaves it undefined", () => {
    expect(pickDownloads([])).toEqual({ staging: undefined, release: undefined });
});

test("malformed entries are skipped instead of breaking the page", () => {
    const { staging } = pickDownloads([
        null,
        { tag_name: "no-date", prerelease: true },
        { prerelease: true, published_at: "2026-01-01T00:00:00Z" },
        rel("ok", "staging", "2025-01-01T00:00:00Z"),
    ]);
    expect(staging.version).toBe("ok");
    expect(staging.jarName).toBeUndefined();
});
