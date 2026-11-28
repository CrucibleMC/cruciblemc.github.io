import { useEffect, useState } from "react";

export const PROJECT_URL = "https://github.com/CrucibleMC/Crucible";
export const RELEASES_URL = `${PROJECT_URL}/releases`;
export const DISCORD_URL = "https://discord.gg/jWSTJ4d";

const API_URL = "https://api.github.com/repos/CrucibleMC/Crucible/releases?per_page=100";

const asset = (release, test) => release.assets?.find(a => test(a.name))?.browser_download_url;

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
        url: release.html_url,
        jar: asset(release, n => n.endsWith("-server.jar")),
        jarName: release.assets?.find(a => a.name.endsWith("-server.jar"))?.name,
        java9args: asset(release, n => n === "java9args.txt"),
    };
}

/** Newest staging (the recommended build) and newest stable release; either may be undefined. */
export function pickDownloads(releases) {
    const versions = releases
        .filter(r => r.target_commitish !== "reflux" && !r.draft)
        .map(toVersion)
        .sort((a, b) => b.published - a.published);
    return {
        staging: versions.find(v => v.type === "Staging"),
        release: versions.find(v => v.type === "Release"),
    };
}

let request;

// One request per page load, shared by every component that asks.
function fetchDownloads() {
    request ??= fetch(API_URL)
        .then(r => r.json())
        // A rate-limited API answers with an error object, not a list.
        .then(data => pickDownloads(Array.isArray(data) ? data : []))
        .catch(err => {
            console.error(err);
            return pickDownloads([]);
        });
    return request;
}

/**
 * Direct link and file name of the newest asset of another repo's latest release matching `test`;
 * falls back to that repo's latest-release page while loading or when the API refuses.
 */
export function useLatestAsset(repo, test) {
    const page = `https://github.com/${repo}/releases/latest`;
    const [found, setFound] = useState({ url: page, name: null });
    useEffect(() => {
        fetch(`https://api.github.com/repos/${repo}/releases/latest`)
            .then(r => r.json())
            .then(d => {
                const a = d.assets?.find(x => test(x.name));
                if (a) setFound({ url: a.browser_download_url, name: a.name });
            })
            .catch(console.error);
    }, [repo]); // `test` is a static predicate, so the repo alone keys the request
    return found;
}

/** null while loading, then {staging, release}. */
export function useDownloads() {
    const [downloads, setDownloads] = useState(null);
    useEffect(() => {
        fetchDownloads().then(setDownloads);
    }, []);
    return downloads;
}
