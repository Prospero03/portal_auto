import React from 'react'
import { Link } from 'react-router'

const Home = () => {
  return (
    <div >
      <h1>Портал "АвтоЗаказ"</h1>
      <Link to="/register">Регистрация</Link>
      <br/>
      <Link to="/login">Авторизация</Link>
      <br/>
      <Link to="/profile">Профиль</Link>
      <br/>
      <Link to="/order">Страница формирования заявки.</Link>
      <br/>
      <Link to="/order/show">Страница просмотра заявок.</Link>
      <br/>
    </div>
  )
}

export default Home