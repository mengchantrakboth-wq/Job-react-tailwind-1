import React from 'react'

function Hero() {
  return (
    <div className='w-full flex justify-center px-3 py-10 md:py-10'>
      <div className='text-center w-full md:w-[30%] lg:w-[45%]'>
        <h1 className='text-3xl md:text-5xl lg:text-6xl font-medium '>Get The <span className='text-blue-700'>Right Job</span></h1>
        <h1 className='text-3xl md:text-5xl lg:text-6xl font-medium animate-bounce my-4 lg:my-4 '>You Deserve</h1>
        <p className='text-gray-500'>1.000.000 Job is waiting you right now</p>
        <form action="" className='overflow-hidden flex shadow-sm rounded-3xl my-4 md '>
            <input type="text" className='w-full outline-0 py-2 px-4' placeholder='Find your Job' />
            <button className='bg-blue-800 px-6 text-white rounded-3xl shadow-sm hover:bg-gray-500 hover:text-white  transition'>
                Search
            </button>
        </form>
        
      </div>
    </div>
  )
}

export default Hero
