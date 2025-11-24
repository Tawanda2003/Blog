import { blog_data } from '@/assets/BloggerData'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa'

const BlogItem = ({title, description, category, image, id}) => {
  return (
    <div className='max-w-[330px] sm:max-w-[280px] bg-white border border-black hover:shadow-[-7px_7px_0px_#000000]'>
      <Link href={`/Blogs/${id}`}>
      <Image src={image} alt='' width={300} height={300} className='border-b border-black'/>
      </Link>
      <p className='ml-5 mt-5 px-1 inline-block bg-black text-white text-sm'>{category}</p>
      <div className='p-5'>
        <h5 className='mb-2 text-lg font-medium tracking-tight text-gray-900'>{title}</h5>
        <p className='mb-3 text-sm tracking-tight text-gray-700'>{description}</p>
        <Link href={`/Blogs/${id}`} className='inline-flex items-center py-2 text-center font-semibold'>
          Read More <FaArrowRight width={10} className='ml-3'/>
        </Link >
      </div>
    </div>
  )
}

export default BlogItem
