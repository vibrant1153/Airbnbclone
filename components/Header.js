import React from 'react'
import Image from 'next/image'
// Solid icon
import {
  MagnifyingGlassIcon,
  GlobeAltIcon,
  Bars3Icon,        // instead of MenuIcon
  UserCircleIcon,
  UserIcon
} from '@heroicons/react/24/outline'

const Header = () => {
  return (
    <div className='sticky top-0 z-50 grid grid-cols-3 bg-white shadow-md py-5 px-5 md:px-10'>
      {/* left */}
      <div className='relative flex items-center h-10 cursor-pointer
      my-auto'>
        <Image 
        src='https://links.papareact.com/qd3'
        layout='fill'
        objectFit='contain'
        objectPosition='left'
        alt=''/>
      </div>

      {/* middle */}
      <div className='flex items-center overflow-hidden border md:border-gray-300 rounded-full py-2 pr-2
      md:shadow-sm'> 
        <input className = 'flex-grow pl-4 bg-transparent outline-none text-gray-600 placeholder-gray-400' type='text' placeholder='Search'
        />
        <MagnifyingGlassIcon className=' hidden md:inline-flex flex-shrink-0 h-8 bg-red-400 text-white
        rounded-full p-2 cursor-pointer  md:mx-2'/>
      </div>

      {/* right */}
      <div className='flex items-center justify-end space-x-4 text-gray-500'> 
        <p className='hidden md:inline'>Become a host</p>

        <GlobeAltIcon className='h-6 cursor-pointer'/>

        <div className='flex border border-gray-300 rounded-full p-2 space-x-2 items-center'>
        <Bars3Icon className="h-6" />         
        <UserCircleIcon className='h-6'/>
        </div>
      </div> 
    </div>
  )
}

export default Header
