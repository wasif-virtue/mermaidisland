import React from 'react';
import { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';

const Collection = () => {

  const {products, search, showSearch} = useContext(ShopContext);
  const [showFilter, setShowFilter] = React.useState(false);
  const [filterProducts, setFilterProducts] = React.useState([]);
  const [category, setCategory] = React.useState([]);
  const [subCategory, setSubCategory] = React.useState([]);
  const [sortType, setSortType] = React.useState('relavent')

  const toggleCategory = (e) => {
    if(category.includes(e.target.value)){
      setCategory(prev=> prev.filter(item => item !== e.target.value));
    }
    else{
      setCategory(prev => [...prev, e.target.value])
    }
  }

  const toggleSubCategory = (e) => {
    if(subCategory.includes(e.target.value)){
      setSubCategory(prev=> prev.filter(item => item !== e.target.value));
    }
    else{
      setSubCategory(prev => [...prev, e.target.value])
    }
  }

  const applyFilters = () => {
    let productsCopy = products.slice();

    if(showSearch && search){
      productsCopy = productsCopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))
    }
    if(category.length > 0){
      productsCopy = productsCopy.filter(item => category.includes(item.category));
    }
    if(subCategory.length > 0){
      productsCopy = productsCopy.filter(item => subCategory.includes(item.subCategory));
    }
    setFilterProducts(productsCopy);
  }

  const sortProducts = () => {
    let fpCopy = filterProducts.slice();
    switch(sortType){
      case 'low-high':
        setFilterProducts(fpCopy.sort((a, b)=>(a.price - b.price)));
        break;
      case 'high-low':
        setFilterProducts(fpCopy.sort((a, b)=>(b.price - a.price)));
        break;
      default:
        applyFilters();
        break;
    }
  }

  React.useEffect(() => {
    setFilterProducts(products);
  },[products])

  React.useEffect(() => {
    applyFilters();
  },[category, subCategory, search, showSearch, products])

  React.useEffect(() => {
    sortProducts();
  }, [sortType])

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t border-[#e9eeea]'>

      {/* Filter Options */}
      <div className='min-w-60 '>
        <p onClick={() => setShowFilter(!showFilter)} className='my-2 flex items-center gap-2 cursor-pointer text-xs font-semibold uppercase tracking-[0.18em] text-[#075f5c]'>
          FILTERS
          <img className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} alt="" />
        </p>
        {/* Category Filter */}
        <div className={`mt-6 rounded-2xl border border-[#e4ebe7] bg-[#fffdfa] py-4 pl-5 pr-4 shadow-sm shadow-[#075f5c]/3 ${showFilter ? '': 'hidden'} sm:block`}>
          <p className='mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#087a75]'>CATEGORIES</p>
          <div className='flex flex-col gap-2 text-sm font-light text-[#536c68]'>
            <p className='flex gap-2'>
              <input type="checkbox" className='w-3 accent-[#159f99]' value={'Men'}  onChange={toggleCategory} /> Men
            </p>
            <p className='flex gap-2'>
              <input type="checkbox" className='w-3 accent-[#159f99]' value={'Women'} onChange={toggleCategory}  /> Women
            </p>
            <p className='flex gap-2'>
              <input type="checkbox" className='w-3 accent-[#159f99]' value={'Kids'}  onChange={toggleCategory} /> Kids
            </p>
          </div>

        </div>
        {/* SubCategory Filter */}
        <div className={`my-5 rounded-2xl border border-[#e4ebe7] bg-[#fffdfa] py-4 pl-5 pr-4 shadow-sm shadow-[#075f5c]/3 ${showFilter ? '': 'hidden'} sm:block`}>
          <p className='mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#087a75]'>TYPE</p>
          <div className='flex flex-col gap-2 text-sm font-light text-[#536c68]'>
            <p className='flex gap-2'>
              <input type="checkbox" className='w-3 accent-[#159f99]' value={'Topwear'}  onChange={toggleSubCategory} /> Topwear
            </p>
            <p className='flex gap-2'>
              <input type="checkbox" className='w-3 accent-[#159f99]' value={'Bottomwear'} onChange={toggleSubCategory} /> Bottomwear
            </p>
            <p className='flex gap-2'>
              <input type="checkbox" className='w-3 accent-[#159f99]' value={'Winterwear'} onChange={toggleSubCategory} /> Winterwear
            </p>
          </div>

        </div>

      </div>
      
      {/* Right Side */}
      <div className='flex-1 mt-6'>
        <div className='flex justify-between text-base sm:text-2xl mb-4'>
          <Title eyebrow="Find your next favorite" as="h1">All Collections</Title>
          {/* Product Sort */}
          <select onChange={(e)=>setSortType(e.target.value)} className='rounded-full border border-[#dfeae6] bg-[#fffdfa] px-2 py-1 text-xs font-medium text-[#075f5c] shadow-sm outline-none transition focus:border-[#22bfb8] focus:ring-2 focus:ring-[#22bfb8]/15'>
            <option value="relavent">Sort by: Relavent</option>
            <option value="low-high">Sort by: Low to High</option>
            <option value="high-low">Sort by: High to Low</option>
          </select>
        </div>

        {/* Map Products */}
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {
            filterProducts.map((item, index) => {
              return <ProductItem key={index} name={item.name} id={item._id} price={item.price} image={item.image} category={item.subCategory} />;
            })
          }
        </div>
      </div>
    </div>
  )
}

export default Collection
