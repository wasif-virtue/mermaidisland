import React from 'react'
import { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';

const RelatedProducts = ({category, subCategory}) => {
    const {products} = useContext(ShopContext);
    const related = products
      .filter((item) => item.category === category && item.subCategory === subCategory)
      .slice(0, 5);

  return (
    <div className='my-24'>
      <div className='text-center text-3xl py-2'>
        <Title eyebrow="You may also like" align="center">Related Products</Title>
      </div>
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
        {
            related.map((item, index)=>{
                return <ProductItem key={index} id={item._id} name={item.name} price={item.price} image={item.image} />
            })
        }
      </div>
    </div>
  )
}

export default RelatedProducts
