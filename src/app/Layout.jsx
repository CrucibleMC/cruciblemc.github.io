import Menu from "./menu/Menu";
import Footer from "./footer/Footer";

export default function Layout({ children }) {
    return (
        <div className='relative'>
            <div className="sticky top-0 z-40">
                <Menu/>
            </div>
            <main className="flex flex-col mx-auto">
                {children}
            </main>
            <Footer/>
        </div>
    );
}
