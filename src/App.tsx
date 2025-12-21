import { FC } from "react"

import { Route, Routes } from "react-router"

import Header from "./components/Header"
import Main from "./pages/main/Main"
import Requests from "./pages/requests/Requests"
import Users from "./pages/users/Users"

import "./styles/index.scss"

const App: FC = () => {
    return (
        <div className="app dark-theme">
            <Header />
            <main>
                <Routes>

                    <Route path="/" element={<Main />} />
                    <Route path="/requests" element={<Requests />} />
                    {/* <Route path="/requests/:request_id" element={<RequestPage />} /> */}
                    <Route path="/response" element={<Requests />} />
                    <Route path="/users" element={<Users />} />

                </Routes>
            </main>

            
        </div>
    )
}

export default App