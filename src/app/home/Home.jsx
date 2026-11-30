import { RiDownloadLine } from "react-icons/ri";
import { BsArrowRight } from "react-icons/bs";
import { useLang } from "../i18n/i18n";

// [left %, size px, rise duration s, delay s]: bubbles rise off the green stripe below the hero, like the crucible boiling
const BUBBLES = [[3, 22, 9, 0], [7, 45, 12, 3], [11, 16, 8, 5.5], [16, 32, 11, 1.5], [22, 19, 9, 7], [27, 13, 7, 2.5], [34, 26, 10, 4], [43, 13, 8, 6],
    [57, 16, 9, 1], [65, 22, 10, 6], [72, 35, 11, 2], [77, 16, 8, 4.5], [83, 51, 13, 0.5], [89, 19, 9, 6.5], [94, 35, 12, 2.5], [98, 16, 8, 5]];

export default function Home() {
    const { t } = useLang();
    return (
        <section id='home' className='relative isolate overflow-hidden motion-safe:animate-appear flex flex-col w-full justify-center text-center min-h-[70svh] md:min-h-[85svh] px-6 py-16'>
            {/* the liquid's surface: a glow breathing up from the green stripe below */}
            {/* blur sits on a wrapper: on the masked layers themselves it would run before the mask and keep the edge sharp */}
            <div aria-hidden className='absolute inset-x-0 bottom-0 -z-10 h-48 md:h-64 blur-2xl opacity-80'>
                <div className='liquid-glow absolute inset-x-0 bottom-0 h-40 md:h-56 bg-linear-to-t from-green/30 via-green/10 to-transparent motion-safe:animate-wave-slow'/>
                <div className='liquid-glow absolute inset-x-0 bottom-0 h-28 md:h-40 bg-linear-to-t from-light-green/30 to-transparent motion-safe:animate-wave'/>
            </div>
            {BUBBLES.map(([x, d, dur, delay]) => (
                <span key={x} aria-hidden style={{ left: `${x}%`, width: d, height: d, animationDuration: `${dur}s, ${2 + (x % 3) * 0.7}s`, animationDelay: `${delay}s, 0s` }}
                      className={`bubble absolute -bottom-1 -z-10 rounded-full max-md:[--rise:26svh] motion-safe:animate-rise motion-reduce:hidden ${x > 15 && x < 85 ? 'max-md:hidden' : ''}`}/>
            ))}
            <div className='flex flex-col mx-auto items-center'>
                <h1 className='flex flex-col items-center text-3xl w-5/6 md:w-full md:text-5xl font-display text-ink text-balance mb-4 md:mb-6'>
                    <span>{t.home.titleTop}</span>
                    <span className='flex flex-col md:flex-row items-center md:gap-4'>
                        {t.home.titleBottom}
                        <img src='/assets/logo.png' alt='' width='56' height='56' className='mt-2 w-8 h-8 md:mt-0 md:w-14 md:h-14'/>
                    </span>
                </h1>
                <p className='mx-auto text-lg w-3/4 md:text-xl leading-relaxed md:w-3/5 font-functional text-muted text-pretty mb-10 md:mb-14'>
                    {t.home.lead}
                </p>
            </div>
            <div className='flex flex-col sm:flex-row gap-3 sm:gap-4 mx-auto'>
                <a href='/#download' className='group inline-flex items-center justify-center gap-3 min-w-56 rounded-xl px-7 py-3.5 text-base md:text-lg font-bold font-functional transition-[background-color,color,box-shadow,translate] duration-200 hover:-translate-y-0.5 bg-green text-base-gray shadow-[0_6px_20px_-8px_color-mix(in_srgb,var(--color-green)_60%,transparent)] hover:bg-light-green'>
                    {t.home.download}
                    <RiDownloadLine className='transition-transform group-hover:translate-y-0.5' aria-hidden/>
                </a>
                <a href='/installation/' className='group inline-flex items-center justify-center gap-3 min-w-56 rounded-xl px-7 py-3.5 text-base md:text-lg font-bold font-functional transition-[background-color,color,box-shadow,translate] duration-200 hover:-translate-y-0.5 bg-surface/70 backdrop-blur-sm text-ink ring-1 ring-line hover:ring-ok hover:text-ok'>
                    {t.home.install}
                    <BsArrowRight className='transition-transform group-hover:translate-x-1' aria-hidden/>
                </a>
            </div>
        </section>
    );
}
