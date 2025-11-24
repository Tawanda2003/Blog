import Image from 'next/image'
import React from 'react'
import img from '@/public/she.png'
import { FaFacebook, FaGooglePlus, FaTwitter } from 'react-icons/fa'


const Footer = () => {
  return (
    <div className='flex justify-around flex-col gap-2 sm:gap-0 sm:flex-row bg-black py-1 items-center'>
      <Image src={img} alt='' width={120}/>
      <p className='text-sm text-white'>All right reserved. Copyright@Tawanda Gweshe</p>
      <div className='flex text-white gap-2'>
        <FaFacebook width={90}/>
        <FaTwitter width={90}/>
        <FaGooglePlus width={90}/>
      </div>
    </div>
  )
}

export default Footer
