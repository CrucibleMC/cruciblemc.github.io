import { RiDownloadLine } from "react-icons/ri";
import { BsArrowRight } from "react-icons/bs";
import { useLang } from "../i18n/i18n";

export default function Home() {
    const { t } = useLang();
    return (
        <section id='home' className='motion-safe:animate-appear flex flex-col mx-auto justify-center text-center min-h-[80vh] py-12'>
            <div className='flex flex-col mx-auto items-center'>
                <h1 className='flex flex-col items-center text-3xl w-5/6 md:w-full md:text-6xl font-display text-ink text-balance mb-4 md:mb-8'>
                    <span>{t.home.titleTop}</span>
                    <span className='flex flex-col md:flex-row items-center md:gap-4'>
                        {t.home.titleBottom}
                        <img src='/assets/logo.png' alt='' width='56' height='56' className='mt-2 w-8 h-8 md:mt-0 md:w-14 md:h-14'/>
                    </span>
                </h1>
                <p className='mx-auto text-xl w-3/4 md:text-3xl md:leading-snug md:w-3/5 font-functional text-muted text-pretty mb-10 md:mb-20'>
                    {t.home.lead}
                </p>
            </div>
            <div className='flex flex-col md:flex-row gap-4 md:gap-6 mx-auto'>
                <a href='/#download' className='flex flex-row items-center justify-center rounded-2xl bg-base-gray text-light-green hover:bg-gray hover:text-green ring-1 ring-line px-10 py-4 text-xl md:px-14 md:py-6 md:text-3xl font-bold font-functional transition-colors'>
                    {t.home.download}
                    <RiDownloadLine className='ml-4' aria-hidden/>
                </a>
                <a href='/installation/' className='flex flex-row items-center justify-center rounded-2xl border-2 border-ink text-ink hover:bg-base-gray hover:border-base-gray hover:text-light-green px-10 py-4 text-xl md:px-14 md:py-6 md:text-3xl font-bold font-functional transition-colors'>
                    {t.home.install}
                    <BsArrowRight className='ml-4' aria-hidden/>
                </a>
            </div>
        </section>
    );
}
