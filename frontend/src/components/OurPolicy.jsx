import React from 'react'
import { assets } from '../assets/assets'
const OurPolicy = () => {
  return (
    <div className="flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 text-center py-20 text-xs sm:text-sm md:text-base text-gray-700">
      <div>
        <img src={assets.exchange_icon} className="w-12 m-auto mb-5" alt="" />
        <p className="font-semibold">Easy Exchange Policy</p>
        <p className="mt-2 text-gray-500">We offer a hassle-free exchange policy for all our products, ensuring your satisfaction.</p>
      </div>
      <div>
        <img src={assets.quality_icon} className="w-12 m-auto mb-5" alt="" />
        <p className="font-semibold">7 Days Return Policy</p>
        <p className="mt-2 text-gray-500">Returning an item is easy with our straightforward return policy, designed to make your shopping experience seamless.</p>
      </div>
      <div>
        <img src={assets.support_img} className="w-12 m-auto mb-5" alt="" />
        <p className="font-semibold">24/7 Customer Support</p>
        <p className="mt-2 text-gray-500">Our dedicated support team is available around the clock to assist you with any questions or concerns.</p>
      </div>
    </div>
  )
}

export default OurPolicy
