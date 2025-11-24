'use client'
import { blog_data } from '@/assets/BloggerData';
import Image from 'next/image';
import image from '@/public/she.png'
import React, { useEffect, useState } from 'react'
import { FaArrowRight, FaFacebook, FaGooglePlus, FaTwitter } from 'react-icons/fa';
import Footer from '@/Components/Footer';
import Link from 'next/link';

const page = ({params}) => {
  const { id } = React.use(params);

   const [data,setData] = useState(null);

   const fetchBloggerData = () =>{
      for (let i=0;i<blog_data.length;i++)
      {
        if (Number(id)===blog_data[i].id){
            setData(blog_data[i]);
            console.log(blog_data[i]);
            break;
        }
      }
   }

   useEffect(()=>{
       fetchBloggerData();
   },[])

  return (data?<>
    <div className='bg-gray-200 py-5 px-5 md:px-12 lg:px28'>
     <div className='flex justify-between items-center'>
      <Link href='/'><Image src={image} alt='' width={180} className='w-[130px] sm:w-auto'/></Link>
        
        <button className='flex items-center gap-2 font-medium py-1 px-3 sm:py-3 sm;px-6 border border-black shadow-[-7px_7px_0px_#000000]'>
          Get Started <FaArrowRight/>
          </button>
     </div>
     <div className='text-center my-24'>
       <h1 className='text-2xl sm:text-5xl font-semibold max-w-[700px] mx-auto '>{data.title}</h1>
       <Image className='mx-auto mt-6 border border-white rounded-full' src={data.author_img} width={60} height={60} alt=''/>
       <p className='mt-1 pb-2 text-lg max-w-[740px] mx-auto'>{data.author}</p>
     </div>
    </div>
    <div className='mx-5 max-w-[800px] md:mx-auto mt-[-100px] mb-10'>
        <Image src={data.image} width={1280} height={720} alt=''/>
        <h1 className='my-8 text-[26px] font-semibold'>Introduction:</h1>
        <p>{data.description}</p>
        <h3 className='my-5  text-[18px] font-semibold'>Step 1:Why Writing Daily Improves Creativity</h3>
        <p className='my-3'>Writing daily improves creativity because it trains your brain to think more freely, make connections, and express ideas without overthinking. The consistent habit reduces creative blocks by making writing feel natural rather than forced, which helps new thoughts flow more easily. Over time, daily writing sharpens observation skills, encourages experimentation with words and ideas, and strengthens problem-solving abilities. Its like exercising a muscle—the more you practice, the stronger and more flexible your creativity becomes.</p>
                <p className='my-3'>Writing daily improves creativity because it trains your brain to think more freely, make connections, and express ideas without overthinking. The consistent habit reduces creative blocks by making writing feel natural rather than forced, which helps new thoughts flow more easily. Over time, daily writing sharpens observation skills, encourages experimentation with words and ideas, and strengthens problem-solving abilities. Its like exercising a muscle—the more you practice, the stronger and more flexible your creativity becomes.</p>

                  <h3 className='my-5  text-[18px] font-semibold'>Step 2:Why Writing Daily Improves Creativity</h3>
        <p className='my-3'>Writing daily improves creativity because it trains your brain to think more freely, make connections, and express ideas without overthinking. The consistent habit reduces creative blocks by making writing feel natural rather than forced, which helps new thoughts flow more easily. Over time, daily writing sharpens observation skills, encourages experimentation with words and ideas, and strengthens problem-solving abilities. Its like exercising a muscle—the more you practice, the stronger and more flexible your creativity becomes.</p>
                <p className='my-3'>Writing daily improves creativity because it trains your brain to think more freely, make connections, and express ideas without overthinking. The consistent habit reduces creative blocks by making writing feel natural rather than forced, which helps new thoughts flow more easily. Over time, daily writing sharpens observation skills, encourages experimentation with words and ideas, and strengthens problem-solving abilities. Its like exercising a muscle—the more you practice, the stronger and more flexible your creativity becomes.</p>

                  <h3 className='my-5  text-[18px] font-semibold'>Step 3:Why Writing Daily Improves Creativity</h3>
        <p className='my-3'>Writing daily improves creativity because it trains your brain to think more freely, make connections, and express ideas without overthinking. The consistent habit reduces creative blocks by making writing feel natural rather than forced, which helps new thoughts flow more easily. Over time, daily writing sharpens observation skills, encourages experimentation with words and ideas, and strengthens problem-solving abilities. Its like exercising a muscle—the more you practice, the stronger and more flexible your creativity becomes.</p>
                <p className='my-3'>Writing daily improves creativity because it trains your brain to think more freely, make connections, and express ideas without overthinking. The consistent habit reduces creative blocks by making writing feel natural rather than forced, which helps new thoughts flow more easily. Over time, daily writing sharpens observation skills, encourages experimentation with words and ideas, and strengthens problem-solving abilities. Its like exercising a muscle—the more you practice, the stronger and more flexible your creativity becomes.</p>

                  <h3 className='my-5  text-[18px] font-semibold'>Conclustion:</h3>
        <p className='my-3'>Tawanda daily improves creativity because it trains your brain to think more freely, make connections, and express ideas without overthinking. The consistent habit reduces creative blocks by making writing feel natural rather than forced, which helps new thoughts flow more easily. Over time, daily writing sharpens observation skills, encourages experimentation with words and ideas, and strengthens problem-solving abilities. Its like exercising a muscle—the more you practice, the stronger and more flexible your creativity becomes.</p>
                
                <div className='my-24'>
                     <p className='text-black font font-semibold my-4 '>Share this article on social media</p>
                     <div className='flex gap-2'>
                        <FaFacebook width={50}/>
                        <FaTwitter width={50}/>
                        <FaGooglePlus width={50}/>
                     </div>
                </div>
    </div>
    <Footer/>
    </>:<></>
  )
}

export default page
