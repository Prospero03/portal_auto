import axios from 'axios';
import React, { useState } from 'react'
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';

const FormReview = () => {
    const [Inputs, setInputs] = useState({
        text: '',
        rating: '', 
    });
    const server = useSelector((state)=>state.prod.link)
    const change = (e) =>{
        const {name, value} = e.target
        setInputs({...Inputs, [name]:value})
    }

    const handlerCreate = async(e) => {
        e.preventDefault()
        try {
            const res = await axios.post(`${server}/api/v1/user/review/store`,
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
        <div>
            <form onSubmit={handlerCreate}>
                <div className='form-field'>
                    <label>
                        Текст отзыва
                        <input name='text' value={Inputs.text} onChange={change} required/>
                    </label>
                </div>
                <div className='form-field'>
                    <label>
                        Рейтинг
                        <select name='rating' value={Inputs.rating} onChange={change} required>
                            <option value='' disabled>Выберите оценку</option>
                            <option value='1'>1</option>
                            <option value='2'>2</option>
                            <option value='3'>3</option>
                            <option value='4'>4</option>
                            <option value='5'>5</option>
                        </select>
                    </label>
                </div>
                <button type='submit'>Создать отзыв</button>
            </form>
        </div>

    )
}

export default FormReview
