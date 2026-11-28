import Home from "./home/Home";
import About from "./about/About";
import Download from "./download/Download";
import Layout from "./Layout";

export default function Crucible() {
    return (
        <Layout>
            <Home/>
            <About/>
            <Download/>
        </Layout>
    );
}
