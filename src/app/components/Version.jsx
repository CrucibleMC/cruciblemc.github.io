import { RiDownloadLine } from "react-icons/ri";

/** One download card; `recommended` highlights it and names the reason. */
export default function Version({ version, label, recommended }) {
    return (
        <div className={`flex flex-col ${recommended ? 'bg-gray ring-2 ring-green' : 'bg-base-gray'} w-64 md:w-80 rounded-xl md:rounded-2xl`}>
            <div className='px-4 py-4 md:py-8'>
                {recommended && <span className='inline-block mb-3 px-2 py-0.5 rounded-md bg-green text-base-gray font-functional font-bold text-sm'>RECOMMENDED</span>}
                <h1 className='font-functional text-xl md:text-2xl font-bold text-white mb-2'>{version.name}</h1>
                <h3 className='font-functional text-base md:text-xl font-bold tracking-wide text-bright-green'>{label}</h3>
                <h3 className='font-functional text-sm md:text-base tracking-wide text-bright-gray mb-2 break-all'>{version.version}</h3>
                <h3 className='font-functional text-base md:text-lg font-medium tracking-wide text-bright-gray mb-6'>Released {version.date}</h3>
                <a className='flex flex-row mx-2 rounded-md bg-base-gray justify-center items-center text-light-green border border-light-green hover:bg-gray hover:text-green px-4 py-2 font-bold font-functional'
                   href={version.jar ?? version.url} target='_blank' rel='noreferrer'>
                    DOWNLOAD
                    <RiDownloadLine className='ml-4'/>
                </a>
            </div>
        </div>
    );
}
