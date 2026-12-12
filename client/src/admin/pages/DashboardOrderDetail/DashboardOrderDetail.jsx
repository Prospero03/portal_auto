import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import { useParams } from 'react-router';
import { toast } from 'react-toastify';

const DashboardOrderDetail = () => {
    const [OrderData, setOrderData] = useState();
    const [NewOrderData, setNewOrderData] = useState();
    const server = useSelector((state)=>state.prod.link)
    const {id} = useParams()
    useEffect(()=>{
      const fetch = async()=>{
        try {
            const res = await axios.get(`${server}/api/v1/admin/order/show/${id}`,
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
    },[server,id])

    const handlerUpdate = async(id, changes)=>{
        const res = await axios.patch(`${server}/api/v1/admin/order/update/${id}`,
            changes,
            {withCredentials:true}
        )
        toast.success(res.data.message)
    }
    const change = (e) =>{
        const {name, value} = e.target
        setNewOrderData({...NewOrderData, [name]:value})
    }

    return (
        <div className='container'>
            <h1>Заявка № {OrderData?.id}</h1>
            <div className='order-card'>
                <div>Автомобиль: {OrderData?.name}</div>
                <div>Желаемая дата: {new Date(OrderData?.date_order).toLocaleDateString()}</div>
                <div>Время начала аренды: {new Date(OrderData?.date_start).toLocaleDateString()}</div>
                <div>Способ получения: {OrderData?.delivery}</div>
                <div>Способ оплаты: {OrderData?.payment}</div>
                <br/>

                <div className='order-status'>
                    <label htmlFor='order-status'>Статус:</label>
                    <select id='order-status' name='status' value={NewOrderData?.status ?? OrderData?.status ?? ''} onChange={change} disabled={!OrderData}>
                        <option value='' disabled>Выберите статус</option>
                        <option value='Новая'>Новая</option>
                        <option value='Машина назначена'>Машина назначена</option>
                        <option value='Завершено'>Завершено</option>
                    </select>
                    <button type='button' disabled={!OrderData} onClick={()=>handlerUpdate(OrderData.id, {
                        status: NewOrderData?.status ?? OrderData.status
                    })}>
                        Изменить статус
                    </button>
                </div>
            </div>
        </div>
    )
}

export default DashboardOrderDetail
