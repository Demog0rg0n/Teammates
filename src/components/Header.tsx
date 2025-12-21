import { FC } from 'react'

import { getCookie } from '@/helpers/cookies'

import { Link } from 'react-router'
import UserIcon from './UserIcon'


const Header: FC = () => {

    const userID = getCookie("userId")

    return (
        <header className='header'>
            <div className="container">
                <Link to={"/"} className='header__logo'>
                    {/* <img className='header__logo' src={logo} alt="" /> */}
                </Link>

                <input type="search" className='header__search input' placeholder='Поиск...' />

                {
                    userID ?
                    <div className="header__user-profile">
                        <UserIcon />
                    </div>:
                    <button className='header__button button'>Войти</button>
                }

                {/* <div className="heder__burger-button"></div> */}
                            
            </div>
        </header>
    )
}

export default Header