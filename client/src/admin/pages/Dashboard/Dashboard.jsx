import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';

const Dashboard = () => {
    const [AdminData, setAdminData] = useState();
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
    return (
        <div>
            <span>Привет {AdminData?.full_name}!</span>
            {/* 3.	Страница просмотра заявок.  */}
            {/* 4.	Страница формирования заявки.  */}
        </div>
    )
}

export default Dashboard