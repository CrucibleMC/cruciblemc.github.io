import React from "react";
import { RiDownloadLine } from "react-icons/ri";
import { BsArrowRight } from "react-icons/bs";

class Home extends React.Component{
    render() {
      return(
          <div id='home' className='animate-appear flex flex-col mx-auto justify-center text-center h-[80vh]'>
              <div className='flex flex-col mx-auto'>
                  <div className='flex flex-col mx-auto text-center items-center'>
                      <h1 className='home-title text-3xl w-5/6 md:w-full md:text-6xl font-display text-ink'>Empower your server with</h1>
                      <div className='flex flex-col md:flex-row mx-auto text-center items-center mb-4 md:mb-8'>
                          <h1 className='home-title text-3xl md:text-6xl font-display text-ink md:mr-4'>Crucible today!</h1>
                          <img src={'/assets/logo.png'} alt="Crucible" className='mt-2 w-8 h-8 md:mt-0 md:w-14 md:h-14'/>
                      </div>
                  </div>
                  <h3 className='mx-auto sub-home-title text-xl w-3/4 md:text-3xl md:leading-8 md:w-3/5 font-functional text-muted mb-10 md:mb-20'>Crucible is a Forge & Bukkit hybrid based on Thermos with several improvements.</h3>
              </div>
              <div className='flex flex-col md:flex-row gap-4 md:gap-6 mx-auto'>
                  <a href='/#download' className='flex flex-row items-center justify-center rounded-2xl bg-base-gray text-light-green hover:bg-gray hover:text-green ring-1 ring-line px-10 py-4 text-xl md:px-14 md:py-6 md:text-3xl font-bold font-functional'>
                      DOWNLOAD NOW
                      <RiDownloadLine className='ml-4'/>
                  </a>
                  <a href='/installation/' className='flex flex-row items-center justify-center rounded-2xl border-2 border-ink text-ink hover:bg-base-gray hover:border-base-gray hover:text-light-green px-10 py-4 text-xl md:px-14 md:py-6 md:text-3xl font-bold font-functional transition-colors'>
                      HOW TO INSTALL
                      <BsArrowRight className='ml-4'/>
                  </a>
              </div>
          </div>
      );
    }
}

export default Home;