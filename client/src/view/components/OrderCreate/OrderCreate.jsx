import axios from 'axios';
import React, { useState } from 'react'
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';

const OrderCreate = () => {
    const [Inputs, setInputs] = useState({
        name: '', 
        date_order: '', 
        date_start: '', 
        delivery: '', 
        payment: ''
    });
    const server = useSelector((state)=>state.prod.link)
    const change = (e) =>{
        const {name, value} = e.target
        setInputs({...Inputs, [name]:value})
    }

    const handlerCreate = async(e) => {
        e.preventDefault()
        try {
            const res = await axios.post(`${server}/api/v1/user/order/store`,
                Inputs,
                {withCredentials:true}
            )
            console.log(res.data)
            toast.success(res.data.message)
        } catch (error) {
            console.log(error)
            toast.error(error.response.data.error)
        }
    }

    return (
        <div className='form'>
            <div className='form-wrap'>
                <h1>Заявка</h1>
                <form onSubmit={handlerCreate}>
                    <div className='form-field'>
                        <label>Название</label>
                        <input type='text' name='name' value={Inputs.name} onChange={change} required/>
                    </div>
                    <div className='form-field'>
                        <label>Желаемая дата</label>
                        <input type='datetime-local' name='date_order' value={Inputs.date_order} onChange={change} required/>
                    </div>
                    <div className='form-field'>
                        <label>Время начала аренды</label>
                        <input type='datetime-local' name='date_start' value={Inputs.date_start} onChange={change} required/>
                    </div>
                    <div className='form-field'>
                        <label>Способ получения</label>
                        <select name='delivery' value={Inputs.delivery} onChange={change} required>
                            <option value=''>выберите способ получения</option>
                            <option value='самовывоз'>самовывоз</option>
                            <option value='доставка по адресу'>доставка по адресу</option>
                        </select>
                    </div>
                    <div className='form-field'>
                        <label>Способ оплаты</label>
                        <select name='payment' value={Inputs.payment} onChange={change} required>
                            <option value=''>выберите способ оплаты</option>
                            <option value='при получении'>при получении</option>
                            <option value='переводом по СБП'>переводом по СБП</option>
                        </select>
                    </div>
                    <button type='submit'>Отправить</button>
                </form>
            </div>
        </div>
    )
}

export default OrderCreate