import { FC, useState } from 'react'

import Filters from './page-components/Filters'
import Request from './page-components/Request'
import "./requests.scss"

const Requests: FC = () => {

    const [items, setItems] = useState([1])

    return (
        <section className='requests'>
            <div className="container">
                <Filters />
                <div className="requests__items">
                    <Request />
                    <Request />
                    <Request />
                    <Request />
                    <Request />
                    <Request />
                </div>
            </div>
        </section>
    )
}

export default Requests