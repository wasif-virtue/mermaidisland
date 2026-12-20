import React from 'react'
import Title from '../components/Title'
import {assets} from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const Contact = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 border-t '>
        <Title eyebrow='Get In Touch' Heading='h2' align='center' >Contact Us</Title>
      </div>
      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28'>
        <img className='w-full md:max-w-120 ' src={assets.contact_img} alt="" />
        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-[#087a75] text-xl'>Our Store</p>
          <p className='text-gray-500'>54709 Willms Station <br /> Suite 350, Lahore, Pakistan</p>
          <p className='text-gray-500'>Tel: +92 331 6623170 <br /> Email: mermaidisland@gmail.com</p>
          <p className='font-semibold text-xl text-[#087a75]'>Careers at Mermaid Island</p>
          <p className='text-gray-500'>Learn more about our teams and job openings.</p>
          <button className='border-2 rounded-4xl px-8 py-4 text-[#087a75] border-[#087a75] text-sm hover:bg-[#087a75] hover:text-white transition-all duration-500'>Explore Jobs</button>
        </div>
      </div>
      <NewsLetterBox />
    </div>
  
  )
}

export default Contact
