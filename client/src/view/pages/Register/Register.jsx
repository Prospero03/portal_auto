import React, { useState } from 'react'
import {IMaskInput} from 'react-imask'
import './Register.scss'
import { useSelector } from 'react-redux';
import axios from 'axios'
import {toast} from 'react-toastify'
import { Link, useNavigate } from 'react-router';

const Register = () => {
    const [Inputs, setInputs] = useState({
        login: '',
        password: '',
        full_name: '', 
        phone: '', 
        email: ''
    });

    const server = useSelector((state)=>state.prod.link)
    const change = (e) =>{
        const {name, value} = e.target
        setInputs({...Inputs, [name]:value})
    }
    const navigate = useNavigate()
    const handlerRegister = async(e) => {
        e.preventDefault()
        try {
            const res = await axios.post(`${server}/api/v1/user/register`,
                Inputs,
                {withCredentials:true}
            )
            console.log(res.data)
            toast.success(res.data.message)
            navigate('/login')
        } catch (error) {
            console.log(error)
            toast.error(error.response.data.error)
        }
    }
    return (
        <div className='register'>
            <div className='register-wrap'>
                <h1>Регистрация</h1>
                <form onSubmit={handlerRegister}>
                    <div className='form-field'>
                        <label>Логин</label>
                        <input type='text' name='login' value={Inputs.login} onChange={change} required/>
                    </div>
                    <div className='form-field'>
                        <label>Пароль</label>
                        <input type='text' name='password' value={Inputs.password} onChange={change} required/>
                    </div>
                    <div className='form-field'>
                        <label>ФИО</label>
                        <input type='text' name='full_name' value={Inputs.full_name} onChange={change} required/>
                    </div>
                    <div className='form-field'>
                        <label>Телефон</label>
                        <IMaskInput
                            mask={'{8}(000)000-00-00'}
                            name='phone'
                            value={Inputs.phone}
                            onAccept={(value)=> setInputs({...Inputs, phone:value})}
                            required
                        />
                    </div>
                    <div className='form-field'>
                        <label>Email</label>
                        <input type='email' name='email' value={Inputs.email} onChange={change} required/>
                    </div>
                    <button type='submit'>Создать пользователя</button>
                </form>
                <Link to='/login'>Уже зарегистровались? Войти</Link>
            </div>
        </div>
    )
}

export default Register