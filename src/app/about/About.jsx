import { FaJava } from "react-icons/fa";
import { VscDashboard, VscPlug, VscShield, VscTools } from "react-icons/vsc";
import { useLang } from "../i18n/i18n";

const ICONS = { fixes: VscShield, compat: VscPlug, perf: VscDashboard, java: FaJava, tools: VscTools };

export default function About() {
    const { t } = useLang();
    return (
        <section id='about' className='relative bg-base-gray flex flex-col'>
            <div aria-hidden className='h-1.5 bg-light-green'/>
            <div aria-hidden className='h-1.5 bg-green/40'/>
            <div className='w-full max-w-[1200px] mx-auto px-6 md:px-10 py-14 md:py-24 grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16'>
                <div>
                    <h2 className='font-display text-white text-3xl md:text-4xl before:block before:w-12 before:h-1 before:rounded-full before:bg-green before:mb-4'>{t.about.title}</h2>
                    <p className='font-functional text-white text-lg md:text-xl leading-relaxed mt-6 font-medium text-pretty'>{t.about.intro}</p>
                    <p className='font-functional text-bright-gray/85 text-base md:text-lg leading-relaxed mt-4 text-pretty'>{t.about.aim}</p>
                    <p className='font-functional text-bright-gray/85 text-base md:text-lg leading-relaxed mt-4 text-pretty'>{t.about.team}</p>
                </div>
                <div className='lg:pt-5'>
                    <h3 className='font-display text-white text-xl md:text-2xl'>{t.about.features}</h3>
                    <ul className='flex flex-col gap-3 mt-5'>
                        {t.about.list.map(({ id, title, text }) => {
                            const Icon = ICONS[id];
                            return (
                                <li key={id} className='flex items-start gap-4 rounded-xl bg-dark-gray/60 ring-1 ring-gray p-4 transition-colors hover:ring-green/50'>
                                    <span className='grid place-items-center size-10 shrink-0 rounded-lg bg-green/10 text-green text-xl' aria-hidden><Icon/></span>
                                    <span className='font-functional'>
                                        <span className='block text-white font-bold text-base md:text-lg'>{title}</span>
                                        <span className='block text-bright-gray/75 text-sm md:text-base leading-relaxed'>{text}</span>
                                    </span>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
            <div aria-hidden className='h-1.5 bg-green/40'/>
            <div aria-hidden className='h-1.5 bg-light-green'/>
        </section>
    );
}
