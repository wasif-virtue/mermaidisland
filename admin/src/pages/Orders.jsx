import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import axios from 'axios'
import {backendUrl, currency} from '../App'
import {toast} from 'react-toastify'
import { assets } from '../assets/assets';

const Orders = ({token}) => {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [updatingOrderId, setUpdatingOrderId] = useState('');

  const fetchAllOrders = async () => {

    if (!token) {
      setOrders([]);
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(backendUrl + '/api/order/list',{},{headers:{token}})
      if (response.data.success) {
        setOrders(response.data.orders.reverse())
      } else {
        toast.error(response.data.message)
      }
      
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Could not load orders')
    } finally {
      setLoading(false);
    }

  }

  const statusHandler = async (status, orderId) => {
    try {
      setUpdatingOrderId(orderId);
      const response = await axios.post(
        backendUrl + '/api/order/status',
        { orderId, status },
        { headers: { token } }
      )
      if (response.data.success) {
        toast.success(response.data.message || 'Status updated')
        await fetchAllOrders()
      } else {
        toast.error(response.data.message || 'Could not update status')
      }

    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Could not update status')
    } finally {
      setUpdatingOrderId('');
    }
  }

  useEffect(()=>{
    fetchAllOrders();
  },[token])

  return (
    <div>
      <h3 className='mb-3 text-lg font-semibold text-[#087a75]'>Orders</h3>
      {loading && <p>Loading orders…</p>}
      {!loading && orders.length === 0 && <p>No orders yet.</p>}
      <div>
        {
          orders.map((order) => (
            <div className='grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_1fr] lg:grid-cols-[0.5fr_2fr_1fr_1fr_1fr] gap-3 items-start border-2 border-[#13aaa5] p-5 md:p-8 my-3 text-xs sm:text-sm text-gray-700' key={order._id}>
              <img className='w-12' src={assets.parcel_icon} alt="" />
              <div>
                <div>
                {order.items.map((item,index) => (
                  <p className='py-0.5' key={index}>
                    {item.name} × {item.quantity} · {item.size}{item.color ? ` · ${item.color}` : ''}
                  </p>
                ))}
                </div>
                <p className='mt-3 mb-2 font-medium'>{order.address.firstName + " " + order.address.lastName}</p>
                <div>
                  <p>{order.address.street + ","}</p>
                  <p>{order.address.city + ", " + order.address.province + ", " + order.address.country + ", " + order.address.zipcode}</p>
                </div>
                <p>{order.address.phone}</p>
              </div>
              <div>
                <p className='text-sm sm:text-[15px]'>Items : {order.items.length}</p>
                <p className='mt-3'>Method : {order.paymentMethod}</p>
                <p>Payment : {order.payment ? 'Done': 'Pending'}</p>
                <p>Date : {new Date(order.date).toLocaleDateString()}</p>
              </div>
              <p className='text-sm sm:text-[15px]' >{currency}{order.amount}</p>
              <select aria-label='Order status' disabled={updatingOrderId === order._id} onChange={(e)=>statusHandler(e.target.value,order._id)} value={order.status} className='p-2 font-semibold disabled:opacity-60'>
                <option value="Order Placed">Order Placed</option>
                <option value="Packing">Packing</option>
                <option value="Shipped">Shipped</option>
                <option value="Out for Delivery">Out for Delivery</option>
                <option value="Delivered">Delivered</option>
              </select>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Orders
