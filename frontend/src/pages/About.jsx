import React from 'react'
import Title from '../components/Title'
import {assets} from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title eyebrow="Our Story" as="h1" align="center">About Us</Title>
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-112.5 ' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>
            Mermaid Island is here for the little finds that make everyday moments feel special. We bring together easygoing styles and thoughtful details inspired by the color, calm, and carefree spirit of island life.
          </p>
          <p>
            Whether you are refreshing your own wardrobe or choosing a gift for someone you love, we hope you find something that feels just right. Thanks for letting Mermaid Island be part of your everyday story.
          </p>
          <b className='text-[#087a75]'>Our Mission</b>
          <p>Our mission at Mermaid Island is to empower customers with choice, convenience, and confidence. We're dedicated to providing a seamless shopping experience that exceeds expectations, from browsing and ordering to delivery and beyond.</p>
        </div>
      </div>

      <div className='text-xl py-4 '>
        <p className='text-xl leading-tight tracking-[-0.035em] text-[#087a75]'>WHY <span className='font-semibold'>CHOOSE US</span></p>
      </div>

      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border border-[#087a75] px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b className='text-[#087a75]'>Quality Assurance:</b>
          <p className='text-gray-600'>We meticulously select and vet each product to ensure it meets our stringet quality standards.</p>
        </div>
        <div className='border border-[#087a75] px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b className='text-[#087a75]'>Convenience:</b>
          <p className='text-gray-600'>With our user friendly interface and hassle-free ordering process, shopping has never been easier. </p>
        </div>
        <div className='border border-[#087a75] px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b className='text-[#087a75]'>Exceptional Customer Service:</b>
          <p className='text-gray-600'>Our team of dedicated professionals is here to assist you the way, ensuring your satisfaction is our top priority.</p>
        </div>
      </div>
      <NewsLetterBox />
    </div>
  )
}

export default About
