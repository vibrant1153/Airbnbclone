import React from 'react'
import Image from "next/image";


const LargeCards = ({img,title,description,buttonTest}) => {
  return (
    <div className='relative py-16 cursor-pointer
    '>

      <div className='relative h-96 min-w-[300px]'>
        <Image src={img} layout='fill' objectFit='cover 'className='rounded-2xl'/>
      </div>

      <div className='absolute top-20 p-12'>
            <h3 className='font-bold text-4xl w-63 mb-4'>{title}</h3>
            <p className='font-semibold mb-4'>{description}</p>

            <button className='border bg-gray-900 text-sm text-white font-semibold py-3 px-6 rounded-2xl cursor-pointer'>{buttonTest}</button>
      </div>

    </div>
  )
}

export default LargeCards
