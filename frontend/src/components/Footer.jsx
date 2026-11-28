import React from 'react'
import { Link } from 'react-router-dom'
import {assets} from '../assets/assets'

const Footer = () => {
  return (
    <div>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-10 text-sm '>
        <div>
            <img src={assets.logo} className='mb-5 w-40 ' alt="" />
            <p className='text-gray-600 '>Discover your style with MermaidIsland.
              Explore fashion, find your favorites, and
              make every moment feel special.</p>
        </div>
        <div>
            <p className='text-xl font-medium mb-5 text-[#075f5c] '>COMPANY</p>
            <div className='flex flex-col gap-1 text-gray-600 '>
                <Link to='/'>Home</Link>
                <Link to='/about'>About us</Link>
                <Link to='/delivery'>Delivery</Link>
                <Link to='/privacy-policy'>Privacy Policy</Link>
            </div>
        </div>
        <div>
            <p className='text-xl font-medium mb-5 text-[#075f5c]'>GET IN TOUCH</p>
            <div className='flex flex-col gap-1 text-gray-600 '>
                <p className='text-[#075f5c]'>+92 331 6623170</p>
                <p className='text-[#075f5c]'>mermaidisland@gmail.com</p>
            </div>
        </div>
      </div>
      <div>
        <hr />
        <p className='py-5 text-sm text-center text-[#075f5c]'>Copyright 2026@ mermaidisland.com - All Right Reserved.</p>
      </div>
    </div>
  )
}

export default Footer
