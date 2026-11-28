import { RiDownloadLine } from "react-icons/ri";
import { DISCORD_URL, RELEASES_URL } from "../releases";
import CodeBlock from "./CodeBlock";

const MEMORY = "-Xms4G -Xmx4G";

/** The launch line for the chosen Java; Java 8 can't read @argfiles and doesn't need the flags. */
export function launchTokens(java, jarName) {
    return java === "21"
        ? ["java", "-Dfile.encoding=UTF-8", MEMORY, "@java9args.txt", "-Dfml.queryResult=confirm", "-jar", jarName]
        : ["java", "-Dfile.encoding=UTF-8", MEMORY, "-Dfml.queryResult=confirm", "-jar", jarName];
}

const Btn = ({ href, children }) => (
    <a href={href} target="_blank" rel="noreferrer"
       className="inline-flex items-center gap-3 mt-4 px-5 py-3 rounded-xl bg-base-gray text-light-green hover:bg-gray hover:text-green font-functional font-bold transition-colors">
        {children}<RiDownloadLine/>
    </a>
);

const Code = ({ children }) => <code className="font-mono text-[0.9em] px-1.5 py-0.5 rounded bg-bright-gray text-base-gray break-all">{children}</code>;

const ARG_DOCS = {
    "java": <>The Java that runs the server. If <Code>java -version</Code> doesn't show the version you picked, put the full path instead, like <Code>"C:\Program Files\Eclipse Adoptium\jdk-21\bin\java.exe"</Code>.</>,
    "-Dfile.encoding=UTF-8": <>Reads and writes configs, chat and plugin files as UTF-8, so accents and symbols don't turn into <Code>?</Code>.</>,
    [MEMORY]: <>Starting (<Code>Xms</Code>) and maximum (<Code>Xmx</Code>) memory. Keep both equal and leave a few GB free for the operating system. Modpacks usually want 6G or more.</>,
    "@java9args.txt": <>Loads every flag inside <Code>java9args.txt</Code>. They open up Java internals that Forge 1.7.10 still reaches into. Java 9+ only.</>,
    "-Dfml.queryResult=confirm": <>Auto-answers Forge's “are you sure?” console question, such as missing blocks after a mod is removed, so the server never hangs waiting for you. It removes those blocks, so back up your world first.</>,
    "-jar": <>Tells Java the next word is the server jar to run.</>,
};

/**
 * The tutorial for one Java flavour. Each step lists the files it adds to the folder and an
 * optional illustration panel; the scene for a step is everything added up to it.
 */
export function buildSteps(java, { staging, mods }) {
    const jarName = staging?.jarName ?? "Crucible-1.7.10-staging-<build>-server.jar";
    const tokens = launchTokens(java, jarName);
    const script = `${tokens.join(" ")}\nPAUSE`;
    const j21 = java === "21";

    const steps = [
        {
            id: "folder",
            title: "Create an empty folder",
            adds: [],
            body: <p>Make a new folder anywhere on your machine, like <Code>crucible-server</Code>. Everything from the next steps goes in it, and the server keeps its worlds, configs and logs there too.</p>,
        },
        {
            id: "jar",
            title: "Download the latest staging build",
            adds: [{ name: jarName, kind: "jar" }],
            body: <>
                <p>The staging build is the newest Crucible and the one we recommend. Drop the jar into your folder as is.</p>
                <Btn href={staging?.jar ?? RELEASES_URL}>{staging ? staging.jarName : "Open releases"}</Btn>
            </>,
        },
        j21 && {
            id: "args",
            title: "Download java9args.txt",
            adds: [{ name: "java9args.txt", kind: "txt" }],
            body: <>
                <p>It ships with every release and holds the JVM flags Crucible needs on Java 9 and newer. Put it <strong>next to the jar</strong>, in the same folder.</p>
                <Btn href={staging?.java9args ?? RELEASES_URL}>java9args.txt</Btn>
            </>,
        },
        j21 && {
            id: "mods",
            title: "Add the two helper mods",
            adds: [
                { name: "mods", kind: "folder" },
                { name: mods.unimixins.name ?? "+unimixins-all-1.7.10-<version>.jar", kind: "mod", parent: "mods" },
                { name: mods.lwjgl3ify.name ?? "lwjgl3ify-<version>.jar", kind: "mod", parent: "mods" },
            ],
            body: <>
                <p>Create a <Code>mods</Code> folder and put these two jars in it. lwjgl3ify lets 1.7.10 run on modern Java, and UniMixins provides the mixin support it depends on. Grab the plain files, not the <Code>-dev</Code>, <Code>-api</Code> or <Code>forgePatches</Code> variants.</p>
                <div className="flex flex-wrap gap-3">
                    <Btn href={mods.unimixins.url}>UniMixins (all)</Btn>
                    <Btn href={mods.lwjgl3ify.url}>lwjgl3ify</Btn>
                </div>
            </>,
        },
        {
            id: "bat",
            title: "Create start.bat",
            adds: [{ name: "start.bat", kind: "bat" }],
            panel: { type: "editor", text: script },
            body: <>
                <p>Create a text file named <Code>start.bat</Code> (check the name doesn't end in <Code>.txt</Code>) and paste this in:</p>
                <CodeBlock code={script}/>
                <p className="mt-3 text-light-gray">On Linux or macOS, save the first line alone as <Code>start.sh</Code> and run <Code>chmod +x start.sh</Code>.</p>
            </>,
        },
        {
            id: "explain",
            title: "What that line does",
            adds: [],
            panel: { type: "args", tokens },
            body: <dl className="flex flex-col gap-3">
                {tokens.filter(t => ARG_DOCS[t]).map(t => (
                    <div key={t}>
                        <dt className="font-mono font-semibold text-base-gray">{t}</dt>
                        <dd className="text-light-gray">{ARG_DOCS[t]}</dd>
                    </div>
                ))}
                <div>
                    <dt className="font-mono font-semibold text-base-gray">PAUSE</dt>
                    <dd className="text-light-gray">Keeps the window open after the server stops, so you can read any error before it closes.</dd>
                </div>
            </dl>,
        },
        {
            id: "eula",
            title: "Run it once and accept the EULA",
            adds: [
                { name: "libraries", kind: "folder" },
                { name: "eula.txt", kind: "txt" },
            ],
            panel: {
                type: "terminal", lines: [
                    { text: "> start.bat" },
                    { text: "[Crucible] Downloading libraries..." },
                    { text: "You need to agree to the EULA in order to run the server.", tone: "warn" },
                    { text: "Press any key to continue . . ." },
                ],
            },
            body: <p>Double-click <Code>start.bat</Code>. The first boot downloads the libraries Crucible needs, then stops and asks you to accept Minecraft's EULA. Open <Code>eula.txt</Code>, change <Code>eula=false</Code> to <Code>eula=true</Code> and save.</p>,
        },
        {
            id: "run",
            title: "Start the server",
            adds: [
                { name: "world", kind: "folder" },
                { name: "plugins", kind: "folder" },
                { name: "server.properties", kind: "txt" },
            ],
            panel: {
                type: "terminal", lines: [
                    { text: "> start.bat" },
                    { text: "Forge Mod Loader has successfully loaded mods" },
                    { text: "Preparing level \"world\"" },
                    { text: "Done! For help, type \"help\" or \"?\"", tone: "ok" },
                ],
            },
            body: <>
                <p>Run <Code>start.bat</Code> again. Once you see <Code>Done!</Code>, join with your usual 1.7.10 client{j21 ? ". Players don't need Java 21; any Java 8 client still connects" : ""}.</p>
                <p className="mt-3">Forge mods go in <Code>mods</Code> and Bukkit plugins in <Code>plugins</Code>. Stuck? Ask us on <a href={DISCORD_URL} target="_blank" rel="noreferrer" className="underline decoration-green decoration-2 underline-offset-4">Discord</a>.</p>
            </>,
        },
    ].filter(Boolean);

    const seen = [];
    return steps.map(step => {
        seen.push(...step.adds);
        return { ...step, scene: { id: step.id, files: [...seen], fresh: step.adds.map(f => f.name), panel: step.panel } };
    });
}
