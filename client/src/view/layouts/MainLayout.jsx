import React from 'react'
import { Outlet } from 'react-router'

const MainLayout = () => {
  return (
    <main className='container'>
        <Outlet/>
    </main>
  )
}

export default MainLayout