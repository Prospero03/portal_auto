import React from 'react'
import { Link } from 'react-router'
import './Header.scss'

const Header = () => {
  return (
    <nav className='header-nav' aria-label='Основная навигация'>
        <Link className="header-nav-link header-nav-link--logo" to="/">Портал "АвтоЗаказ" </Link>
        <Link className="header-nav-link" to="/register">Регистрация</Link>
        <Link className="header-nav-link" to="/login">Авторизация</Link>
        <Link className="header-nav-link" to="/profile">Профиль</Link>
        <Link className="header-nav-link" to="/order">Страница формирования заявки</Link>
        <Link className="header-nav-link" to="/order/show">Страница просмотра заявок</Link>
    </nav>
  )
}

export default Header
