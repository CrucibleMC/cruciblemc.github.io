import { VscSettingsGear } from "react-icons/vsc";
import { useLang } from "../i18n/i18n";

export default function About() {
    const { t } = useLang();
    return (
        <section id='about' className='bg-base-gray flex flex-col'>
            <div className='container w-4/5 md:w-full xl:max-w-[1200px] mx-auto my-8 md:my-32'>
                <h2 className='font-display text-white text-3xl md:text-6xl tracking-wide'>{t.about.title}</h2>
                <p className='font-functional text-bright-gray text-xl md:text-2xl mt-4 font-medium'>{t.about.intro}</p>
                <p className='font-functional text-bright-gray text-xl md:text-2xl mt-4 md:w-3/4 font-medium text-pretty'>
                    {t.about.aim}
                </p>
                <p className='font-functional text-bright-gray text-xl md:text-2xl mt-4 md:w-3/4 font-medium text-pretty'>
                    {t.about.team}
                </p>
                <h3 className='font-display text-white text-2xl md:text-4xl mt-8 md:mt-16 tracking-wide'>{t.about.features}</h3>
                <ul className='flex flex-col mt-2 md:mt-4'>
                    {t.about.list.map(f => (
                        <li key={f} className='flex flex-row mt-2 items-center text-bright-gray font-functional font-medium text-xl md:text-2xl'>
                            <VscSettingsGear className='text-green text-xl md:text-2xl mr-2 md:mr-4 shrink-0' aria-hidden/>
                            {f}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
