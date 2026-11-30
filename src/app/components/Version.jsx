import { FaGithub } from "react-icons/fa";
import { useLang } from "../i18n/i18n";

/** One release card linking to its GitHub page; `recommended` highlights it. */
export default function Version({ version, label, recommended }) {
    const { lang, t } = useLang();
    // semantic tokens, so the card follows the light/dark scheme instead of staying a dark block on a white page
    return (
        <div className={`relative overflow-hidden flex flex-col h-full p-5 md:p-6 rounded-2xl font-functional bg-surface shadow-sm transition-shadow hover:shadow-md ${recommended ? 'ring-1 ring-ok/50' : 'ring-1 ring-line'}`}>
            {recommended && <span aria-hidden className='absolute inset-x-0 top-0 h-1 bg-linear-to-r from-green to-light-green'/>}
            <div className='flex items-center justify-between gap-3 mb-4'>
                <p className={`text-xs md:text-sm font-bold uppercase tracking-wide ${recommended ? 'text-ok' : 'text-muted'}`}>{label}</p>
                {recommended && <span className='px-2 py-0.5 rounded-full bg-green text-base-gray font-bold text-xs'>{t.version.recommended}</span>}
            </div>
            <h3 className='text-lg md:text-xl font-bold text-ink leading-snug mb-3'>{version.name}</h3>
            <p className='self-start font-mono text-xs md:text-sm text-body bg-subtle rounded-md px-2 py-0.5 break-all mb-2'>{version.version}</p>
            <p className='text-sm text-muted mb-6'>{t.version.released(version.published.toLocaleDateString(lang))}</p>
            {/* mt-auto pins the button to the bottom whatever the content height */}
            <a className={`mt-auto flex flex-row justify-center items-center gap-3 rounded-lg px-4 py-2.5 font-bold transition-colors ${recommended
                ? 'bg-green text-base-gray hover:bg-light-green'
                : 'text-ink ring-1 ring-line hover:bg-subtle'}`}
               href={version.url} target='_blank' rel='noreferrer'>
                <FaGithub aria-hidden/>
                {t.version.get}
            </a>
        </div>
    );
}
