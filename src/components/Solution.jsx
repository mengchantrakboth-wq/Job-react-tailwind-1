import React from 'react'
import { FaRegFileCode } from 'react-icons/fa'
import CardSolution from '../utils/CardSolution'
function Solution() {
    const arr=[
        {title:"Programming",date:'19, Oct 2025',icon:FaRegFileCode,iconColor:'text-red-400'},
        {title:"Programming",date:'19, Oct 2025',icon:FaRegFileCode,iconColor:'text-red-400'},
        {title:"Programming",date:'19, Oct 2025',icon:FaRegFileCode,iconColor:'text-red-400'},
        {title:"Programming",date:'19, Oct 2025',icon:FaRegFileCode,iconColor:'text-red-400'},
        {title:"Programming",date:'19, Oct 2025',icon:FaRegFileCode,iconColor:'text-red-400'},
        {title:"Programming",date:'19, Oct 2025',icon:FaRegFileCode,iconColor:'text-red-400'},
        {title:"Programming",date:'19, Oct 2025',icon:FaRegFileCode,iconColor:'text-red-400'},
        {title:"Programming",date:'19, Oct 2025',icon:FaRegFileCode,iconColor:'text-red-400'},
    ]
  return (
    <div className='w-full py-5 bg-gray-100 p-3'>
      <h1 className='text-center text-3xl font-medium'>Our Plateform</h1>
      <h1 className='text-center text-3xl font-medium'>Many <span className='text-blue-800'>Solution</span></h1>
      
      <div className='mt-8 md:w-[93%] lg:-[-85%] flex justify-between flex-wrap mx-auto'>
        {
            arr.map((v,i) => {
                return(
                    <CardSolution key={i} title={v.title} date={v.date} icon={v.icon} iconColor={"text-red-400"}/>
                )
            })
        }
      </div>
    </div>
  )
}

export default Solution
