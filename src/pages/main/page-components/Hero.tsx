import { FC } from 'react'
import HeroBlob from './HeroBlob'

import HeroImg from "../../../../static/images/mainHeroImg.png"

const Hero: FC = () => {
    return (
        <section className='hero'>
            <div className="container">
                <div className="hero__content">
                    <h1 className="hero__title">Найди себе напарника</h1>
                    <p>Teammates - сервис по поиску напарников для пет проектов, совместного обучения и стартапов</p>

                    <button className="hero__button button">Регистрация</button>
                </div>
                <div className="hero__image">
                    <img src={HeroImg} alt="" />
                    <HeroBlob />
                </div>

                
            </div>
        </section>
    )
}

export default Hero