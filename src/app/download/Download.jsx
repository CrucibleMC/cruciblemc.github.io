import Version from "../components/Version";
import { BsArrowRight } from "react-icons/bs";
import { RELEASES_URL, useDownloads } from "../releases";

export default function Download() {
    const downloads = useDownloads();

    return (
        <section id='download' className='flex flex-col'>
            <div className='container w-4/5 md:w-full xl:max-w-[1200px] mx-auto my-8 md:my-32'>
                <h1 className='font-display text-base-gray text-3xl md:text-6xl tracking-wide mb-2 md:mb-4'>Downloads</h1>
                <h3 className='font-functional text-light-gray text-xl md:text-2xl mt-2 md:mt-4 font-medium mb-8'>
                    The latest staging build is the recommended one. Not sure how to set it up? Follow the{' '}
                    <a href='/installation/' className='text-base-gray underline decoration-green decoration-2 underline-offset-4 hover:text-gray'>installation guide</a>.
                </h3>
                <div className='flex flex-col md:flex-row gap-8 md:gap-16 md:pb-8 pb-4 border-b border-light-gray flex-wrap'>
                    {!downloads && <p className='font-functional text-light-gray'>Loading releases…</p>}
                    {downloads?.staging && <Version version={downloads.staging} label='Latest Staging' recommended/>}
                    {downloads?.release && <Version version={downloads.release} label='Legacy stable'/>}
                    {downloads && !downloads.staging && !downloads.release &&
                        <p className='font-functional text-light-gray'>Couldn't load releases from GitHub. Grab them on the project page below.</p>}
                </div>
                <h2 className='font-functional font-bold text-gray text-2xl md:text-3xl mt-8 mb-2'>Are you looking for other versions?</h2>
                <h3 className='font-functional font-medium text-light-gray text-xl md:text-2xl mb-4'>You can find all builds on our project page</h3>
                <a href={RELEASES_URL} target='_blank' rel='noreferrer'
                   className='inline-flex flex-row rounded-xl md:rounded-2xl bg-base-gray text-light-green hover:bg-gray hover:text-green px-6 md:px-8 py-3 md:py-4 text-xl md:text-2xl font-bold font-functional items-center'>
                    ALL RELEASES
                    <BsArrowRight className='ml-4'/>
                </a>
            </div>
        </section>
    );
}
