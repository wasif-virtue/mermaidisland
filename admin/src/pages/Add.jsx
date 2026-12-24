import React, { useRef, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { assets } from '../assets/assets'

const Add = ({ token }) => {

  const [image1, setImage1] = useState(false)
  const [image2, setImage2] = useState(false)
  const [image3, setImage3] = useState(false)
  const [image4, setImage4] = useState(false)

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [bestseller, setBestseller] = useState(false);
  const [sizes, setSizes] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false)

  const [colors, setColors] = useState([{ id: 0, name: '', hex: '#000000' }])
  const nextColorId = useRef(1)

  const addColor = () => {
    const id = nextColorId.current++
    setColors((current) => [...current, { id, name: '', hex: '#000000' }])
  }

  const removeColor = (id) => {
    setColors((current) => current.filter((color) => color.id !== id))
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (isSubmitting) return

    const form = e.currentTarget
    const images = [image1, image2, image3, image4]
    if (!images.some(Boolean)) {
      toast.error('Add at least one product image')
      return
    }
    if (!price || Number(price) <= 0 || sizes.length === 0) {
      toast.error('Enter a valid price and select at least one size')
      return
    }
    if (colors.some((color) => !color.name.trim())) {
      toast.error('Enter a name for each colour')
      return
    }

    try {
      setIsSubmitting(true)
      const formData = new FormData()
      formData.append("name",name)
      formData.append('description', description)
      formData.append('price', price)
      formData.append('category', category)
      formData.append('subCategory', subCategory)
      formData.append('bestseller', String(bestseller))
      formData.append('sizes', JSON.stringify(sizes))
      formData.append('colors', JSON.stringify(colors.map(({ name, hex }) => ({ name: name.trim(), hex }))))
      images.forEach((image, index) => {
        if (image) formData.append(`image${index + 1}`, image)
      })

      const { data } = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/product/add`, formData, {
        headers: { token },
      })
      if (!data.success) {
        toast.error(data.message || 'Could not add product')
        return
      }

      toast.success(data.message || 'Product added')
      setName('')
      setDescription('')
      setPrice('')
      setCategory('Men')
      setSubCategory('Topwear')
      setBestseller(false)
      setSizes([])
      setColors([{ id: 0, name: '', hex: '#000000' }])
      nextColorId.current = 1
      setImage1(false)
      setImage2(false)
      setImage3(false)
      setImage4(false)
      form.reset()
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Could not add product')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col w-full items-start gap-3'>
      <div>
        <p className='mb-2'>Upload Image</p>
        <div className='flex gap-2'>
          <label htmlFor="image1">
            <img className='w-20' src={!image1 ? assets.upload_area : URL.createObjectURL(image1)} alt="" />
            <input onChange={(e) => setImage1(e.target.files[0] || false)} type="file" accept="image/*" id="image1" hidden />
          </label>
          <label htmlFor="image2">
            <img className='w-20' src={!image2 ? assets.upload_area : URL.createObjectURL(image2)} alt="" />
            <input onChange={(e) => setImage2(e.target.files[0] || false)} type="file" accept="image/*" id="image2" hidden />
          </label>
          <label htmlFor="image3">
            <img className='w-20' src={!image3 ? assets.upload_area : URL.createObjectURL(image3)} alt="" />
            <input onChange={(e) => setImage3(e.target.files[0] || false)} type="file" accept="image/*" id="image3" hidden />
          </label>
          <label htmlFor="image4">
            <img className='w-20' src={!image4 ? assets.upload_area : URL.createObjectURL(image4)} alt="" />
            <input onChange={(e) => setImage4(e.target.files[0] || false)} type="file" accept="image/*" id="image4" hidden />
          </label>
        </div>
      </div>

      <div className='w-full'>
        <p className='mb-2'>Product Name</p>
        <input onChange={(e)=>setName(e.target.value)} value={name} className='w-full max-w-125 px-3 py-2' type="text" placeholder='Type here' required />
      </div>

      <div className='w-full'>
        <p className='mb-2'>Product Description</p>
        <textarea onChange={(e)=>setDescription(e.target.value)} value={description} className='w-full max-w-125 px-3 py-2' type="text" placeholder='Write Content here' required />
      </div>

      <div className='flex mt-3 flex-col sm:flex-row gap-2 w-full sm:gap-8'>
        <div>
          <p className='mb-2'>Product Category</p>
          <select value={category} onChange={(e)=> setCategory(e.target.value)} className='w-full px-3 py-2'>
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
          </select>
        </div>

        <div>
          <p className='mb-2'>Sub Category</p>
          <select value={subCategory} onChange={(e)=> setSubCategory(e.target.value)} className='w-full px-3 py-2'>
            <option value="Topwear">Topwear</option>
            <option value="Bottomwear">Bottomwear</option>
            <option value="Winterwear">Winterwear</option>
          </select>
        </div>

        <div>
          <p className='mb-2'>Product Price</p>
          <input onChange={(e)=>setPrice(e.target.value)} value={price} className='w-full px-3 py-2 sm:w-30 ' type="Number" placeholder='25' />
        </div>

      </div>

      <div className='mt-3'>
        <p className='mb-2'>Product Sizes</p>
        <div className='flex gap-3 '>
          <div>
            <p onClick={()=> setSizes(prev => prev.includes("S") ? prev.filter( item => item !== "S"): [...prev, "S"])} className={`${sizes.includes("S") ? "bg-pink-100" : "bg-slate-200" } px-3 py-2 cursor-pointer rounded-full`}>S</p>
          </div>

          <div>
            <p onClick={()=> setSizes(prev => prev.includes("M") ? prev.filter( item => item !== "M"): [...prev, "M"])} className={`${sizes.includes("M") ? "bg-pink-100" : "bg-slate-200" } px-3 py-2 cursor-pointer rounded-full`}>M</p>
          </div>

          <div>
            <p onClick={()=> setSizes(prev => prev.includes("L") ? prev.filter( item => item !== "L"): [...prev, "L"])} className={`${sizes.includes("L") ? "bg-pink-100" : "bg-slate-200" } px-3 py-2 cursor-pointer rounded-full`}>L</p>
          </div>

          <div>
            <p onClick={()=> setSizes(prev => prev.includes("XL") ? prev.filter( item => item !== "XL"): [...prev, "XL"])} className={`${sizes.includes("XL") ? "bg-pink-100" : "bg-slate-200" } px-3 py-2 cursor-pointer rounded-full`}>XL</p>
          </div>

          <div>
            <p onClick={()=> setSizes(prev => prev.includes("XXL") ? prev.filter( item => item !== "XXL"): [...prev, "XXL"])} className={`${sizes.includes("XXL") ? "bg-pink-100" : "bg-slate-200" } px-3 py-2 cursor-pointer rounded-full`}>XXL</p>
          </div>
        </div>
      </div>

      <fieldset className='w-full mt-5 max-w-125'>
        <legend className='mb-2'>Product Colours</legend>
        <div className='flex flex-col gap-3'>
          {colors.map((color) => (
            <div key={color.id} className='flex flex-wrap items-end gap-3'>
              <div className='min-w-32 flex-1'>
                <label className='mb-1 block text-sm' htmlFor={`color-name-${color.id}`}>Colour name</label>
                <input
                  id={`color-name-${color.id}`}
                  className='w-full px-3 py-2'
                  placeholder='e.g. Blush Pink'
                  value={color.name}
                  onChange={(event) => {
                    const name = event.target.value
                    setColors((current) => current.map((item) =>
                      item.id === color.id ? { ...item, name } : item
                    ))
                  }}
                  required
                />
              </div>
              <div>
                <label className='mb-1 block text-sm' htmlFor={`color-hex-${color.id}`}>Hex colour</label>
                <div className='flex items-center gap-2'>
                  <input
                    id={`color-hex-${color.id}`}
                    className='h-10 w-10 cursor-pointer'
                    type='color'
                    value={color.hex}
                    onChange={(event) => {
                      const hex = event.target.value
                      setColors((current) => current.map((item) =>
                        item.id === color.id ? { ...item, hex } : item
                      ))
                    }}
                  />
                  <span className='text-sm'>{color.hex.toUpperCase()}</span>
                </div>
              </div>
              {colors.length > 1 && (
                <button type='button' className='py-2 cursor-pointer text-sm text-red-600' onClick={() => removeColor(color.id)}>
                  Remove
                </button>
              )}
            </div>
          ))}
          <button type='button' className=' cursor-pointer self-start rounded-full border border-[#13aaa5] px-4 py-2 text-sm text-[#087a75]' onClick={addColor}>
            + Add colour
          </button>
        </div>
      </fieldset>

      <div className='flex gap-2 mt-5'>
        <input onChange={() => setBestseller(prev => !prev)} checked={bestseller} type="checkbox" id='bestseller' />
        <label className='cursor-pointer' htmlFor="bestseller">Add to best seller</label>
      </div>

      <button className='w-28 py-3 mt-4 bg-[#13aaa5] text-white rounded-full hover:bg-[#52716e] disabled:opacity-60' type='submit' disabled={isSubmitting}>{isSubmitting ? 'Adding…' : 'ADD'}</button>

    </form>
  )
}

export default Add
