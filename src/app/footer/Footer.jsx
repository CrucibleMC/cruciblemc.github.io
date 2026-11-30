import { FaDiscord, FaGithub } from "react-icons/fa";
import { DISCORD_URL, PROJECT_URL } from "../releases";
import { useLang } from "../i18n/i18n";

export default function Footer() {
    const { t } = useLang();
    return (
        <footer className='flex flex-row flex-wrap gap-x-6 gap-y-3 px-6 py-6 md:py-8 relative bg-dark-gray items-center before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-linear-to-r before:from-transparent before:via-green/60 before:to-transparent justify-center text-bright-gray'>
            <p className='font-functional font-medium text-center text-base'>© {new Date().getFullYear()} CrucibleMC</p>
            <a href={PROJECT_URL} target='_blank' rel='noreferrer' aria-label={t.footer.github} className='hover:text-green transition-colors'>
                <FaGithub className='text-2xl'/>
            </a>
            <a href={DISCORD_URL} target='_blank' rel='noreferrer' aria-label={t.footer.discord} className='hover:text-green transition-colors'>
                <FaDiscord className='text-2xl'/>
            </a>
        </footer>
    );
}
