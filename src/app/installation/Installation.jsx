import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { FaArrowLeft, FaArrowRight, FaJava, FaRedo } from "react-icons/fa";
import Layout from "../Layout";
import { useLang, usePageMeta } from "../i18n/i18n";
import { RELEASES_URL, useDownloads } from "../releases";
import CodeBlock from "./CodeBlock";
import Scene from "./Scene";
import { BatButton, buildStages, Code, launchScript, MODS, releasesOf } from "./steps";

const CHOICES = {
    "8": { jdk: "https://adoptium.net/temurin/releases/?version=8" },
    "21": { jdk: "https://adoptium.net/temurin/releases/?version=21" },
};

const hashChoice = () => ({ "#java8": "8", "#java21": "21" })[window.location.hash] ?? null;
const link = "underline decoration-green decoration-2 underline-offset-4";

function ChoiceCard({ id, selected, onPick }) {
    const c = useLang().t.install.choices[id];
    return (
        <motion.button onClick={() => onPick(id)} whileHover={{ y: -6 }} whileTap={{ scale: 0.98 }} aria-pressed={selected}
                       className={`text-left flex-1 rounded-2xl p-5 md:p-6 transition-colors cursor-pointer ${selected ? 'bg-base-gray ring-4 ring-green' : 'bg-gray hover:bg-base-gray'}`}>
            <span className="flex items-center gap-4">
                <FaJava className="text-3xl md:text-4xl text-green" aria-hidden/>
                <span className="flex flex-col">
                    <span className="font-display text-white text-xl md:text-2xl">{c.title}</span>
                    <span className="font-functional text-bright-green text-sm md:text-base font-bold">{c.tagline}</span>
                </span>
            </span>
        </motion.button>
    );
}

function QuickGuide({ java, staging, loaded }) {
    const { t } = useLang();
    const j21 = java === "21";
    const script = launchScript(java, staging?.jarName ?? "Crucible-1.7.10-staging-xxxxxxx-server.jar");
    const ext = href => label => <a href={href} target="_blank" rel="noreferrer" className={link}>{label}</a>;
    return (
        <div className="rounded-2xl bg-surface border border-line shadow-sm p-6 md:p-8 font-functional text-body text-base md:text-lg leading-relaxed">
            <h2 className="font-display text-ink text-xl md:text-2xl mb-4">{t.install.quick}</h2>
            <ol className="list-decimal pl-6 flex flex-col gap-1.5">
                <li>{t.install.q1(j21, ext(staging?.url ?? RELEASES_URL), Code)}</li>
                {j21 && <li>{t.install.q2(ext(releasesOf(MODS.unimixins.repo))(MODS.unimixins.label), ext(releasesOf(MODS.lwjgl3ify.repo))(MODS.lwjgl3ify.label), Code)}</li>}
                <li>{t.install.q3(Code)}</li>
            </ol>
            {loaded && !staging?.jarName &&
                <p role="note" className="mt-3 rounded-lg border border-warn px-3 py-2 text-base text-warn">
                    {t.install.noJar(Code)}
                </p>}
            <CodeBlock code={script}/>
            <BatButton script={script} label={t.install.batDownload}/>
            <ol start={j21 ? 4 : 3} className="list-decimal pl-6 mt-4">
                <li>{t.install.q4(Code)}</li>
            </ol>
        </div>
    );
}

function Stepper({ java }) {
    const downloads = useDownloads();
    const { t } = useLang();
    const stages = useMemo(() => buildStages(java, { staging: downloads?.staging }, t), [java, downloads, t]);
    const [index, setIndex] = useState(0);
    const [replay, setReplay] = useState(0);
    const stage = stages[index];
    const go = i => setIndex(Math.max(0, Math.min(stages.length - 1, i)));

    // arrows only while focus is inside the stepper, so they never hijack page scrolling
    const onKey = e => {
        if (e.altKey || e.ctrlKey || e.metaKey) return; // Alt+← is the browser's Back
        if (e.key === "ArrowRight") go(index + 1);
        if (e.key === "ArrowLeft") go(index - 1);
    };

    return (
        <div className="rounded-2xl bg-subtle p-5 md:p-8" onKeyDown={onKey}>
            <ol className="flex flex-wrap gap-2 mb-6">
                {stages.map((s, i) => (
                    <li key={s.id}>
                        <button onClick={() => go(i)} aria-current={i === index ? "step" : undefined} aria-label={t.install.stage(i + 1, s.title)}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-full font-functional font-bold text-sm transition-colors ${i === index ? 'bg-green text-base-gray' : i < index ? 'bg-base-gray text-light-green' : 'bg-surface text-muted hover:text-ink'}`}>
                            <span>{i + 1}</span>
                            <span className="hidden md:inline">{s.title}</span>
                        </button>
                    </li>
                ))}
            </ol>

            <AnimatePresence mode="wait">
                <motion.div key={stage.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-6 min-h-28">
                    <h3 className="font-display text-ink text-xl md:text-2xl mb-2 flex items-center gap-3 flex-wrap">
                        {t.install.stage(index + 1, stage.title)}
                    </h3>
                    <div className="font-functional text-body text-base md:text-lg leading-relaxed">{stage.body}</div>
                </motion.div>
            </AnimatePresence>

            <Scene stages={stages} index={index} replay={replay}/>

            <div className="flex items-center justify-between mt-6 font-functional font-bold">
                <button onClick={() => go(index - 1)} disabled={index === 0}
                        className="flex items-center gap-2 px-5 py-3 rounded-xl bg-surface text-ink disabled:opacity-30 hover:bg-page">
                    <FaArrowLeft/> {t.install.back}
                </button>
                <button onClick={() => setReplay(r => r + 1)} className="flex items-center gap-2 text-muted hover:text-ink" aria-label={t.install.replayLabel}>
                    <FaRedo/> <span className="hidden md:inline">{t.install.replay}</span>
                </button>
                <button onClick={() => go(index + 1)} disabled={index === stages.length - 1}
                        className="flex items-center gap-2 px-5 py-3 rounded-xl bg-base-gray text-light-green disabled:opacity-30 hover:bg-gray">
                    {t.install.next} <FaArrowRight/>
                </button>
            </div>
        </div>
    );
}

function Tutorial({ java }) {
    const downloads = useDownloads();
    const { t } = useLang();
    return (
        <section id="guide" className="w-full max-w-[1200px] mx-auto px-6 md:px-10 pb-24 flex flex-col gap-8">
            <QuickGuide java={java} staging={downloads?.staging} loaded={downloads !== null}/>
            <p className="font-functional text-body text-base md:text-lg leading-relaxed">
                <strong className="text-ink">{t.install.before}</strong>{' '}
                {t.install.installJava(<a href={CHOICES[java].jdk} target="_blank" rel="noreferrer" className={link}>{t.install.choices[java].title}</a>)}
            </p>
            <Stepper java={java}/>
        </section>
    );
}

export default function Installation() {
    const [java, setJava] = useState(hashChoice);
    const { t } = useLang();
    usePageMeta(t => t.meta.installation);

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
            <section className="motion-safe:animate-appear w-full max-w-[1200px] mx-auto px-6 md:px-10 py-12 md:py-20">
                <h1 className="font-display text-ink text-3xl md:text-4xl before:block before:w-12 before:h-1 before:rounded-full before:bg-green before:mb-4">{t.install.title}</h1>
                <p className="font-functional text-muted text-base md:text-lg leading-relaxed mt-3 mb-8">{t.install.question}</p>
                <div className="flex flex-col md:flex-row gap-6 md:gap-10">
                    {Object.keys(CHOICES).map(id => <ChoiceCard key={id} id={id} selected={java === id} onPick={pick}/>)}
                </div>
            </section>
            {java && <Tutorial key={java} java={java}/>}
        </Layout>
    );
}
