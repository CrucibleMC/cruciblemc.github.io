import { useEffect, useState } from "react";

export const PROJECT_URL = "https://github.com/CrucibleMC/Crucible";
export const RELEASES_URL = `${PROJECT_URL}/releases`;
export const DISCORD_URL = "https://discord.gg/jWSTJ4d";

const API_URL = "https://api.github.com/repos/CrucibleMC/Crucible/releases?per_page=100";

/** Maps a GitHub release to what the site shows; pre-releases are the automatic "Staging" builds. */
export function toVersion(release) {
    const published = new Date(release.published_at);
    return {
        id: release.id,
        name: "Crucible 1.7.10",
        type: release.prerelease ? "Staging" : "Release",
        version: release.tag_name,
        published,
        date: published.toLocaleDateString(),
        url: release.html_url ?? RELEASES_URL,
        jarName: release.assets?.find(a => a.name?.endsWith("-server.jar"))?.name,
    };
}

/**
 * Newest staging (the recommended build) and newest stable release; either may be undefined.
 * Entries without a tag or a valid publish date are skipped rather than breaking the page.
 */
export function pickDownloads(releases) {
    const versions = releases
        .filter(r => r?.tag_name && r.target_commitish !== "reflux" && !r.draft)
        .map(toVersion)
        .filter(v => !isNaN(v.published))
        .sort((a, b) => b.published - a.published);
    return {
        staging: versions.find(v => v.type === "Staging"),
        release: versions.find(v => v.type === "Release"),
    };
}

let request;

// One request per page load, shared by every component that asks. Any failure (offline,
// rate limit, malformed answer) resolves to "nothing found" and the UI falls back to links.
function fetchDownloads() {
    request ??= fetch(API_URL)
        .then(r => {
            if (!r.ok) throw new Error(`GitHub API answered ${r.status}`);
            return r.json();
        })
        .then(data => pickDownloads(Array.isArray(data) ? data : []))
        .catch(err => {
            console.error(err);
            return pickDownloads([]);
        });
    return request;
}

/** null while loading, then {staging, release}. */
export function useDownloads() {
    const [downloads, setDownloads] = useState(null);
    useEffect(() => {
        fetchDownloads().then(setDownloads);
    }, []);
    return downloads;
}
