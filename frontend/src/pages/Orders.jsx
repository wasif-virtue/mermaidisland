import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from '../components/Title';
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const Orders = () => {

  const {backendUrl, token, currency} = useContext(ShopContext);

  const [orderData,setOrderData] = useState([]);

  const loadOrderData = async () => {
    try {

      if (!token) {
        return null
      }

      const response = await axios.post(backendUrl + '/api/order/userorders',{},{headers:{token}})
      if (!response.data.success) {
        toast.error(response.data.message || 'Could not load orders')
        return
      }
      setOrderData(response.data.orders.flatMap((order) =>
        order.items.map((item) => ({
          ...item,
          orderId: order._id,
          date: order.date,
          status: order.status,
          payment: order.payment,
          paymentMethod: order.paymentMethod
        }))
      ).reverse())
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Could not load orders')
    }
  }

  useEffect(()=>{
    loadOrderData()
  },[token])

  return (
    <div className='pt-16 border-t'>

      <div className='text-2xl'>
        <Title eyebrow="Your account" as="h1">My Orders</Title>
      </div>
      <div>
        {
          orderData.map((item,index)=>(
            <div key={`${item.orderId}-${index}`} className='py-4 border-t border-b text-gray-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
              <div className='flex items-start gap-6 text-sm'>
                <img className='w-16 sm:w-20' src={item.image?.[0]} alt={item.name} />
                <div>
                  <p className='sm:text-base font-medium'>{item.name}</p>
                  <div className='flex items-center gap-3 mt-1 text-base text-gray-700'>
                    <p className='text-lg'>{currency}{item.price}</p>
                    <p>Quantity: {item.quantity}</p>
                    <p>Size: {item.size}</p>
                    {item.color && <p>Colour: {item.color}</p>}
                  </div>
                  <p className='mt-1'>Date: <span className='text-gray-400'>{new Date(item.date).toDateString()}</span></p>
                  <p className='mt-1'>Payment: <span className='text-gray-400'>{item.paymentMethod}</span></p>
                </div>
              </div>
              <div className='md:w-1/2 flex justify-between'>
                <div className='flex items-center gap-2'>
                  <p className='min-w-2 h-2 rounded-full bg-green-500'></p>
                  <p className='text-sm md:text-base'>{item.status}</p>
                </div>
                <button onClick={loadOrderData} className='border px-4 py-2 text-sm font-medium rounded-sm cursor-pointer '>Track Order</button>
              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Orders
