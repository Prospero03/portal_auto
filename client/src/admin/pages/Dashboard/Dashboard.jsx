import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router';
import { toast } from 'react-toastify';

const Dashboard = () => {
    const [AdminData, setAdminData] = useState();
    const [OrderData, setOrderData] = useState();
    const server = useSelector((state)=>state.prod.link)
    const navigate = useNavigate()
    useEffect(()=>{
      const fetch = async()=>{
        try {
            const res = await axios.get(`${server}/api/v1/admin`,
            {withCredentials:true}
            )
            setAdminData(res.data.data)
            console.log(res.data.data)  
        } catch (error) {
            navigate('/login')
            console.log(error)
            toast.error(error.response.data.error)
        }

      }
      fetch()
    },[server, navigate])

    useEffect(()=>{
      const fetch = async()=>{
        try {
            const res = await axios.get(`${server}/api/v1/admin/order/index`,
                {withCredentials:true}
            )
            setOrderData(res.data.data)
            console.log(res.data.data)
        } catch (error) {
            console.log(error)
            toast.error(error.response.data.error)
        }
      }
      fetch()
    },[server, navigate])

    return (
        <div className='container'>
            <h1>Привет {AdminData?.full_name}!</h1>

            <h2>Заявки: </h2>
            {OrderData?.map((item,key)=>{
                return(
                    <div key={key} className='order-card'>
                        <div>{item?.name}</div>
                        <div>Желаемая дата: {new Date(item?.date_order).toLocaleDateString()}</div>
                        <div>Время начала аренды: {new Date(item?.date_start).toLocaleDateString()}</div>
                        <div>Способ получения: {item?.delivery}</div>
                        <div>Способ оплаты: {item?.payment}</div>
                        <div>Статус: {item?.status}</div>
                        <Link to={`/admin/orders/${item.id}`}>Перейти к заявке</Link>
                    </div>
                )
            })}
        </div>
    )
}

export default Dashboard