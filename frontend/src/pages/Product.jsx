import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';

const Product = () => {

  const {productId} = useParams();
  const {products, currency, addToCart} = useContext(ShopContext);
  const [productData, setProductData] = useState(false);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');
  const [color, setColor] = useState('');

  useEffect(()=>{
    const product = products.find((item) => item._id === productId);
    setProductData(product ?? null);
    setImage(product?.image[0] ?? '');
    setSize('');
    setColor('');
  },[productId, products])

  return productData ? (
    <div className='border-t pt-10 transition-opacity ease-in duration-500 opacity-100 '>
{/* ------------ Product Data ----------- */}
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row '>

        {/* ------- Product Images ---------- */}

        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row '>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.7%] w-full '>
            {
              productData.image.map((item, index)=>{
                return <img src={item} key={index} alt='product' className='w-[24%] sm:w-full sm:mb-3 shrink-0 cursor-pointer ' onClick={()=> setImage(item)} />
              })
            }
          </div>
          <div className='w-full sm:w-[80%]'>
            <img src={image} alt='product' className='w-full h-auto ' />
          </div>
        </div>
        {/* -------- Product Info -------- */}

        <div className='flex-1'>
            <h1 className='font-medium text-2xl mt-2 '>{productData.name}</h1>
            <div className='flex items-center gap-1 mt-2 '>
              <img src={assets.star_icon} alt="" className="w-3 5" />
              <img src={assets.star_icon} alt="" className="w-3 5" />
              <img src={assets.star_icon} alt="" className="w-3 5" />
              <img src={assets.star_icon} alt="" className="w-3 5" />
              <img src={assets.star_dull_icon} alt="" className="w-3 5" />
              <p className='pl-2'>(122)</p>
            </div>
            <p className='mt-5 text-3xl font-medium '>{currency}{productData.price}</p>
            <p className='mt-5 text-gray-500 md:w-4/5 '>{productData.description}</p>
            <div className='flex flex-col gap-4 my-8 '>
              <p className="text-sm font-medium text-[#075f5c]">Select size</p>
              <div className='flex gap-2'>
                {
                  productData.sizes.map((item, index) => {
                    return <button onClick={()=> setSize(item)} className={` py-2 px-4 bg-gray-100 ${item === size ? 'border-[#159f99] border-2' : ''} `} key={index}>{item}</button>
                  })
                }
              </div>
            </div>
            <fieldset className="mb-8">
              <legend className="mb-3 text-sm font-medium text-[#075f5c]">Select colour</legend>
              <div className="flex flex-wrap gap-3">
                {productData.colors.map((option) => (
                  <button
                    key={option.name}
                    type="button"
                    onClick={() => setColor(option.name)}
                    aria-label={option.name}
                    aria-pressed={color === option.name}
                    title={option.name}
                    className={`grid h-9 w-9 place-items-center rounded-full transition ${color === option.name ? 'ring-2 ring-[#087a75] ring-offset-2' : 'ring-1 ring-black/10 hover:ring-[#087a75]'}`}
                    style={{ backgroundColor: option.hex }}
                  >
                    {color === option.name && <span className="text-sm font-bold text-white drop-shadow" aria-hidden="true">✓</span>}
                  </button>
                ))}
                <span className="self-center text-sm text-[#52716e]">{color || 'Choose a colour'}</span>
              </div>
            </fieldset>
            <button onClick={()=> addToCart(productData._id, size, color)} className='bg-[#159f99] text-white px-8 py-3 text-sm active:bg-[#087a75] '>ADD TO CART</button>
            <hr className='mt-8 sm:w-4/5 ' />
            <div className='text-sm text-gray-500 mt-5 flex flex-col gap-1'>
                <p>100% Original product.</p>
                <p>Cash on Delivery is available on this product.</p>
                <p>Easy return and exchange policy within 7 days.</p>
            </div>
        </div>
      </div>  
      {/* --------Description & Review Section -------- */}
      <div className='mt-20'>
        <div className='flex'>
          <b className='border px-5 py-3 text-sm'>Description</b>
          <p className='border px-5 py-3 text-sm'>Reviews (122)</p>
        </div>
        <div className='flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500'>
          <p>An e-commerce platform for buying and selling products.</p>
          <p>E-commerce websites typically offer a wide range of products and services to meet the needs of their customers.</p>
        </div>
      </div>
      {/* Display related products */}
      <RelatedProducts category={productData.category} subCategory={productData.subCategory} />
       
    </div>
  ) : <div className='opacity-0'></div>
}

export default Product
