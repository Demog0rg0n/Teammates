import { FC } from 'react'

import "./main.scss"

const Main: FC = () => {

    return (
        <section className='main'>
            <div className="container">
                <div className="main__content">
                    <h1 className="main__title">Найди себе напарника</h1>
                    <p>Teammates - сервис по поиску напарников для пет проектов, совместного обучения и стартапов</p>

                    <button className="main__button button">Регистрация</button>
                </div>
                <div className="main__image">

                </div>
            </div>
        </section>
    )
}

export default Main