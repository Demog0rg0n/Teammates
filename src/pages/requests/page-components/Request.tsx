import { FC } from 'react'
import { Link } from 'react-router'

const Request: FC = () => {
    return (
        <article className='request'>
            <div>
                <Link to={"/"}>
                    <h3 className="request__title">Фронтенд разработчик</h3>
                </Link>
                <span className="request__subtitle">Соц-сеть</span>
            </div>
            <p className="request__description">Ищем в команду фронтенд-разработчика для совместного создания соц-сети. Вам предстоит работать с React/Next.js и TypeScript, тесно взаимодействуя с дизайнерами и бэкенд-разработчиками. Мы предлагаем возможность влиять на продукт с первых дней, решать интересные задачи и профессионально расти в дружном коллективе. Готовы рассматривать всех с опытом от 6 месяцев</p>

            <div className="request__tags tags">
                <span className="tags__item">React</span>
                <span className="tags__item">TypeScript</span>
                <span className="tags__item">Next.js</span>
            </div>

            <button className="request__button button">Откликнуться</button>

        </article>
    )
}

export default Request