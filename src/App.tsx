import { FC } from "react"

import { Route, Routes } from "react-router"
import Header from "./components/Header"
import Main from "./pages/main/Main"
import Requests from "./pages/requests/Requests"

import "./styles/index.scss"

const App: FC = () => {
    return (
        <div className="app light-theme">
            <Header />
            <main>
                <Routes>
                    <Route path="/" element={<Main />} />
                    <Route path="/requests" element={<Requests />} />

                </Routes>
                
            </main>
        </div>
    )
}

export default App