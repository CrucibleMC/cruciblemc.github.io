import Menu from "./menu/Menu";
import Footer from "./footer/Footer";
import { useLang } from "./i18n/i18n";

export default function Layout({ children }) {
    const { t } = useLang();
    return (
        <div className='relative flex flex-col min-h-dvh'>
            <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-green focus:text-base-gray font-functional font-bold">
                {t.skip}
            </a>
            <div className="sticky top-0 z-40">
                <Menu/>
            </div>
            <main id="main" tabIndex={-1} className="flex flex-col flex-1 outline-none">
                {children}
            </main>
            <Footer/>
        </div>
    );
}
