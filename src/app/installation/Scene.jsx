import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { FaCoffee, FaExternalLinkAlt, FaFileAlt, FaFolder, FaFolderOpen, FaFolderPlus, FaGithub, FaMousePointer, FaPuzzlePiece, FaTag, FaTerminal } from "react-icons/fa";
import { SiGnubash } from "react-icons/si";
import { useLang } from "../i18n/i18n";

const ICONS = {
    root: [FaFolder, "text-amber"],
    folder: [FaFolder, "text-amber"],
    jar: [FaCoffee, "text-green"],
    mod: [FaPuzzlePiece, "text-bright-green"],
    txt: [FaFileAlt, "text-bright-gray"],
    bat: [SiGnubash, "text-light-green"],
};

function FileIcon({ kind }) {
    const [Icon, color] = ICONS[kind];
    return <Icon className={`${color} shrink-0`}/>;
}

/* ---------- left: the server folder ---------- */

function FileRow({ file, fresh, indent }) {
    return (
        <motion.li
            layout
            initial={fresh ? { opacity: 0, scale: 0.6 } : false}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
            data-drop={file.kind === "folder" ? file.name : undefined}
            className={`flex items-center gap-3 px-3 py-1.5 rounded-lg font-mono text-xs md:text-sm ${indent ? 'ml-7' : ''} ${fresh ? 'bg-gray ring-2 ring-green' : ''}`}
        >
            <FileIcon kind={file.kind}/>
            <span className="text-bright-gray truncate">{file.name}</span>
        </motion.li>
    );
}

function FolderPane({ created, files, fresh }) {
    const { t } = useLang();
    if (!created) {
        return (
            <div data-drop="root" className="h-full min-h-56 rounded-2xl border-2 border-dashed border-muted flex items-center justify-center text-muted font-functional italic">
                {t.scene.empty}
            </div>
        );
    }
    const top = files.filter(f => !f.parent);
    return (
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                    data-drop="root" className="h-full min-h-56 rounded-2xl bg-dark-gray border border-gray overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-2.5 bg-base-gray border-b border-gray text-amber font-mono text-sm">
                <FaFolderOpen/> crucible-server
            </div>
            <ul className="p-2 flex flex-col gap-0.5">
                <AnimatePresence initial={false}>
                    {top.flatMap(f => [
                        <FileRow key={f.name} file={f} fresh={fresh.includes(f.name)}/>,
                        ...files.filter(c => c.parent === f.name).map(c =>
                            <FileRow key={`${f.name}/${c.name}`} file={c} indent fresh={fresh.includes(c.name)}/>),
                    ])}
                </AnimatePresence>
            </ul>
        </motion.div>
    );
}

/* ---------- right: where each file comes from ---------- */

const pickRing = on => on ? 'ring-2 ring-green bg-gray' : '';

function NewFolderSource({ picking }) {
    const { t } = useLang();
    return (
        <div className="h-full min-h-56 rounded-2xl bg-light-gray/40 border border-gray p-6 flex items-center justify-center">
            <div className="rounded-lg bg-surface shadow-xl py-1.5 w-52 font-functional text-sm text-ink">
                <p className="px-4 py-1.5 text-muted">{t.scene.view}</p>
                <p className="px-4 py-1.5 text-muted">{t.scene.sortBy}</p>
                <p className="px-4 py-1.5 border-t border-line">{t.scene.newItem}</p>
                <p data-src="new-folder" className={`mx-1 px-3 py-1.5 rounded flex items-center gap-2 ${picking === 'new-folder' ? 'bg-bright-green text-base-gray' : ''}`}>
                    <FaFolderPlus className="text-amber"/> {t.scene.folder}
                </p>
            </div>
        </div>
    );
}

function GitHubCard({ card, picking }) {
    const { t } = useLang();
    return (
        <div className="rounded-xl bg-surface border border-line overflow-hidden text-ink">
            <div className="flex items-center gap-2 px-3 py-2 bg-base-gray text-white text-xs font-functional">
                <FaGithub className="text-base shrink-0"/> <span className="truncate">{card.repo} <span className="text-bright-gray/75">{t.scene.releases}</span></span>
                {card.link &&
                    <a href={card.link} target="_blank" rel="noreferrer"
                       className="ml-auto shrink-0 flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-green text-base-gray font-bold hover:bg-light-green">
                        {t.scene.viewOnGitHub} <FaExternalLinkAlt className="text-[10px]"/>
                    </a>}
            </div>
            <div className="p-3">
                <p className="flex items-center gap-2 font-functional font-bold text-sm">
                    <FaTag className="text-muted"/> {card.tag}
                    {card.prerelease && <span className="px-1.5 rounded-full border border-warn text-warn text-[10px]">{t.scene.prerelease}</span>}
                    {card.tag === "latest" && <span className="px-1.5 rounded-full border border-ok text-ok text-[10px]">{t.scene.latest}</span>}
                </p>
                <p className="mt-2 mb-1 text-xs font-functional font-bold text-muted">{t.scene.assets}</p>
                <ul className="flex flex-col gap-0.5">
                    {card.assets.map(a => (
                        <li key={a.name} data-src={a.src}
                            className={`flex items-center gap-2 px-2 py-1 rounded font-mono text-[11px] md:text-xs ${picking && picking === a.src ? 'ring-2 ring-green bg-bright-green text-base-gray' : a.src ? 'text-ink' : 'text-muted'}`}>
                            <FaFileAlt className="shrink-0 opacity-60"/><span className="truncate">{a.name}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}

function Typewriter({ text }) {
    const reduce = useReducedMotion();
    const [shown, setShown] = useState(reduce ? text.length : 0);
    useEffect(() => setShown(reduce ? text.length : 0), [text, reduce]);
    useEffect(() => {
        if (shown >= text.length) return;
        const id = setTimeout(() => setShown(n => n + 2), 18);
        return () => clearTimeout(id);
    }, [shown, text]);
    return (
        <pre className="font-mono text-xs text-bright-green whitespace-pre-wrap break-all">
            {text.slice(0, shown)}<span className="animate-pulse text-green">▌</span>
        </pre>
    );
}

function Window({ title, icon, src, picking, children }) {
    return (
        <div className="rounded-2xl bg-dark-gray border border-gray overflow-hidden">
            <div data-src={src} className={`flex items-center gap-2 px-4 py-2 bg-base-gray text-bright-gray font-mono text-xs ${pickRing(picking && picking === src)}`}>
                {icon} {title}
            </div>
            <div className="p-4">{children}</div>
        </div>
    );
}

function ConsoleSource({ lines, eula }) {
    return (
        <div className="flex flex-col gap-3">
            <Window title="console" icon={<FaTerminal/>}>
                <div className="font-mono text-xs space-y-1">
                    {lines.map((line, i) => (
                        <motion.p key={line.text} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 * i }}
                                  className={line.tone === 'ok' ? 'text-green' : line.tone === 'warn' ? 'text-amber' : 'text-bright-gray'}>
                            {line.text}
                        </motion.p>
                    ))}
                </div>
            </Window>
            {eula &&
                <Window title="eula.txt" icon={<FaFileAlt/>}>
                    <p className="font-mono text-xs text-bright-gray">
                        eula=<Swap from="false" to="true" delay={2600}/>
                    </p>
                </Window>}
        </div>
    );
}

function Swap({ from, to, delay }) {
    const [done, setDone] = useState(false);
    useEffect(() => {
        const id = setTimeout(() => setDone(true), delay);
        return () => clearTimeout(id);
    }, [delay]);
    return <span className={`transition-colors ${done ? 'text-green' : 'text-amber'}`}>{done ? to : from}</span>;
}

function Source({ source, picking }) {
    switch (source.type) {
        case "newFolder": return <NewFolderSource picking={picking}/>;
        case "github": return <div className="flex flex-col gap-3">{source.cards.map(c => <GitHubCard key={c.repo} card={c} picking={picking}/>)}</div>;
        case "editor": return <Window title="start.bat" icon={<SiGnubash/>} src="editor" picking={picking}><Typewriter text={source.text}/></Window>;
        case "console": return <ConsoleSource {...source}/>;
        default: return null;
    }
}

/* ---------- the drag between them ---------- */

function center(el, box) {
    const a = el.getBoundingClientRect(), b = box.getBoundingClientRect();
    return { x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2 };
}

/**
 * Plays one stage: highlights each file at its source, flies a copy into the folder, then
 * lists it there. Restarts whenever the stage or `replay` changes.
 */
function useStageTimeline(stage, boxRef, replay) {
    const reduce = useReducedMotion();
    // don't play the first stage while the visitor is still reading the quick guide above
    const seen = useInView(boxRef, { once: true, amount: 0.5 });
    const [dropped, setDropped] = useState([]);
    const [picking, setPicking] = useState(null);
    const [flight, setFlight] = useState(null);

    useEffect(() => {
        let cancelled = false;
        const timers = [];
        const wait = ms => new Promise(r => timers.push(setTimeout(r, reduce ? 0 : ms)));
        setDropped([]); setPicking(null); setFlight(null);
        if (!seen) return;
        const play = async () => {
            await wait(stage.lead ?? 400);
            for (const file of stage.drops) {
                if (cancelled) return;
                const box = boxRef.current;
                // Both ends may not be rendered yet: the previous source may still be leaving,
                // and a folder dropped a moment ago (mods) isn't in the DOM until React commits.
                const find = async sel => {
                    for (let tries = 0; tries < 30 && !cancelled; tries++) {
                        const el = box?.querySelector(sel);
                        if (el) return el;
                        await wait(50);
                    }
                    return null;
                };
                const src = file.from && await find(`[data-src="${file.from}"]`);
                const dst = src && await find(`[data-drop="${file.parent ?? "root"}"]`);
                if (src && dst && !reduce) {
                    setPicking(file.from);
                    await wait(450);
                    if (cancelled) return;
                    setFlight({ file, from: center(src, box), to: center(dst, box) });
                    await wait(800);
                    if (cancelled) return;
                    setFlight(null); setPicking(null);
                } else {
                    await wait(300);
                    if (cancelled) return;
                }
                setDropped(d => [...d, file.name]);
            }
        };
        play().catch(err => {
            // a broken animation must not hide the files: show the stage's end state instead
            console.error(err);
            if (cancelled) return;
            setFlight(null); setPicking(null);
            setDropped(stage.drops.map(f => f.name));
        });
        return () => { cancelled = true; timers.forEach(clearTimeout); };
    }, [stage, boxRef, replay, reduce, seen]);

    return { dropped, picking, flight };
}

export default function Scene({ stages, index, replay }) {
    const boxRef = useRef(null);
    const stage = stages[index];
    const { dropped, picking, flight } = useStageTimeline(stage, boxRef, replay);

    const before = stages.slice(0, index).flatMap(s => s.drops);
    const now = stage.drops.filter(f => dropped.includes(f.name));
    const all = [...before, ...now];
    const created = all.some(f => f.kind === "root");

    return (
        <div ref={boxRef} className="relative grid md:grid-cols-2 gap-4 md:gap-8">
            <FolderPane created={created} files={all.filter(f => f.kind !== "root")} fresh={now.map(f => f.name)}/>
            <AnimatePresence mode="wait">
                <motion.div key={`${stage.id}-${replay}`} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}
                            transition={{ duration: 0.3 }} className="md:order-last order-first">
                    <Source source={stage.source} picking={picking}/>
                </motion.div>
            </AnimatePresence>

            {flight &&
                <motion.div
                    className="absolute left-0 top-0 z-10 pointer-events-none"
                    initial={{ x: flight.from.x, y: flight.from.y, scale: 0.9 }}
                    animate={{ x: [flight.from.x, flight.from.x, flight.to.x], y: [flight.from.y, flight.from.y - 30, flight.to.y], scale: [0.9, 1.1, 0.8] }}
                    transition={{ duration: 0.75, times: [0, 0.2, 1], ease: "easeInOut" }}
                >
                    <div className="-translate-x-1/2 -translate-y-1/2 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-base-gray ring-2 ring-green shadow-2xl font-mono text-xs text-bright-gray whitespace-nowrap max-w-64">
                        <FileIcon kind={flight.file.kind}/><span className="truncate">{flight.file.name}</span>
                    </div>
                    <FaMousePointer className="absolute left-2 top-1 text-white text-xl drop-shadow"/>
                </motion.div>}
        </div>
    );
}
