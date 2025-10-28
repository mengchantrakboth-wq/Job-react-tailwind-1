import React from 'react'

    const CardJob = ({ logo, companyname, location, jobtitle, jobtype, description, salary, onApply }) => {
        return (
            <div className='w-full md:w-[93%] lg:w-[85%] p-5 rounded-lg shadow-lg my-2'>
            {/* logo and name  */}
                <div className='flex items-center'>
                    <img
                        src={logo}
                        alt={`${companyname} logo`}
                        className="w-[60px] h-[60px] rounded-full object-cover border"
                    />
                    <div className='ms-3'>
                        <p className='font-medium text-xl'>{companyname}</p>
                        <p className='text-gray-400'>{location}</p>
                    </div>
                </div>
                {/* Jobb time and description */}
                <div className='mt-4'>
                    <p className='text-2xl mb-1 font-medium'>{jobtitle}</p>
                    <p className='text-gray-400'>{jobtype}</p>
                    <article className='text-gray-400 pt-3 border-t mt-3 border-gray-300'>
                        {description}
                    </article>
                </div>

                {/* Salary and onApply */}
                <div className='mt-3 flex justify-between items-center'>
                    <p className='text-2xl font-medium'>
                        ${salary}
                        <span className='text-lg text-gray-400'> month</span>
                    </p>

                    <button onClick={onApply} className='px-10 py-2 border text-blue-800 border-blue-800 rounded-3xl hover:bg-blue-800 hover:text-white'>
                        Apply now
                    </button>

                </div>
            </div>

        )
    }

export default CardJob
