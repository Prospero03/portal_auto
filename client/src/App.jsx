import React, { useEffect } from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import {ToastContainer} from 'react-toastify'
import MainLayout from './view/layouts/MainLayout'
import Home from './view/pages/Home/Home'
import Register from './view/pages/Register/Register'
import Login from './view/pages/Login/Login'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { authActions } from './store/authSlice'
import Profile from './view/pages/Profile/Profile'
import AdminLayout from './admin/layouts/AdminLayout'
import Dashboard from './admin/pages/Dashboard/Dashboard'
import Order from './view/pages/Order/Order'
import OrderShow from './view/pages/OrderShow/OrderShow'
import DashboardOrderDetail from './admin/pages/DashboardOrderDetail/DashboardOrderDetail'

const App = () => {
    const server = useSelector((state)=>state.prod.link)
    const dispatch = useDispatch()
    useEffect(()=>{
      const fetch = async()=>{
        const res = await axios.get(`${server}/api/v1/user/cookie`,
          {withCredentials:true}
        )
        if(res.data.message === true){
            dispatch(authActions.login())
        }
      }
      fetch()
    },[server, dispatch])

    return (
      <Router>
        <ToastContainer/>
        <Routes>
          <Route path='/' element={<MainLayout/>}>
            <Route index element={<Home/>}/>
            <Route path='/login' element={<Login/>}/>
            <Route path='/register' element={<Register/>}/>
            <Route path='/profile' element={<Profile/>}/>
            <Route path='/order' element={<Order/>}/>
            <Route path='/order/show' element={<OrderShow/>}/>
          </Route>
          <Route path='/admin' element={<AdminLayout/>}>
            <Route index element={<Dashboard/>}/>
            <Route path='orders/:id' element={<DashboardOrderDetail/>}/>
          </Route>
        </Routes>
      </Router>
    )
}

export default App
