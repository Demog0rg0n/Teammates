import { FC } from 'react'

import { getCookie } from '@/helpers/cookies'

import { Link } from 'react-router'
import UserIcon from './UserIcon'

const Header: FC = () => {

    const userID = getCookie("userId")

    return (
        <header className='header'>
            <div className="container">
                <Link className='header__logo' to={"/"}>
                </Link>
                
                {
                    userID ?
                    <div className="header__user-profile">
                        <UserIcon />
                    </div>:
                    <button className='header__button button'>Войти</button>
                }

            </div>
        </header>
    )
}

export default Header