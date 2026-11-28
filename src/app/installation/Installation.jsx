import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { FaArrowLeft, FaArrowRight, FaJava, FaRedo } from "react-icons/fa";
import Layout from "../Layout";
import { RELEASES_URL, useDownloads } from "../releases";
import CodeBlock from "./CodeBlock";
import Scene from "./Scene";
import { buildStages, Code, launchScript, MODS } from "./steps";

const CHOICES = {
    "8": { title: "Java 8", tagline: "Classic, fewest steps", jdk: "https://adoptium.net/temurin/releases/?version=8" },
    "21": { title: "Java 21+", tagline: "Modern Java, faster server", jdk: "https://adoptium.net/temurin/releases/?version=21" },
};

const hashChoice = () => ({ "#java8": "8", "#java21": "21" })[window.location.hash] ?? null;
const link = "underline decoration-green decoration-2 underline-offset-4";

function ChoiceCard({ id, selected, onPick }) {
    const c = CHOICES[id];
    return (
        <motion.button onClick={() => onPick(id)} whileHover={{ y: -6 }} whileTap={{ scale: 0.98 }} aria-pressed={selected}
                       className={`text-left flex-1 rounded-3xl p-6 md:p-10 transition-colors cursor-pointer ${selected ? 'bg-base-gray ring-4 ring-green' : 'bg-gray hover:bg-base-gray'}`}>
            <div className="flex items-center gap-4">
                <FaJava className="text-5xl md:text-7xl text-green"/>
                <div>
                    <h2 className="font-display text-white text-3xl md:text-5xl tracking-wide">{c.title}</h2>
                    <p className="font-functional text-bright-green text-lg md:text-xl font-bold">{c.tagline}</p>
                </div>
            </div>
        </motion.button>
    );
}

function QuickGuide({ java, staging }) {
    const j21 = java === "21";
    const jarName = staging?.jarName ?? "Crucible-1.7.10-staging-xxxxxxx-server.jar";
    return (
        <div className="rounded-2xl bg-white border border-bright-gray shadow-sm p-6 md:p-8 font-functional text-gray text-lg">
            <h2 className="font-display text-base-gray text-2xl md:text-3xl tracking-wide mb-4">Quick guide</h2>
            <ol className="list-decimal pl-6 flex flex-col gap-1.5">
                <li>Download the latest staging jar from <a href={RELEASES_URL} target="_blank" rel="noreferrer" className={link}>GitHub</a>.</li>
                <li>Put it in an empty folder.</li>
                {j21 && <li>Put <Code>java9args.txt</Code> (same release) next to it.</li>}
                <li>Create <Code>start.bat</Code>:</li>
            </ol>
            <CodeBlock code={launchScript(java, jarName)}/>
            <ol start={j21 ? 5 : 4} className="list-decimal pl-6 mt-3">
                <li>Run it, set <Code>eula=true</Code> in <Code>eula.txt</Code>, run again.</li>
            </ol>
            {j21 &&
                <p className="mt-4 pt-4 border-t border-bright-gray">
                    <span className="font-bold text-base-gray">Optional:</span> add{' '}
                    {Object.values(MODS).map((m, i) => <span key={m.repo}>{i ? ' and ' : ''}<a href={`https://github.com/${m.repo}/releases/latest`} target="_blank" rel="noreferrer" className={link}>{m.label}</a></span>)}
                    {' '}to <Code>mods</Code>.
                </p>}
        </div>
    );
}

function Stepper({ java }) {
    const downloads = useDownloads();
    const stages = useMemo(() => buildStages(java, { staging: downloads?.staging }), [java, downloads]);
    const [index, setIndex] = useState(0);
    const [replay, setReplay] = useState(0);
    const stage = stages[index];
    const go = i => setIndex(Math.max(0, Math.min(stages.length - 1, i)));

    useEffect(() => {
        const onKey = e => {
            if (e.key === "ArrowRight") setIndex(i => Math.min(stages.length - 1, i + 1));
            if (e.key === "ArrowLeft") setIndex(i => Math.max(0, i - 1));
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [stages.length]);

    return (
        <div className="rounded-3xl bg-bright-gray/60 p-4 md:p-8">
            <ol className="flex flex-wrap gap-2 mb-6">
                {stages.map((s, i) => (
                    <li key={s.id}>
                        <button onClick={() => go(i)} aria-current={i === index ? "step" : undefined}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-full font-functional font-bold text-sm transition-colors ${i === index ? 'bg-green text-base-gray' : i < index ? 'bg-base-gray text-light-green' : 'bg-white text-light-gray hover:text-base-gray'}`}>
                            <span>{i + 1}</span>
                            <span className="hidden md:inline">{s.title}</span>
                        </button>
                    </li>
                ))}
            </ol>

            <AnimatePresence mode="wait">
                <motion.div key={stage.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-6 min-h-28">
                    <h3 className="font-display text-base-gray text-2xl md:text-4xl tracking-wide mb-2 flex items-center gap-3 flex-wrap">
                        Stage {index + 1}: {stage.title}
                        {stage.optional && <span className="font-functional text-sm px-2 py-0.5 rounded-md bg-amber text-base-gray">OPTIONAL</span>}
                    </h3>
                    <div className="font-functional text-gray text-lg">{stage.body}</div>
                </motion.div>
            </AnimatePresence>

            <Scene stages={stages} index={index} replay={replay}/>

            <div className="flex items-center justify-between mt-6 font-functional font-bold">
                <button onClick={() => go(index - 1)} disabled={index === 0}
                        className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-base-gray disabled:opacity-30 hover:bg-bright-gray">
                    <FaArrowLeft/> Back
                </button>
                <button onClick={() => setReplay(r => r + 1)} className="flex items-center gap-2 text-light-gray hover:text-base-gray" aria-label="Replay animation">
                    <FaRedo/> <span className="hidden md:inline">Replay</span>
                </button>
                <button onClick={() => go(index + 1)} disabled={index === stages.length - 1}
                        className="flex items-center gap-2 px-5 py-3 rounded-xl bg-base-gray text-light-green disabled:opacity-30 hover:bg-gray">
                    Next <FaArrowRight/>
                </button>
            </div>
        </div>
    );
}

function Tutorial({ java }) {
    const downloads = useDownloads();
    const c = CHOICES[java];
    return (
        <section id="guide" className="container w-11/12 md:w-full xl:max-w-[1200px] mx-auto pb-24 flex flex-col gap-8">
            <QuickGuide java={java} staging={downloads?.staging}/>
            <p className="font-functional text-gray text-lg">
                <strong className="text-base-gray">Before you start:</strong> install{' '}
                <a href={c.jdk} target="_blank" rel="noreferrer" className={link}>{c.title}</a>.
            </p>
            <Stepper java={java}/>
        </section>
    );
}

export default function Installation() {
    const [java, setJava] = useState(hashChoice);

    useEffect(() => {
        const sync = () => setJava(hashChoice());
        window.addEventListener("hashchange", sync);
        return () => window.removeEventListener("hashchange", sync);
    }, []);

    const pick = id => {
        history.replaceState(null, "", `#java${id}`);
        setJava(id);
        requestAnimationFrame(() => document.getElementById("guide")?.scrollIntoView({ behavior: "smooth" }));
    };

    return (
        <Layout>
            <section className="animate-appear container w-11/12 md:w-full xl:max-w-[1200px] mx-auto py-12 md:py-20">
                <h1 className="font-display text-base-gray text-4xl md:text-7xl tracking-wide">Installation</h1>
                <p className="font-functional text-light-gray text-xl md:text-2xl mt-4 mb-10">Which Java will your server run on?</p>
                <div className="flex flex-col md:flex-row gap-6 md:gap-10">
                    {Object.keys(CHOICES).map(id => <ChoiceCard key={id} id={id} selected={java === id} onPick={pick}/>)}
                </div>
            </section>
            {java && <Tutorial key={java} java={java}/>}
        </Layout>
    );
}
