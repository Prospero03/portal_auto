import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router';
import { toast } from 'react-toastify';

const Profile = () => {
    const [UserData, setUserData] = useState();
    const server = useSelector((state)=>state.prod.link)
    const navigate = useNavigate()
    useEffect(()=>{
      const fetch = async()=>{
        try {
            const res = await axios.get(`${server}/api/v1/user/profile`,
                {withCredentials:true}
            )
            setUserData(res.data.data)
            console.log(res.data.data)
        } catch (error) {
            navigate('/login')
            console.log(error)
            toast.error(error.response.data.error)
        }
      }
      fetch()
    },[server, navigate])
    return (
        <div>
            <h1>Привет {UserData?.full_name}!</h1>
            <br/>
            <Link to="/order/show">Страница просмотра заявок.</Link>
            <br/>
            <Link to="/order">Страница формирования заявки.</Link>
        </div>
    )
}

export default Profile