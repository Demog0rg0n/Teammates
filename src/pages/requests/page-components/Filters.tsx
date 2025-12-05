import { FC } from 'react'

const Filters: FC = () => {
    return (
        <div className="requests__filters filters">
            <div className="filters__item filter">
                <h3 className="filter__title">Специальность</h3>
                <div className="filter__input">
                    <input placeholder='Выберите из списка' type="text" className="input" />
                </div>
            </div>
            <div className="filters__item filter">
                <h3 className="filter__title">Теги</h3>
                <div className="filter__input">
                    <input placeholder='Выберите из списка' type="text" className="input" />
                </div>
            </div>
            <div className="filters__item filter">
                <h3 className="filter__title">Город</h3>
                <div className="filter__input">
                    <input placeholder='Выберите из списка' type="text" className="input" />
                </div>
            </div>
        </div>
    )
}

export default Filters