import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { FaJava } from "react-icons/fa";
import Layout from "../Layout";
import { useDownloads, useLatestAsset } from "../releases";
import Scene from "./Scene";
import { buildSteps } from "./steps";

const CHOICES = {
    "8": {
        title: "Java 8",
        tagline: "The classic setup",
        points: ["Fewest steps", "Just the jar and a start script", "Works with every old mod"],
        jdk: "https://adoptium.net/temurin/releases/?version=8",
    },
    "21": {
        title: "Java 21+",
        tagline: "Modern Java, faster server",
        points: ["Newer garbage collectors and JIT", "Needs java9args.txt and two helper mods", "Players still join with their Java 8 client"],
        jdk: "https://adoptium.net/temurin/releases/?version=21",
    },
};

const hashChoice = () => ({ "#java8": "8", "#java21": "21" })[window.location.hash] ?? null;

function ChoiceCard({ id, selected, onPick }) {
    const c = CHOICES[id];
    return (
        <motion.button
            onClick={() => onPick(id)}
            whileHover={{ y: -6 }} whileTap={{ scale: 0.98 }}
            aria-pressed={selected}
            className={`text-left flex-1 rounded-3xl p-6 md:p-10 transition-colors cursor-pointer ${selected ? 'bg-base-gray ring-4 ring-green' : 'bg-gray hover:bg-base-gray'}`}
        >
            <div className="flex items-center gap-4">
                <FaJava className="text-5xl md:text-7xl text-green"/>
                <div>
                    <h2 className="font-display text-white text-3xl md:text-5xl tracking-wide">{c.title}</h2>
                    <p className="font-functional text-bright-green text-lg md:text-xl font-bold">{c.tagline}</p>
                </div>
            </div>
            <ul className="mt-6 flex flex-col gap-2 font-functional text-bright-gray text-base md:text-lg">
                {c.points.map(p => <li key={p}>• {p}</li>)}
            </ul>
            <span className="inline-block mt-6 font-functional font-bold text-light-green">
                {selected ? "Showing this guide ↓" : "Install on " + c.title + " →"}
            </span>
        </motion.button>
    );
}

/** One step; reports itself active while it crosses the middle of the viewport. */
function Step({ step, index, active, onActive }) {
    const ref = useRef(null);
    const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
    useEffect(() => {
        if (inView) onActive(index);
    }, [inView, index, onActive]);

    return (
        <motion.article
            ref={ref}
            initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="relative py-10 md:min-h-[70vh] flex flex-col justify-center"
        >
            <div className="flex items-center gap-4 mb-4">
                <span className={`relative shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center font-display text-lg md:text-xl transition-colors duration-300 ${active ? 'bg-green text-base-gray' : 'bg-bright-gray text-light-gray'}`}>
                    {index + 1}
                </span>
                <h3 className="font-display text-base-gray text-2xl md:text-4xl tracking-wide">{step.title}</h3>
            </div>
            <div className="pl-14 md:pl-16 font-functional text-gray text-lg md:text-xl leading-relaxed">
                {step.body}
                {/* on small screens the illustration sits under each step instead of beside them */}
                <div className="md:hidden mt-6"><Scene scene={step.scene}/></div>
            </div>
        </motion.article>
    );
}

function Tutorial({ java }) {
    const downloads = useDownloads();
    const unimixins = useLatestAsset("LegacyModdingMC/UniMixins", n => /^\+unimixins-all-1\.7\.10-[\d.]+\.jar$/.test(n));
    const lwjgl3ify = useLatestAsset("GTNewHorizons/lwjgl3ify", n => /^lwjgl3ify-[\d.]+\.jar$/.test(n));
    const steps = buildSteps(java, { staging: downloads?.staging, mods: { unimixins, lwjgl3ify } });
    const [active, setActive] = useState(0);
    const c = CHOICES[java];

    return (
        <section id="guide" className="container w-11/12 md:w-full xl:max-w-[1200px] mx-auto pb-24">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="rounded-2xl border-2 border-dashed border-light-gray p-5 md:p-6 font-functional text-gray text-lg">
                <strong className="text-base-gray">Before you start:</strong> install {c.title} (we use{' '}
                <a href={c.jdk} target="_blank" rel="noreferrer" className="underline decoration-green decoration-2 underline-offset-4">Eclipse Temurin</a>)
                and check it with <code className="font-mono px-1.5 rounded bg-bright-gray text-base-gray">java -version</code> in a terminal.
            </motion.div>

            <div className="md:grid md:grid-cols-2 md:gap-12 relative">
                <div className="relative">
                    {/* progress rail: fills as the reader moves through the steps */}
                    <div className="absolute left-5 md:left-6 top-0 bottom-0 w-0.5 bg-bright-gray"/>
                    <motion.div className="absolute left-5 md:left-6 top-0 w-0.5 bg-green origin-top"
                                animate={{ height: `${((active + 1) / steps.length) * 100}%` }}/>
                    {steps.map((s, i) => <Step key={s.id} step={s} index={i} active={i === active} onActive={setActive}/>)}
                </div>
                <div className="hidden md:block">
                    <div className="sticky top-28 py-10">
                        <p className="font-functional font-bold text-light-gray mb-3">
                            Step {active + 1} of {steps.length}
                        </p>
                        <Scene scene={steps[active].scene}/>
                    </div>
                </div>
            </div>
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
            <section className="animate-appear container w-11/12 md:w-full xl:max-w-[1200px] mx-auto py-12 md:py-24">
                <h1 className="font-display text-base-gray text-4xl md:text-7xl tracking-wide">Installation</h1>
                <p className="font-functional text-light-gray text-xl md:text-2xl mt-4 mb-10 md:mb-14 md:w-3/4">
                    Pick the Java version your server will run on. We'll walk you through it one step at a time.
                </p>
                <div className="flex flex-col md:flex-row gap-6 md:gap-10">
                    {Object.keys(CHOICES).map(id => <ChoiceCard key={id} id={id} selected={java === id} onPick={pick}/>)}
                </div>
            </section>
            {java && <Tutorial key={java} java={java}/>}
        </Layout>
    );
}
