import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';

const OrderShow = () => {
    const [OrderData, setOrderData] = useState();
    const server = useSelector((state)=>state.prod.link)
    const navigate = useNavigate()
    useEffect(()=>{
      const fetch = async()=>{
        try {
            const res = await axios.get(`${server}/api/v1/user/order/index`,
                {withCredentials:true}
            )
            setOrderData(res.data.data)
            console.log(res.data.data)
        } catch (error) {
            navigate('/')
            console.log(error)
            toast.error(error.response.data.error)
        }
      }
      fetch()
    },[server, navigate])

    return (
        <div className='order'>
            {OrderData?.map((item,key)=>{
                return(
                    <div key={key} className='order-card'>
                        <div>Автомобиль: {item?.name}</div>
                        <div>Желаемая дата: {new Date(item?.date_order).toLocaleDateString()}</div>
                        <div>Время начала аренды: {new Date(item?.date_start).toLocaleDateString()}</div>
                        <div>Способ получения: {item?.delivery}</div>
                        <div>Способ оплаты: {item?.payment}</div>
                        <div>Статус: {item?.status}</div>
                    </div>
                )
            })}
        </div>
    )
}

export default OrderShow