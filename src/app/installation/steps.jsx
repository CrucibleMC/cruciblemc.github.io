import { RiDownloadLine } from "react-icons/ri";
import { FaGithub } from "react-icons/fa";
import { DISCORD_URL, RELEASES_URL } from "../releases";
import CodeBlock from "./CodeBlock";

/** start.bat for the chosen Java; Java 8 can't read @argfiles and doesn't need the flags. */
export function launchScript(java, jarName) {
    const args = java === "21" ? " @java9args.txt" : "";
    return `java -Dfile.encoding=UTF-8 -Xms4G -Xmx4G${args} -jar ${jarName}\nPAUSE`;
}

/** Sends the reader to GitHub to download there; the site never serves the jars itself. */
export const GitHubBtn = ({ href, children }) => (
    <a href={href} target="_blank" rel="noreferrer"
       className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-base-gray text-light-green hover:bg-gray hover:text-green font-functional font-bold transition-colors">
        <FaGithub className="shrink-0"/>{children}
    </a>
);

export const Code = ({ children }) => <code className="font-mono text-[0.9em] px-1.5 py-0.5 rounded bg-bright-gray text-base-gray break-all">{children}</code>;

// Mods are named with x.x.x: always take their latest release.
export const MODS = {
    unimixins: { label: "UniMixins", repo: "LegacyModdingMC/UniMixins", jar: "+unimixins-all-1.7.10-x.x.x.jar" },
    lwjgl3ify: { label: "lwjgl3ify", repo: "GTNewHorizons/lwjgl3ify", jar: "lwjgl3ify-x.x.x.jar" },
};
export const releasesOf = repo => `https://github.com/${repo}/releases`;

/** Saves the script as start.bat with Windows line endings. */
export const BatButton = ({ script }) => (
    <a href={`data:application/octet-stream;charset=utf-8,${encodeURIComponent(script.replace(/\n/g, "\r\n"))}`} download="start.bat"
       className="inline-flex items-center gap-3 mt-3 px-5 py-3 rounded-xl bg-base-gray text-light-green hover:bg-gray hover:text-green font-functional font-bold transition-colors">
        Download start.bat<RiDownloadLine/>
    </a>
);

/**
 * The stages of one Java flavour. Each stage names the source shown on the right and the files
 * it drops into the folder on the left, in order: `from` is the source element a file is dragged
 * out of; files without it are created by the server itself and just appear.
 */
export function buildStages(java, { staging }) {
    const j21 = java === "21";
    const jarName = staging?.jarName ?? "Crucible-1.7.10-staging-xxxxxxx-server.jar";
    const script = launchScript(java, jarName);
    const modStage = (key, extraDrops = []) => {
        const m = MODS[key];
        return {
            id: key,
            title: `Add ${m.label}`,
            source: {
                type: "github", cards: [{
                    repo: m.repo, tag: "latest", link: releasesOf(m.repo),
                    assets: [{ name: m.jar, src: key }, { name: m.jar.replace(".jar", "-dev.jar") }],
                }],
            },
            drops: [...extraDrops, { name: m.jar, kind: "mod", parent: "mods", from: key }],
            body: <p>Required on Java 21. Get the latest <Code>{m.jar}</Code> (not <Code>-dev</Code>) into <Code>mods</Code>.</p>,
        };
    };

    return [
        {
            id: "folder",
            title: "Create a folder",
            source: { type: "newFolder" },
            drops: [{ name: "crucible-server", kind: "root", from: "new-folder" }],
            body: <p>An empty folder for your server.</p>,
        },
        {
            id: "download",
            title: j21 ? "Download Crucible and java9args" : "Download Crucible",
            source: {
                type: "github", cards: [{
                    repo: "CrucibleMC/Crucible", tag: staging?.version ?? "staging", prerelease: true, link: staging?.url ?? RELEASES_URL,
                    assets: [
                        { name: jarName, src: "jar" },
                        { name: "java9args.txt", src: j21 ? "java9args" : undefined },
                        { name: "Source code (zip)" },
                    ],
                }],
            },
            drops: [
                { name: jarName, kind: "jar", from: "jar" },
                ...(j21 ? [{ name: "java9args.txt", kind: "txt", from: "java9args" }] : []),
            ],
            body: <>
                <p className="mb-4">{j21 ? "From the latest staging release: the server jar and java9args.txt." : "From the latest staging release: the server jar."}</p>
                <GitHubBtn href={staging?.url ?? RELEASES_URL}>Open the latest staging release on GitHub</GitHubBtn>
            </>,
        },
        j21 && modStage("unimixins", [{ name: "mods", kind: "folder" }]),
        j21 && modStage("lwjgl3ify"),
        {
            id: "bat",
            title: "Create start.bat",
            source: { type: "editor", text: script },
            lead: 1600,
            drops: [{ name: "start.bat", kind: "bat", from: "editor" }],
            body: <>
                <p>Download it, or paste this into a new <Code>start.bat</Code>:</p>
                <CodeBlock code={script}/>
                <p className="mt-2 text-base text-light-gray">If <Code>java</Code> isn't your Java {j21 ? "21" : "8"}, replace it with the full path to its <Code>java.exe</Code>.</p>
                <BatButton script={script}/>
            </>,
        },
        {
            id: "eula",
            title: "Download libraries, accept the EULA",
            source: {
                type: "console", eula: true, lines: [
                    { text: "> start.bat" },
                    { text: "[Crucible] Downloading libraries..." },
                    { text: "You need to agree to the EULA.", tone: "warn" },
                ],
            },
            lead: 1200,
            drops: [{ name: "libraries", kind: "folder" }, { name: "eula.txt", kind: "txt" }],
            body: <p>Run <Code>start.bat</Code> to download the libraries. Then accept the EULA: set <Code>eula=true</Code> in <Code>eula.txt</Code>.</p>,
        },
        {
            id: "run",
            title: "Play",
            source: {
                type: "console", lines: [
                    { text: "> start.bat" },
                    { text: "Preparing level \"world\"" },
                    { text: "Done! For help, type \"help\"", tone: "ok" },
                ],
            },
            lead: 1000,
            drops: [{ name: "world", kind: "folder" }, { name: "plugins", kind: "folder" }, { name: "server.properties", kind: "txt" }],
            body: <p>Run it again and join. Stuck? <a href={DISCORD_URL} target="_blank" rel="noreferrer" className="underline decoration-green decoration-2 underline-offset-4">Ask on Discord</a>.</p>,
        },
    ].filter(Boolean);
}
