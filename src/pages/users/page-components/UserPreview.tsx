import { FC } from "react"

const UserPreview: FC = () => {
    return (
        <div className="user-preview user">
            <h2 className="user__title">Иван Соловьев</h2>
            <span className="user__spiciality">Специальность: Фуллстек разработчик</span>
            <span className="user__experience">Опыт: 2 года</span>
            <p className="user__short-description"></p>
        </div>
    )
}

export default UserPreview