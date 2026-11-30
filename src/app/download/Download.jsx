import Version from "../components/Version";
import { BsArrowRight } from "react-icons/bs";
import { RELEASES_URL, useDownloads } from "../releases";
import { useLang } from "../i18n/i18n";

export default function Download() {
    const downloads = useDownloads();
    const { t } = useLang();

    return (
        <section id='download' className='flex flex-col'>
            <div className='w-full max-w-[1200px] mx-auto px-6 md:px-10 py-16 md:py-28'>
                <h2 className='font-display text-ink text-3xl md:text-4xl mb-2 md:mb-4 before:block before:w-12 before:h-1 before:rounded-full before:bg-green before:mb-4'>{t.download.title}</h2>
                <p className='font-functional text-muted text-base md:text-lg leading-relaxed mt-2 md:mt-4 font-medium mb-8'>
                    {t.download.intro(label => <a href='/installation/' className='text-ink underline decoration-green decoration-2 underline-offset-4 hover:text-muted'>{label}</a>)}
                </p>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-8 border-b border-line'>
                    {!downloads && <p className='font-functional text-muted'>{t.download.loading}</p>}
                    {downloads?.staging && <Version version={downloads.staging} label={t.download.staging} recommended/>}
                    {downloads?.release && <Version version={downloads.release} label={t.download.stable}/>}
                    {downloads && !downloads.staging && !downloads.release &&
                        <p className='font-functional text-muted'>{t.download.failed}</p>}
                </div>
                <h3 className='font-functional font-bold text-ink text-lg md:text-xl mt-8 mb-2'>{t.download.otherTitle}</h3>
                <p className='font-functional font-medium text-muted text-base md:text-lg leading-relaxed mb-4'>{t.download.otherText}</p>
                <a href={RELEASES_URL} target='_blank' rel='noreferrer'
                   className='group inline-flex items-center gap-3 rounded-xl px-6 py-3 bg-surface text-ink ring-1 ring-line font-functional font-bold text-base md:text-lg transition-[color,box-shadow,translate] duration-200 hover:-translate-y-0.5 hover:ring-ok hover:text-ok'>
                    {t.download.all}
                    <BsArrowRight className='transition-transform group-hover:translate-x-1' aria-hidden/>
                </a>
            </div>
        </section>
    );
}
