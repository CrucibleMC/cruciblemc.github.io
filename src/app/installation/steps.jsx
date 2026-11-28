import { RiDownloadLine } from "react-icons/ri";
import { FaGithub } from "react-icons/fa";
import { DISCORD_URL, RELEASES_URL } from "../releases";
import CodeBlock from "./CodeBlock";

/** start.bat for the chosen Java; Java 8 can't read @argfiles and doesn't need the flags. */
export function launchScript(java, jarName) {
    const args = java === "21" ? " @java9args.txt" : "";
    return `java -Dfile.encoding=UTF-8 -Xms4G -Xmx4G${args} -Dfml.queryResult=confirm -jar ${jarName}\nPAUSE`;
}

export const Btn = ({ href, children, github }) => (
    <a href={href} target="_blank" rel="noreferrer"
       className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-base-gray text-light-green hover:bg-gray hover:text-green font-functional font-bold transition-colors break-all">
        {github && <FaGithub className="shrink-0"/>}{children}{!github && <RiDownloadLine className="shrink-0"/>}
    </a>
);

export const Code = ({ children }) => <code className="font-mono text-[0.9em] px-1.5 py-0.5 rounded bg-bright-gray text-base-gray break-all">{children}</code>;

// Mods are named with x.x.x: always take their latest release.
export const MODS = {
    unimixins: { label: "UniMixins", repo: "LegacyModdingMC/UniMixins", jar: "+unimixins-all-1.7.10-x.x.x.jar" },
    lwjgl3ify: { label: "lwjgl3ify", repo: "GTNewHorizons/lwjgl3ify", jar: "lwjgl3ify-x.x.x.jar" },
};
const releasesOf = repo => `https://github.com/${repo}/releases/latest`;

/**
 * The stages of one Java flavour. Each stage names the source shown on the right and the files
 * it drops into the folder on the left: `from` is the source element a file is dragged out of;
 * files without it are created by the server itself and just appear.
 */
export function buildStages(java, { staging }) {
    const jarName = staging?.jarName ?? "Crucible-1.7.10-staging-xxxxxxx-server.jar";
    const script = launchScript(java, jarName);
    const crucibleRelease = {
        repo: "CrucibleMC/Crucible",
        tag: staging?.version ?? "staging",
        prerelease: true,
        assets: [
            { name: jarName, src: "jar" },
            { name: "java9args.txt", src: "java9args" },
            { name: "Source code (zip)" },
        ],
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
            id: "jar",
            title: "Download Crucible",
            source: { type: "github", cards: [crucibleRelease] },
            drops: [{ name: jarName, kind: "jar", from: "jar" }],
            body: <>
                <p className="mb-4">Latest staging build, into the folder.</p>
                <Btn href={staging?.jar ?? RELEASES_URL}>Download jar</Btn>
            </>,
        },
        java === "21" && {
            id: "args",
            title: "Download java9args.txt",
            source: { type: "github", cards: [crucibleRelease] },
            drops: [{ name: "java9args.txt", kind: "txt", from: "java9args" }],
            body: <>
                <p className="mb-4">Same release. Put it next to the jar.</p>
                <Btn href={staging?.java9args ?? RELEASES_URL}>Download java9args.txt</Btn>
            </>,
        },
        java === "21" && {
            id: "mods",
            title: "Add the extra mods",
            optional: true,
            source: {
                type: "github", cards: Object.entries(MODS).map(([key, m]) => ({
                    repo: m.repo, tag: "latest", assets: [{ name: m.jar, src: key }, { name: m.jar.replace(".jar", "-dev.jar") }],
                })),
            },
            drops: [
                { name: "mods", kind: "folder" },
                ...Object.entries(MODS).map(([key, m]) => ({ name: m.jar, kind: "mod", parent: "mods", from: key })),
            ],
            body: <>
                <p className="mb-4">Latest of each into <Code>mods</Code>. Skip the <Code>-dev</Code> jars.</p>
                <div className="flex flex-wrap gap-3">
                    {Object.values(MODS).map(m => <Btn key={m.repo} href={releasesOf(m.repo)} github>{m.label}</Btn>)}
                </div>
            </>,
        },
        {
            id: "bat",
            title: "Create start.bat",
            source: { type: "editor", text: script },
            lead: 2000,
            drops: [{ name: "start.bat", kind: "bat", from: "editor" }],
            body: <>
                <p>Paste this into a new <Code>start.bat</Code>:</p>
                <CodeBlock code={script}/>
            </>,
        },
        {
            id: "eula",
            title: "Run and accept the EULA",
            source: {
                type: "console", eula: true, lines: [
                    { text: "> start.bat" },
                    { text: "[Crucible] Downloading libraries..." },
                    { text: "You need to agree to the EULA.", tone: "warn" },
                ],
            },
            lead: 1400,
            drops: [{ name: "libraries", kind: "folder" }, { name: "eula.txt", kind: "txt" }],
            body: <p>Run <Code>start.bat</Code>, then set <Code>eula=true</Code> in <Code>eula.txt</Code>.</p>,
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
            lead: 1200,
            drops: [{ name: "world", kind: "folder" }, { name: "plugins", kind: "folder" }, { name: "server.properties", kind: "txt" }],
            body: <p>Run it again and join. Stuck? <a href={DISCORD_URL} target="_blank" rel="noreferrer" className="underline decoration-green decoration-2 underline-offset-4">Ask on Discord</a>.</p>,
        },
    ].filter(Boolean);
}
