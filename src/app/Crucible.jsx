import Home from "./home/Home";
import About from "./about/About";
import Download from "./download/Download";
import Layout from "./Layout";
import { usePageMeta } from "./i18n/i18n";

export default function Crucible() {
    usePageMeta(t => t.meta.home);
    return (
        <Layout>
            <Home/>
            <About/>
            <Download/>
        </Layout>
    );
}
