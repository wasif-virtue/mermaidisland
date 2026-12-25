import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'
import ProductItem from './ProductItem'

const LastestCollection = () => {
  const { products } = React.useContext(ShopContext)
  const [latestProducts, setLatestProducts] = useState([]);
  useEffect(()=>{

     setLatestProducts(products.slice(0, 10))
    
  },[products])

  return (
    <section className="py-14 sm:py-20">
      <div className="mb-8 flex items-end justify-between gap-4 sm:mb-10">
        <div>
          <Title eyebrow="Just arrived">Latest Collections</Title>
          <p className="mt-3 max-w-lg text-xs leading-5 text-[#52716e] sm:text-sm sm:leading-6">
            Fresh finds, chosen to bring a little extra joy to your everyday.
          </p>
        </div>
        <Link
          to="/collection"
          className="mb-1 inline-flex shrink-0 items-center gap-2 rounded-full border border-[#c9e6e0] px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-[#087a75] transition hover:border-[#24bfb8] hover:bg-[#effaf7] sm:px-5 sm:text-[10px]"
        >
          View all <span className="text-sm" aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-9 lg:grid-cols-4 xl:grid-cols-5 xl:gap-x-6">
        {latestProducts.map((item) => (
          <ProductItem
            key={item._id}
            id={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
            category={item.subCategory}
          />
        ))}
      </div>
    </section>
  )
}

export default LastestCollection
