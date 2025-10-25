import React from 'react'

function NavBar() {
  return (
     <nav className='w-full '>
        <div className='flex justify-between items-center px-2 md:px-5 lg:px-30'>
            <div className='flex items-center'>
                <img src="./logo.png" alt="" className='w-[130px]'/>
                <ul className='ms-5 hidden md:flex'>
                    <a href="" className='hover:scale-110 transition '>
                        <li className='md:px-3 lg:px-4'>
                            <p>Home</p>
                        </li>
                    </a>
                    <a href="" className='hover:scale-110 transition'>
                        <li className='md:px-3 lg:px-4'>
                            <p>Solution</p>
                        </li>
                    </a>
                    <a href="" className='hover:scale-110 transition'>
                        <li className='md:px-3 lg:px-4'>
                            <p>Job</p>
                        </li>
                    </a>
                    <a href="" className='hover:scale-110 transition'>
                        <li className='md:px-3 lg:px-4'>
                            <p>Contact</p>
                        </li>
                    </a>
                </ul>
            </div>
            <div>
                <button className='px-4 py-1 '>
                    Login
                </button>
                <button className='px-5 py-1 rounded-3xl border border-blue-800 text-blue-800 hover:bg-blue-800 hover:text-white transition'>
                    Register Now
                </button>
            </div>
        </div>
         
     </nav>
  )
}

export default NavBar
