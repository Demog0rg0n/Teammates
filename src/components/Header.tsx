import { FC } from 'react'
import { Link } from 'react-router'

const Header: FC = () => {
    return (
        <header className='header'>
            <div className="container">
                <Link to={"/"}>

                </Link>

                <nav className="header__navigation">
                    <ul>
                        <li>
                            <Link to={""}></Link>
                        </li>
                    </ul>
                </nav>

                <div className="header__user-profile">

                </div>
            </div>
        </header>
    )
}

export default Header