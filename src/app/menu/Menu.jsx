import { useEffect, useRef, useState } from "react";
import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";
import { FaDiscord, FaGithub } from "react-icons/fa";
import { DISCORD_URL, PROJECT_URL } from "../releases";
import ThemeToggle from "./ThemeToggle";
import LangToggle from "./LangToggle";
import { useLang } from "../i18n/i18n";

const PAGES = [
    { key: "home", href: "/#home" },
    { key: "about", href: "/#about" },
    { key: "downloads", href: "/#download" },
    { key: "installation", href: "/installation/" },
    { key: "docs", href: "https://cruciblemc.github.io/docs/" },
];

const EXTERNAL = [
    { label: "GITHUB", href: PROJECT_URL, Icon: FaGithub },
    { label: "DISCORD", href: DISCORD_URL, Icon: FaDiscord },
];

const underline = 'after:content-[""] after:bg-bright-gray after:mt-2 after:block after:h-0.5 after:transition-all after:duration-500 after:w-0 hover:after:w-full focus-visible:after:w-full';

export default function Menu() {
    const { t } = useLang();
    const pages = PAGES.map(p => ({ ...p, label: t.menu[p.key] }));
    const [menuOpen, setMenuOpen] = useState(false);
    const MenuIcon = menuOpen ? AiOutlineClose : AiOutlineMenu;
    const navRef = useRef(null);

    // Esc or a click outside the nav closes the mobile menu
    useEffect(() => {
        if (!menuOpen) return;
        const onKey = e => e.key === "Escape" && setMenuOpen(false);
        const onClick = e => navRef.current?.contains(e.target) || setMenuOpen(false);
        document.addEventListener("keydown", onKey);
        document.addEventListener("click", onClick);
        return () => {
            document.removeEventListener("keydown", onKey);
            document.removeEventListener("click", onClick);
        };
    }, [menuOpen]);

    return (
        <nav id='menu' ref={navRef} className="bg-base-gray z-40 border-b-2 border-b-bright-green flex flex-col">
            <div className="w-full max-w-[1200px] mx-auto px-6 md:px-10 flex flex-row h-16 md:h-20 items-center justify-between">
                <a href="/" className="font-logo text-green text-3xl">CRUCIBLE</a>

                <div className='md:hidden flex items-center gap-4'>
                    <LangToggle/>
                    <ThemeToggle/>
                    <button aria-label={t.menu.toggle} aria-controls='mobile-menu' aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
                        <MenuIcon className='text-white text-4xl'/>
                    </button>
                </div>

                <div className="hidden md:flex flex-row text-white font-semibold gap-8 items-center">
                    {pages.map(p => <a key={p.key} className={underline} href={p.href}>{p.label}</a>)}
                    <span className='h-6 border-l border-light-gray'/>
                    {EXTERNAL.map(({ label, href, Icon }) => (
                        <a key={label} href={href} target='_blank' rel='noreferrer' aria-label={label} title={label}
                           className='text-bright-gray hover:text-green transition-colors'>
                            <Icon className='text-2xl'/>
                        </a>
                    ))}
                    <LangToggle/>
                    <ThemeToggle/>
                </div>
            </div>

            <div id='mobile-menu' className={`md:hidden ${menuOpen ? 'flex' : 'hidden'} flex-col bg-gray absolute top-16 right-10 my-4 py-4 min-w-[200px] text-lg rounded-2xl items-end text-white font-functional font-bold`}>
                {[...pages, ...EXTERNAL].map(({ label, href, Icon }, i) => (
                    <a key={label} href={href} onClick={() => setMenuOpen(false)}
                       {...(Icon && { target: '_blank', rel: 'noreferrer' })}
                       className={`flex items-center gap-2 w-full justify-end px-4 py-2 ${i ? 'border-t border-light-gray' : ''}`}>
                        {Icon && <Icon/>}{label}
                    </a>
                ))}
            </div>
        </nav>
    );
}
