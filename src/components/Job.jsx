import React from 'react'
import CardJob from '../utils/CardJob'

function Job() {
  return (
    <div>
        <div className='w-full py-10 bg-white px-3'>
        <h1 className='text-center text-3xl md:text-4xl font-medium'>
          <span className='text-blue-800'>Featured </span>
          Job Circulars
        </h1>
        <div className='md:w-[93%] lg:w-[85%] mx-auto flex flex-wrap mt-10'>
          <CardJob
          logo="Hev bay.png"
          companyname="Hev Bay Company"
          location="Psa Tmey, Phnom Penh, Cambodia"
          jobtitle="Nham Developer"
          jobtype="Full-Time"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, ullam."
          salary={777}
          />
          
          <CardJob
          logo="Hev bay.png"
          companyname="Hev Bay Company"
          location="Psa Tmey, Phnom Penh, Cambodia"
          jobtitle="Nham Developer"
          jobtype="Full-Time"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, ullam."
          salary={777}
          />

          <CardJob
          logo="Hev bay.png"
          companyname="Hev Bay Company"
          location="Psa Tmey, Phnom Penh, Cambodia"
          jobtitle="Nham Developer"
          jobtype="Full-Time"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, ullam."
          salary={777}
          />

          <CardJob
          logo="Hev bay.png"
          companyname="Hev Bay Company"
          location="Psa Tmey, Phnom Penh, Cambodia"
          jobtitle="Nham Developer"
          jobtype="Full-Time"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, ullam."
          salary={777}
          />

          <CardJob
          logo="Hev bay.png"
          companyname="Hev Bay Company"
          location="Psa Tmey, Phnom Penh, Cambodia"
          jobtitle="Nham Developer"
          jobtype="Full-Time"
          description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, ullam."
          salary={777}
          />

 
        </div>
      </div>
    </div>
  )
}

export default Job
