import React from 'react'
import Title from '../components/Title'
import {assets} from '../assets/assets'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title eyebrow="Our story" as="h1" align="center">About Us</Title>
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
        </div>
      </div>
    </div>
  )
}

export default About
