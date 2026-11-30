import { FaGithub } from "react-icons/fa";
import { useLang } from "../i18n/i18n";

/** One release card linking to its GitHub page; `recommended` highlights it. */
export default function Version({ version, label, recommended }) {
    const { lang, t } = useLang();
    return (
        <div className={`flex flex-col ${recommended ? 'bg-gray ring-2 ring-green' : 'bg-base-gray'} w-64 md:w-80 rounded-xl md:rounded-2xl`}>
            <div className='px-4 py-4 md:py-8'>
                {recommended && <span className='inline-block mb-3 px-2 py-0.5 rounded-md bg-green text-base-gray font-functional font-bold text-sm'>{t.version.recommended}</span>}
                <h3 className='font-functional text-xl md:text-2xl font-bold text-white mb-2'>{version.name}</h3>
                <p className='font-functional text-base md:text-xl font-bold tracking-wide text-bright-green'>{label}</p>
                <p className='font-functional text-sm md:text-base tracking-wide text-bright-gray mb-2 break-all'>{version.version}</p>
                <p className='font-functional text-base md:text-lg font-medium tracking-wide text-bright-gray mb-6'>{t.version.released(version.published.toLocaleDateString(lang))}</p>
                <a className='flex flex-row mx-2 rounded-md bg-base-gray justify-center items-center text-light-green border border-light-green hover:bg-gray hover:text-green px-4 py-2 font-bold font-functional'
                   href={version.url} target='_blank' rel='noreferrer'>
                    <FaGithub className='mr-3'/>
                    {t.version.get}
                </a>
            </div>
        </div>
    );
}
