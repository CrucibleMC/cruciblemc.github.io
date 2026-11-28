import { FaDiscord, FaGithub } from "react-icons/fa";
import { DISCORD_URL, PROJECT_URL } from "../releases";

export default function Footer() {
    return (
        <footer className='flex flex-row gap-6 h-16 md:h-20 bg-base-gray items-center justify-center text-bright-gray'>
            <p className='font-functional font-medium text-center text-xl md:text-2xl'>© {new Date().getFullYear()} CrucibleMC</p>
            <a href={PROJECT_URL} target='_blank' rel='noreferrer' aria-label='GitHub' className='hover:text-green transition-colors'>
                <FaGithub className='text-2xl'/>
            </a>
            <a href={DISCORD_URL} target='_blank' rel='noreferrer' aria-label='Discord' className='hover:text-green transition-colors'>
                <FaDiscord className='text-2xl'/>
            </a>
        </footer>
    );
}
