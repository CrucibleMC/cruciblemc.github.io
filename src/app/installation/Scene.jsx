import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { FaCoffee, FaFileAlt, FaFolder, FaFolderOpen, FaPuzzlePiece, FaTerminal } from "react-icons/fa";
import { SiGnubash } from "react-icons/si";

const ICONS = {
    folder: [FaFolder, "text-amber"],
    jar: [FaCoffee, "text-green"],
    mod: [FaPuzzlePiece, "text-bright-green"],
    txt: [FaFileAlt, "text-bright-gray"],
    bat: [SiGnubash, "text-light-green"],
};

/** A file row; rows named in `fresh` drop in from above, as if thrown into the folder. */
function FileRow({ file, fresh, indent }) {
    const [Icon, color] = ICONS[file.kind];
    const reduce = useReducedMotion();
    return (
        <motion.li
            layout
            initial={fresh && !reduce ? { opacity: 0, y: -90, scale: 0.6, rotate: -12 } : false}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            className={`flex items-center gap-3 px-3 py-2 rounded-lg font-mono text-sm md:text-base ${indent ? 'ml-8' : ''} ${fresh ? 'bg-gray ring-2 ring-green' : ''}`}
        >
            <Icon className={`${color} shrink-0 text-lg`}/>
            <span className="text-bright-gray truncate">{file.name}</span>
            {fresh && <span className="ml-auto text-xs font-functional font-bold text-green">NEW</span>}
        </motion.li>
    );
}

/** Types `text` one character at a time, restarting whenever the text changes. */
function Typewriter({ text }) {
    const reduce = useReducedMotion();
    const [shown, setShown] = useState(0);
    useEffect(() => {
        if (reduce) return setShown(text.length);
        setShown(0);
        const id = setInterval(() => setShown(n => (n >= text.length ? (clearInterval(id), n) : n + 2)), 18);
        return () => clearInterval(id);
    }, [text, reduce]);
    return (
        <pre className="font-mono text-xs md:text-sm text-bright-green whitespace-pre-wrap break-all">
            {text.slice(0, shown)}<span className="animate-pulse text-green">▌</span>
        </pre>
    );
}

/** Lights each command token in turn, so the reader's eye follows the explanation list. */
function CommandTokens({ tokens }) {
    const [lit, setLit] = useState(0);
    useEffect(() => {
        const id = setInterval(() => setLit(i => (i + 1) % tokens.length), 1400);
        return () => clearInterval(id);
    }, [tokens.length]);
    return (
        <p className="font-mono text-xs md:text-sm leading-7 break-all">
            {tokens.map((t, i) => (
                <motion.span key={t} animate={{ opacity: i === lit ? 1 : 0.45 }}
                             className={`px-1 rounded ${i === lit ? 'bg-green text-base-gray' : 'text-bright-gray'}`}>
                    {t}
                </motion.span>
            ))}
        </p>
    );
}

function Terminal({ lines }) {
    return (
        <div className="font-mono text-xs md:text-sm space-y-1">
            {lines.map((line, i) => (
                <motion.p key={line.text} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.35 * i }}
                          className={line.tone === 'ok' ? 'text-green' : line.tone === 'warn' ? 'text-amber' : 'text-bright-gray'}>
                    {line.text}
                </motion.p>
            ))}
        </div>
    );
}

const PANEL_TITLE = { editor: "start.bat", args: "what each part means", terminal: "server console" };

/**
 * The server folder as it looks after a step: files already there sit still, the step's new
 * files fly in, and an optional panel (editor, command breakdown, console) shows below it.
 */
export default function Scene({ scene }) {
    const top = scene.files.filter(f => !f.parent);
    const folderBounce = scene.fresh.length;
    return (
        <div className="flex flex-col gap-4 w-full">
            <div className="rounded-2xl bg-dark-gray shadow-2xl overflow-hidden border border-gray">
                <div className="flex items-center gap-2 px-4 py-3 bg-base-gray border-b border-gray">
                    <span className="w-3 h-3 rounded-full bg-light-gray"/>
                    <span className="w-3 h-3 rounded-full bg-light-gray"/>
                    <span className="w-3 h-3 rounded-full bg-light-gray"/>
                    <motion.span key={folderBounce + scene.id} initial={{ scale: 1.4 }} animate={{ scale: 1 }}
                                 className="ml-3 flex items-center gap-2 text-amber font-mono text-sm">
                        {scene.files.length ? <FaFolderOpen/> : <FaFolder/>} crucible-server
                    </motion.span>
                </div>
                <ul className="p-3 min-h-40 flex flex-col gap-1">
                    <AnimatePresence initial={false} mode="popLayout">
                        {top.flatMap(f => [
                            <FileRow key={f.name} file={f} fresh={scene.fresh.includes(f.name)}/>,
                            ...scene.files.filter(c => c.parent === f.name).map(c =>
                                <FileRow key={`${f.name}/${c.name}`} file={c} indent fresh={scene.fresh.includes(c.name)}/>),
                        ])}
                    </AnimatePresence>
                    {!scene.files.length &&
                        <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="m-auto text-light-gray font-functional italic">
                            empty folder
                        </motion.li>}
                </ul>
            </div>

            <AnimatePresence mode="wait">
                {scene.panel &&
                    <motion.div key={scene.panel.type + scene.id}
                                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                                className="rounded-2xl bg-dark-gray border border-gray overflow-hidden">
                        <div className="flex items-center gap-2 px-4 py-2 bg-base-gray text-light-gray font-mono text-xs">
                            <FaTerminal/> {PANEL_TITLE[scene.panel.type]}
                        </div>
                        <div className="p-4">
                            {scene.panel.type === 'editor' && <Typewriter text={scene.panel.text}/>}
                            {scene.panel.type === 'args' && <CommandTokens tokens={scene.panel.tokens}/>}
                            {scene.panel.type === 'terminal' && <Terminal lines={scene.panel.lines}/>}
                        </div>
                    </motion.div>}
            </AnimatePresence>
        </div>
    );
}
