import React, { useState } from 'react'
import './Login.scss'
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios'
import {toast} from 'react-toastify'
import { Link, useNavigate } from 'react-router';
import { authActions } from '../../../store/authSlice';

const Login = () => {
    const [Inputs, setInputs] = useState({
        login: '',
        password: ''
    });

    const server = useSelector((state)=>state.prod.link)
    const dispatch = useDispatch()
    const change = (e) =>{
        const {name, value} = e.target
        setInputs({...Inputs, [name]:value})
    }
    const navigate = useNavigate()
    const handlerLogin = async(e) => {
        e.preventDefault()
        try {
            const res = await axios.post(`${server}/api/v1/user/login`,
                Inputs,
                {withCredentials:true}
            )
            dispatch(authActions.login())
            console.log(res.data)
            if(res.data.role === 'admin'){
                navigate('/admin')
            }else{
                navigate('/profile')
            }
            toast.success(res.data.message)
            
        } catch (error) {
            console.log(error)
            toast.error(error.response.data.error)
        }
    }
    return (
        <div className='login'>
            <div className='login-wrap'>
                <h1>Авторизация</h1>
                <form onSubmit={handlerLogin}>
                    <div className='form-field'>
                        <label>Логин</label>
                        <input type='text' name='login' value={Inputs.login} onChange={change} required/>
                    </div>
                    <div className='form-field'>
                        <label>Пароль</label>
                        <input type='password' name='password' value={Inputs.password} onChange={change} required/>
                    </div>
                    <button type='submit'>Войти</button>
                </form>
                <Link to='/register'>Ещё не зарегистрированы? Регистрация</Link>
            </div>
        </div>
    )
}

export default Login