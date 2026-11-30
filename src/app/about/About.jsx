import { VscSettingsGear } from "react-icons/vsc";

const FEATURES = [
    "Bug and CVE fixes",
    "Updated toolchain",
    "Performance improvements",
    "Compatibility patches",
    "Runs on Java 8 up to Java 21+",
];

export default function About() {
    return (
        <section id='about' className='bg-base-gray flex flex-col'>
            <div className='container w-4/5 md:w-full xl:max-w-[1200px] mx-auto my-8 md:my-32'>
                <h2 className='font-display text-white text-3xl md:text-6xl tracking-wide'>About Crucible</h2>
                <p className='font-functional text-bright-gray text-xl md:text-2xl mt-4 font-medium'>Crucible is a Thermos fork with several improvements.</p>
                <p className='font-functional text-bright-gray text-xl md:text-2xl mt-4 md:w-3/4 font-medium text-pretty'>
                    We aim to close the gaps left by Thermos and extend the support for those still on 1.7.10 by adding support for long broken mods and plugins and fix serious bugs as they appear.
                </p>
                <p className='font-functional text-bright-gray text-xl md:text-2xl mt-4 md:w-3/4 font-medium text-pretty'>
                    Developed by server owners for server owners, with experience from our personal servers to deliver a stable software capable of handling populated servers.
                </p>
                <h3 className='font-display text-white text-2xl md:text-4xl mt-8 md:mt-16 tracking-wide'>Features</h3>
                <ul className='flex flex-col mt-2 md:mt-4'>
                    {FEATURES.map(f => (
                        <li key={f} className='flex flex-row mt-2 items-center text-bright-gray font-functional font-medium text-xl md:text-2xl'>
                            <VscSettingsGear className='text-green text-xl md:text-2xl mr-2 md:mr-4 shrink-0' aria-hidden/>
                            {f}
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
